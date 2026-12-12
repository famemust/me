export const CMS_COOKIE_NAME = 'famemust_cms_session';

function getSecret(): string {
  return (
    (typeof process !== 'undefined' && process.env?.CMS_SECRET) ||
    import.meta.env.CMS_SECRET ||
    'famemust-local-cms-secret-key-2026'
  );
}

export function getCmsCredentials() {
  const username =
    (typeof process !== 'undefined' && process.env?.CMS_USERNAME) ||
    import.meta.env.CMS_USERNAME ||
    'admin';
  const password =
    (typeof process !== 'undefined' && process.env?.CMS_PASSWORD) ||
    import.meta.env.CMS_PASSWORD ||
    'famemust2026';
  return { username, password };
}

async function hmacSign(message: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function createSessionToken(username: string): Promise<string> {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  const payload = `${username}:${exp}`;
  const sig = await hmacSign(payload, getSecret());
  return `${payload}:${sig}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const parts = token.split(':');
  if (parts.length !== 3) return false;
  const [username, expStr, sig] = parts;
  const exp = Number(expStr);
  if (!username || Number.isNaN(exp) || Date.now() > exp) return false;
  const expected = await hmacSign(`${username}:${expStr}`, getSecret());
  return sig === expected;
}
