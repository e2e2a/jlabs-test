import { Account, Profile, Session, User } from 'next-auth';
import { JWT } from 'next-auth/jwt';
import connectDb from '../db/connect';
import { AdapterUser } from 'next-auth/adapters';
import { userRepository } from '@/repository/user';

export const authCallbacks = {
  async signIn(params: { user: User | AdapterUser; account: Account | null; profile?: Profile; email?: { verificationRequest?: boolean }; credentials?: Record<string, unknown> }): Promise<boolean> {
    const { user, account, profile } = params;
    await connectDb();
    return true;
  },
  async session(params: { session: Session; user: AdapterUser; token: JWT }) {
    const { session, user } = params;
    await connectDb();

    if (session && session.user.email) {
      const foundUser = await userRepository.getUser({ email: session.user.email }, true);
      if (foundUser) {
        session.user._id = foundUser._id as string;
        session.user.email = foundUser.email;
        session.user.emailVerified = null;
      } else {
        session.user._id = undefined;
        session.user.emailVerified = null;
      }
    }

    return session;
  },

  async jwt(params: { token: JWT; user?: User | AdapterUser; account?: Account | null; profile?: Profile }) {
    const { token, user } = params;

    if (user) {
      token._id = user.id;
      token.email = user.email;
    }
    return token;
  },
};
