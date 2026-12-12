export const prerender = false;

import type { APIRoute } from 'astro';
import { CMS_COOKIE_NAME } from '../../../lib/cms-auth';

export const POST: APIRoute = async ({ cookies, redirect }) => {
  cookies.delete(CMS_COOKIE_NAME, { path: '/' });
  return redirect('/cms-login', 302);
};

export const GET: APIRoute = async ({ cookies, redirect }) => {
  cookies.delete(CMS_COOKIE_NAME, { path: '/' });
  return redirect('/cms-login', 302);
};
