const dns = require('node:dns/promises');
const http = require('node:http');
const https = require('node:https');

const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function publicIPv4(address) {
  const parts = address.split('.').map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return false;
  const [a, b] = parts;
  return !(
    a === 0 ||
    a === 10 ||
    a === 127 ||
    a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && (b === 168 || b === 0)) ||
    (a === 198 && (b === 18 || b === 19)) ||
    (a === 192 && b === 2) ||
    (a === 198 && b === 51) ||
    (a === 203 && b === 0)
  );
}

function safeUrl(value, base) {
  const url = new URL(value, base);
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    !['', '80', '443'].includes(url.port) ||
    url.hostname === 'localhost' ||
    url.hostname.endsWith('.localhost')
  ) {
    throw new Error('URL inválida');
  }
  url.hash = '';
  return url;
}

async function requestPublic(value, limit = 768 * 1024, redirects = 4) {
  const url = safeUrl(value);
  const addresses = await Promise.race([
    dns.lookup(url.hostname, { all: true }),
    new Promise((_, reject) => {
      const timer = setTimeout(() => reject(new Error('DNS timeout')), 3500);
      timer.unref();
    }),
  ]);
  const v4 = addresses.filter((row) => row.family === 4);
  if (!v4.length || v4.some((row) => !publicIPv4(row.address))) {
    throw new Error('Destino indisponível');
  }
  const pinned = v4[0].address;

  const result = await new Promise((resolve, reject) => {
    const req = (url.protocol === 'https:' ? https : http).get(
      url,
      {
        headers: {
          'User-Agent': BROWSER_UA,
          Accept: 'text/html,application/json,image/avif,image/webp,image/png,image/svg+xml,image/*;q=0.8',
          'Accept-Encoding': 'identity',
        },
        lookup: (_host, options, callback) =>
          options?.all ? callback(null, [{ address: pinned, family: 4 }]) : callback(null, pinned, 4),
      },
      (res) => {
        if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
          res.resume();
          resolve({ redirect: new URL(res.headers.location, url).href });
          return;
        }
        if (res.statusCode !== 200) {
          res.resume();
          reject(new Error('Recurso indisponível'));
          return;
        }
        const chunks = [];
        let length = 0;
        res.on('data', (chunk) => {
          length += chunk.length;
          if (length > limit) {
            res.destroy();
            reject(new Error('Recurso muito grande'));
          } else {
            chunks.push(chunk);
          }
        });
        res.on('end', () =>
          resolve({
            url: url.href,
            body: Buffer.concat(chunks),
            type: String(res.headers['content-type'] || '')
              .split(';')[0]
              .toLowerCase(),
          })
        );
        res.on('error', reject);
      }
    );
    const timer = setTimeout(() => req.destroy(new Error('Tempo excedido')), 4000);
    req.on('close', () => clearTimeout(timer));
    req.on('error', reject);
  });

  if (result.redirect) {
    if (!redirects) throw new Error('Redirecionamentos excedidos');
    return requestPublic(result.redirect, limit, redirects - 1);
  }
  return result;
}

const decode = (value) =>
  value.replace(/&amp;/gi, '&').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));

function pageLinks(html, pageUrl) {
  const tags = html.match(/<link\b[^>]*>/gi) || [];
  const icons = [];
  const manifests = [];
  let base = pageUrl;
  const baseTag = html.match(/<base\b[^>]*href\s*=\s*["']([^"']+)["']/i);
  if (baseTag) {
    try {
      base = safeUrl(decode(baseTag[1]), pageUrl).href;
    } catch {}
  }

  for (const tag of tags) {
    const attrs = {};
    for (const match of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
      attrs[match[1].toLowerCase()] = decode(match[2] ?? match[3] ?? match[4]);
    }
    if (!attrs.href) continue;
    let href;
    try {
      href = safeUrl(attrs.href, base).href;
    } catch {
      continue;
    }
    const rel = (attrs.rel || '').toLowerCase().split(/\s+/);
    if (
      rel.includes('icon') ||
      rel.includes('apple-touch-icon') ||
      rel.includes('apple-touch-icon-precomposed') ||
      rel.includes('fluid-icon')
    ) {
      const isSvg = href.toLowerCase().includes('.svg') || (attrs.type || '').includes('svg');
      const isApple = rel.includes('apple-touch-icon') || rel.includes('apple-touch-icon-precomposed');
      const sizeNum = parseInt(attrs.sizes || '', 10) || (isApple ? 180 : 0);
      const score = isSvg ? 2000 : isApple ? 600 + sizeNum : sizeNum;
      icons.push({ href, score });
    }
    if (rel.includes('manifest')) manifests.push(href);
  }

  const sortedIcons = [
    ...new Map(icons.sort((a, b) => b.score - a.score).map((i) => [i.href, i.href])).values(),
  ].slice(0, 8);

  return { icons: sortedIcons, manifests: [...new Set(manifests)].slice(0, 3) };
}

function imageType(body, type) {
  if (!body || body.length < 4) return null;
  if (body.length >= 8 && body.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    return 'image/png';
  }
  if (body.subarray(0, 4).equals(Buffer.from([0, 0, 1, 0]))) return 'image/x-icon';
  if (body.subarray(0, 3).equals(Buffer.from([255, 216, 255]))) return 'image/jpeg';
  if (body.length >= 6 && /^GIF8[79]a$/.test(body.subarray(0, 6).toString())) return 'image/gif';
  if (body.length >= 12 && body.subarray(0, 4).toString() === 'RIFF' && body.subarray(8, 12).toString() === 'WEBP') {
    return 'image/webp';
  }
  const headText = body.subarray(0, 4096).toString('utf8');
  if ((type === 'image/svg+xml' || headText.includes('<svg')) && /<svg\b/i.test(headText)) {
    return 'image/svg+xml';
  }
  return null;
}

function getImageDimensions(body, type) {
  try {
    if (type === 'image/svg+xml') {
      return { width: 512, height: 512, isVector: true };
    }
    if (type === 'image/png' && body.length >= 24) {
      return { width: body.readUInt32BE(16), height: body.readUInt32BE(20), isVector: false };
    }
    if (type === 'image/x-icon' && body.length >= 6) {
      const count = body.readUInt16LE(4);
      let maxW = 0;
      let maxH = 0;
      for (let i = 0; i < count && 6 + (i + 1) * 16 <= body.length; i++) {
        const off = 6 + i * 16;
        const w = body[off] === 0 ? 256 : body[off];
        const h = body[off + 1] === 0 ? 256 : body[off + 1];
        if (w * h > maxW * maxH) {
          maxW = w;
          maxH = h;
        }
      }
      if (maxW > 0) return { width: maxW, height: maxH, isVector: false };
    }
    if (type === 'image/gif' && body.length >= 10) {
      return { width: body.readUInt16LE(6), height: body.readUInt16LE(8), isVector: false };
    }
    if (type === 'image/webp' && body.length >= 30) {
      const chunk = body.subarray(12, 16).toString('ascii');
      if (chunk === 'VP8X') {
        const w = 1 + (body[24] | (body[25] << 8) | (body[26] << 16));
        const h = 1 + (body[27] | (body[28] << 8) | (body[29] << 16));
        return { width: w, height: h, isVector: false };
      }
      if (chunk === 'VP8L' && body.length >= 25) {
        const bits = body.readUInt32LE(21);
        return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1, isVector: false };
      }
      if (chunk === 'VP8 ' && body.length >= 30) {
        return { width: body.readUInt16LE(26) & 0x3fff, height: body.readUInt16LE(28) & 0x3fff, isVector: false };
      }
    }
    if (type === 'image/jpeg') {
      let i = 2;
      while (i + 9 < body.length) {
        if (body[i] !== 0xff) {
          i++;
          continue;
        }
        const marker = body[i + 1];
        if (marker === 0xc0 || marker === 0xc2) {
          return { width: body.readUInt16BE(i + 7), height: body.readUInt16BE(i + 5), isVector: false };
        }
        const segLen = body.readUInt16BE(i + 2);
        if (segLen < 2) break;
        i += 2 + segLen;
      }
    }
  } catch {}
  return { width: 32, height: 32, isVector: false };
}

function scoreIcon(type, dims) {
  if (dims.isVector) return 10000;
  const minSide = Math.min(dims.width || 0, dims.height || 0);
  const maxSide = Math.max(dims.width || 1, dims.height || 1);
  const ratio = maxSide / Math.max(1, minSide);
  let score = Math.min(minSide, 512) * 10;
  if (type === 'image/png' || type === 'image/webp') score += 120;
  if (ratio > 1.8) score -= 400; // penaliza banners muito retangulares
  return score;
}

async function discoverIcon(targetUrl, fetcher = requestPublic) {
  const started = Date.now();
  const parsed = safeUrl(targetUrl);
  const origin = parsed.origin;
  const resource = (...args) => {
    if (Date.now() - started > 16000) throw new Error('Busca excedeu o prazo');
    return fetcher(...args);
  };

  const seen = new Set();
  let best = null;

  async function evaluateUrls(values) {
    for (const value of values) {
      if (!value || seen.has(value)) continue;
      seen.add(value);
      try {
        const file = await resource(value, 768 * 1024);
        const type = imageType(file.body, file.type);
        if (!type) continue;
        const dims = getImageDimensions(file.body, type);
        const score = scoreIcon(type, dims);
        const candidate = {
          body: file.body,
          type,
          url: file.url || value,
          width: dims.width,
          height: dims.height,
          isVector: dims.isVector,
          score,
        };
        if (!best || candidate.score > best.score) {
          best = candidate;
        }
        // Só interrompe cedo se já achou SVG vetorial ou ícone HD >= 128px
        if (dims.isVector || Math.min(dims.width, dims.height) >= 128) {
          return true;
        }
      } catch {}
    }
    return false;
  }

  let links = { icons: [], manifests: [] };
  try {
    const page = await resource(parsed.href, 320 * 1024);
    links = pageLinks(page.body.toString('utf8'), page.url || parsed.href);
  } catch {
    if (parsed.href !== origin && parsed.href !== `${origin}/`) {
      try {
        const page = await resource(origin, 320 * 1024);
        links = pageLinks(page.body.toString('utf8'), page.url || origin);
      } catch {}
    }
  }

  // 1. Tenta ícones declarados no HTML (se achar >= 128px ou SVG, retorna imediatamente)
  if (await evaluateUrls(links.icons)) return best;

  // 2. Tenta ícones HD declarados no manifest.json (comumente 192x192 / 512x512)
  for (const href of links.manifests) {
    try {
      const file = await resource(href, 128 * 1024);
      const manifest = JSON.parse(file.body.toString('utf8'));
      const icons = Array.isArray(manifest.icons) ? manifest.icons : [];
      const urls = icons
        .filter((item) => typeof item.src === 'string')
        .sort((a, b) => (parseInt(b.sizes, 10) || 0) - (parseInt(a.sizes, 10) || 0))
        .slice(0, 4)
        .flatMap((item) => {
          try {
            return [safeUrl(item.src, file.url || href).href];
          } catch {
            return [];
          }
        });
      if (await evaluateUrls(urls)) return best;
    } catch {}
  }

  // 3. Tenta caminhos convencionais de alta definição antes de cair em favicon.ico
  const conventional = [
    '/favicon.svg',
    '/apple-touch-icon.png',
    '/apple-touch-icon-precomposed.png',
    '/android-chrome-512x512.png',
    '/android-chrome-192x192.png',
    '/icon-512.png',
    '/icon-192.png',
    '/assets/favicon/apple-touch-icon.png',
    '/assets/favicon/favicon.svg',
    '/favicon.png',
    '/icon.png',
    '/favicon.ico',
  ].map((p) => new URL(p, origin).href);

  await evaluateUrls(conventional);
  return best;
}

const cache = new Map();
const pending = new Map();

async function getIcon(value) {
  const origin = safeUrl(value).origin;
  const entry = cache.get(origin);
  if (entry && entry.expires > Date.now()) return entry.icon;
  if (pending.has(origin)) return pending.get(origin);
  if (pending.size >= 16) throw new Error('Busca ocupada');
  const work = discoverIcon(value)
    .then((icon) => {
      if (cache.size >= 256) cache.delete(cache.keys().next().value);
      cache.set(origin, { icon, expires: Date.now() + (icon ? 6 * 3600000 : 60000) });
      return icon;
    })
    .finally(() => pending.delete(origin));
  pending.set(origin, work);
  return work;
}

module.exports = { getIcon, discoverIcon, pageLinks, imageType, getImageDimensions, publicIPv4, safeUrl };
