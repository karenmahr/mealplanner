import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  secret: process.env.BETTER_AUTH_SECRET,
  // Auth.js validates the request host before handling credentials callbacks.
  // This app is deployed only to its configured local/Vercel hosts.
  trustHost: true,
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

    // Store the authenticated user's database ID in the JWT.
    // This makes the ID available across authenticated requests.
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }

      return token;
    },

    // Expose the database ID through session.user so server-side
    // operations can associate feedback with the authenticated user.
    session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = String(token.id);
      }

      return session;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
