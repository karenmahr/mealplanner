import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  secret: process.env.BETTER_AUTH_SECRET,
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;

      const isProtected =
        nextUrl.pathname.startsWith('/planner') ||
        nextUrl.pathname.startsWith('/recipes/new') ||
        /^\/recipes\/[^/]+\/edit(\/|$)/.test(nextUrl.pathname);

      if (isProtected) {
        if (isLoggedIn) return true;
        return false;
      }

      if (isLoggedIn && nextUrl.pathname === '/login') {
        return Response.redirect(new URL('/recipes', nextUrl));
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;