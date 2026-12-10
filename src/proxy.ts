import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const handleI18n = createMiddleware(routing);

const blockedPaths = [
  /^\/\.env(?:\.[^/]+)?\/?$/i,
  /^\/\.git(?:\/|$)/i,
  /^\/wp-login\.php\/?$/i,
  /^\/xmlrpc\.php\/?$/i,
];

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (blockedPaths.some((pattern) => pattern.test(pathname))) {
    return new NextResponse(null, { status: 404 });
  }

  return handleI18n(request);
}

export const config = {
  matcher: [
    "/((?!api|admin|_next|_vercel|favicon.ico|icon.png|apple-icon.png|robots.txt|sitemap.xml|llms.txt|.*\\..*).*)",
    "/.env",
    "/.env.:suffix",
    "/.git/:path*",
    "/wp-login.php",
    "/xmlrpc.php",
  ],
};
