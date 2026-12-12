export const prerender = false;

import type { APIRoute } from 'astro';
import {
  CMS_COOKIE_NAME,
  createSessionToken,
  getCmsCredentials,
} from '../../../lib/cms-auth';

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  const formData = await request.formData();
  const username = String(formData.get('username') || '').trim();
  const password = String(formData.get('password') || '');

  const expected = getCmsCredentials();
  if (username !== expected.username || password !== expected.password) {
    return redirect('/cms-login?error=1', 302);
  }

  const token = await createSessionToken(username);
  cookies.set(CMS_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  return redirect('/keystatic', 302);
};
