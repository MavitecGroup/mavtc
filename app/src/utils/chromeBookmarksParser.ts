export interface ChromeBookmarkItem {
  id: string;
  nome: string;
  url: string;
  grupo: string;
  categoria: string;
  icone: string;
}

const ROOT_GENERIC_FOLDERS = new Set([
  'favoritos',
  'bookmarks',
  'barra de favoritos',
  'bookmarks bar',
  'outros favoritos',
  'other bookmarks',
  'favoritos do celular',
  'mobile bookmarks',
]);

function defaultFaviconForUrl(url: string): string {
  try {
    const host = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${host}&sz=128`;
  } catch {
    return 'globe';
  }
}

function isValidWebUrl(url: string): boolean {
  return url.startsWith('http://') || url.startsWith('https://');
}

function pickHierarchy(folderStack: string[]): { grupo: string; categoria: string } {
  const meaningful = folderStack.filter((f) => !ROOT_GENERIC_FOLDERS.has(f.toLowerCase()));
  if (meaningful.length >= 1) {
    return {
      grupo: 'Favoritos Chrome',
      categoria: meaningful[meaningful.length - 1].slice(0, 64),
    };
  }
  return { grupo: 'Favoritos Chrome', categoria: 'Geral' };
}

function parseChromeHtml(html: string): ChromeBookmarkItem[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const results: ChromeBookmarkItem[] = [];
  let counter = 0;

  function walkDl(dl: Element, folderStack: string[]) {
    const children = Array.from(dl.children);
    for (let i = 0; i < children.length; i++) {
      const el = children[i];
      const tag = el.tagName.toUpperCase();

      if (tag === 'DT') {
        const directChildren = Array.from(el.children);
        const h3 = directChildren.find((c) => c.tagName.toUpperCase() === 'H3');
        const link = directChildren.find((c) => c.tagName.toUpperCase() === 'A');
        const nestedDl = directChildren.find((c) => c.tagName.toUpperCase() === 'DL');

        if (h3) {
          const folderName = (h3.textContent || '').trim() || 'Chrome';
          const nextStack = [...folderStack, folderName];
          if (nestedDl) {
            walkDl(nestedDl, nextStack);
          } else {
            // Alguns formatos colocam o <DL> como próximo irmão do <DT>
            const nextEl = children[i + 1];
            if (nextEl && nextEl.tagName.toUpperCase() === 'DL') {
              walkDl(nextEl, nextStack);
              i++;
            }
          }
        } else if (link) {
          const href = (link.getAttribute('href') || '').trim();
          if (isValidWebUrl(href)) {
            const rawIcon = (link.getAttribute('icon') || '').trim();
            const icone =
              rawIcon.startsWith('data:image/') || rawIcon.startsWith('https://') || rawIcon.startsWith('http://')
                ? rawIcon
                : defaultFaviconForUrl(href);
            const nome = (link.textContent || '').trim().slice(0, 128);
            const { grupo, categoria } = pickHierarchy(folderStack);
            results.push({
              id: `chrome-bm-${counter++}`,
              nome,
              url: href,
              grupo,
              categoria,
              icone,
            });
          }
        }
      } else if (tag === 'DL') {
        walkDl(el, folderStack);
      } else if (tag === 'P') {
        // Netscape HTML frequentemente envolve itens em <p>
        const innerDl = el.querySelector(':scope > dl');
        if (innerDl) walkDl(innerDl, folderStack);
      }
    }
  }

  const rootDls = Array.from(doc.body.querySelectorAll(':scope > dl'));
  if (rootDls.length > 0) {
    rootDls.forEach((dl) => walkDl(dl, []));
  } else {
    // Fallback: varre todos os <a> se o HTML não seguir a estrutura <DL> padrão
    const links = Array.from(doc.querySelectorAll('a[href]'));
    for (const link of links) {
      const href = (link.getAttribute('href') || '').trim();
      if (!isValidWebUrl(href)) continue;
      const rawIcon = (link.getAttribute('icon') || '').trim();
      results.push({
        id: `chrome-bm-${counter++}`,
        nome: (link.textContent || '').trim().slice(0, 128),
        url: href,
        grupo: 'Geral',
        categoria: 'Chrome',
        icone:
          rawIcon.startsWith('data:image/') || rawIcon.startsWith('https://') || rawIcon.startsWith('http://')
            ? rawIcon
            : defaultFaviconForUrl(href),
      });
    }
  }

  return results;
}

interface ChromeJsonNode {
  type?: string;
  name?: string;
  url?: string;
  children?: ChromeJsonNode[];
}

function parseChromeJson(jsonText: string): ChromeBookmarkItem[] {
  const parsed = JSON.parse(jsonText);
  const roots = parsed?.roots;
  if (!roots || typeof roots !== 'object') {
    throw new Error('Formato JSON de favoritos do Chrome inválido');
  }

  const results: ChromeBookmarkItem[] = [];
  let counter = 0;

  function walkNode(node: ChromeJsonNode, folderStack: string[]) {
    if (!node) return;
    if (node.type === 'url' && typeof node.url === 'string' && isValidWebUrl(node.url.trim())) {
      const url = node.url.trim();
      const { grupo, categoria } = pickHierarchy(folderStack);
      results.push({
        id: `chrome-bm-${counter++}`,
        nome: (node.name || '').trim().slice(0, 128),
        url,
        grupo,
        categoria,
        icone: defaultFaviconForUrl(url),
      });
      return;
    }

    if (Array.isArray(node.children)) {
      const nextStack = node.name ? [...folderStack, node.name.trim()] : folderStack;
      for (const child of node.children) {
        walkNode(child, nextStack);
      }
    }
  }

  Object.values(roots).forEach((rootNode) => {
    walkNode(rootNode as ChromeJsonNode, []);
  });

  return results;
}

export function parseChromeBookmarksFile(content: string, fileName = ''): ChromeBookmarkItem[] {
  const trimmed = content.trim();
  if (!trimmed) return [];

  if (fileName.toLowerCase().endsWith('.json') || trimmed.startsWith('{')) {
    return parseChromeJson(trimmed);
  }
  return parseChromeHtml(trimmed);
}
