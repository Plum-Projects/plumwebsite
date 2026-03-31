import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { auth } from './auth';
import { NextRequest, NextResponse } from 'next/server';

const intlMiddleware = createMiddleware(routing);

export default async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protect /profile routes across all locales
  const isProfileRoute = /^\/(tr|en)\/profile/.test(pathname);

  if (isProfileRoute) {
    const session = await auth();
    if (!session) {
      const locale = pathname.startsWith('/en') ? 'en' : 'tr';
      const loginUrl = new URL(`/${locale}/login`, req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: ['/', '/(tr|en)/:path*'],
};
