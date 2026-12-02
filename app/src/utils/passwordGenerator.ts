export interface PasswordGenOptions {
  length?: number;
  uppercase?: boolean;
  lowercase?: boolean;
  numbers?: boolean;
  symbols?: boolean;
}

export function generateStrongPassword({
  length = 18,
  uppercase = true,
  lowercase = true,
  numbers = true,
  symbols = true,
}: PasswordGenOptions = {}): string {
  const pools: string[] = [];
  if (uppercase) pools.push('ABCDEFGHJKLMNPQRSTUVWXYZ');
  if (lowercase) pools.push('abcdefghijkmnopqrstuvwxyz');
  if (numbers) pools.push('23456789');
  if (symbols) pools.push('!@#$%&*-_=+?');

  const activePools = pools.length > 0 ? pools : ['abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'];
  const fullCharset = activePools.join('');
  const chars: string[] = [];

  const randomIndex = (max: number) => {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] % max;
  };

  // Garante ao menos 1 caractere de cada conjunto habilitado
  for (const pool of activePools) {
    chars.push(pool[randomIndex(pool.length)]);
  }
  while (chars.length < Math.max(8, length)) {
    chars.push(fullCharset[randomIndex(fullCharset.length)]);
  }

  // Embaralha com Fisher-Yates usando CSPRNG
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join('');
}
