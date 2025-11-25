import { Account, Profile, Session, User } from 'next-auth';
import { JWT } from 'next-auth/jwt';
import connectDb from '../db/connect';
import { AdapterUser } from 'next-auth/adapters';
import { userRepository } from '@/repository/user';

export const authCallbacks = {
  async signIn(params: { user: User | AdapterUser; account: Account | null; profile?: Profile; email?: { verificationRequest?: boolean }; credentials?: Record<string, unknown> }): Promise<boolean> {
    const { user, account, profile } = params;
    console.log('running ath')
    await connectDb();
    if (account?.provider === 'credentials') {}
    return true;
  },
  async session(params: { session: Session; user: AdapterUser; token: JWT }) {
    const { session, user } = params;
    await connectDb();
    console.log('user123', session)
    if (session && session.user.email) {
      const user = await userRepository.getUser({ email: session.user.email }, true);
      if(!user) return null
      session.user._id = user._id as string;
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
