import { defineMiddleware } from 'astro:middleware';
import { CMS_COOKIE_NAME, verifySessionToken } from './lib/cms-auth';

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  const isKeystaticPage = pathname === '/keystatic' || pathname.startsWith('/keystatic/');
  const isKeystaticApi = pathname.startsWith('/api/keystatic/');

  if (isKeystaticPage || isKeystaticApi) {
    const token = context.cookies.get(CMS_COOKIE_NAME)?.value;
    const isAuthenticated = await verifySessionToken(token);

    if (!isAuthenticated) {
      if (isKeystaticApi) {
        return new Response(JSON.stringify({ error: 'Unauthorized' }), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      return context.redirect('/cms-login', 302);
    }
  }

  const response = await next();

  // Inject Auto-Save, Activity Log & Logout Companion on /keystatic HTML pages
  if (
    isKeystaticPage &&
    response.headers.get('content-type')?.includes('text/html')
  ) {
    const html = await response.text();
    const tag = '<script src="/cms-companion.js" charset="utf-8" defer></script>';
    const injected = /<\/body>/i.test(html)
      ? html.replace(/<\/body>/i, `${tag}</body>`)
      : `${html}${tag}`;
    const headers = new Headers(response.headers);
    headers.delete('content-length');
    return new Response(injected, {
      status: response.status,
      headers,
    });
  }

  return response;
});
