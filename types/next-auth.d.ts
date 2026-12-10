
import { DefaultSession } from 'next-auth';


// Extend Auth.js session types to include the database user ID.
// This keeps TypeScript aware of the additional property exposed
// by the session callback in auth.config.ts.
declare module 'next-auth' {
    interface Session {
        user: {
            id: string;
        } & DefaultSession['user'];
    }
}

// Extend the JWT type to include the authenticated user's database ID.
declare module 'next-auth/jwt' {
    interface JWT {
        id?: string;
    }
}
