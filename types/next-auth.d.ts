import { DefaultSession, DefaultUser } from 'next-auth';
import { AdapterUser as DefaultAdapterUser } from 'next-auth/adapters';

declare module 'next-auth' {
  interface User extends DefaultUser {
    _id?: string;
    email: string;
    /** Keep this for NextAuth compatibility */
    emailVerified: Date | null;
  }

  interface Session {
    user: {
      _id?: string;
      email: string;
      emailVerified: Date | null;
    } & DefaultSession['user'];
  }
}

declare module 'next-auth/adapters' {
  interface AdapterUser extends DefaultAdapterUser {
    _id?: string;
    email?: string;
    /** Required by NextAuth core */
    emailVerified: Date | null;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    _id?: string;
    email: string;
  }
}