import { NextResponse } from 'next/server';

export function middleware(request) {
  const token = request.cookies.get('auth_token')?.value;
  const { pathname } = request.nextUrl;

  //! 1. Redirect to login if accessing protected route without token
  if (pathname.startsWith('/tasks')) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  //! 2. Redirect to tasks if accessing login page with token
  if (pathname === '/login') {
    if (token) {
      return NextResponse.redirect(new URL('/tasks', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/tasks/:path*', '/login'],
};
