import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

const SECRET = process.env.NEXTAUTH_SECRET;

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Only protect these paths
  if (pathname.startsWith('/') || pathname.startsWith('/login')) {
    const token = await getToken({ req: request, secret: SECRET });
    console.log('token', token);
    if (!token) {
      // Not authenticated, redirect to login
      const res = NextResponse.redirect(new URL('/login', request.url));
      // Optional: store the last attempted path
      res.cookies.set('lastPath', request.nextUrl.pathname + request.nextUrl.search, { path: '/' });
      return res;
    }

    // Optional: attach token info to headers for downstream
    const response = NextResponse.next();
    return response;
  }

  // Public routes
  return NextResponse.next();
}

export const config = {
  matcher: ['/'],
};
