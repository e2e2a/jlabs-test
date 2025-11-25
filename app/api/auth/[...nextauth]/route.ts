import NextAuth, { SessionStrategy, User } from 'next-auth';
import clientPromise from '@/lib/db/connect-adapter';
import { authCallbacks } from '@/lib/nextauth/callback';
import CredentialsProvider from 'next-auth/providers/credentials';
import { MongoDBAdapter } from '@next-auth/mongodb-adapter';
import { userRepository } from '@/repository/user';

export const authOptions = {
  adapter: MongoDBAdapter(clientPromise),
  debug: true,
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt' as SessionStrategy,
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
      },
      async authorize(credentials): Promise<User | null> {
        if (!credentials) return null;
        const user = await userRepository.getUser({ email: credentials.email }, true);
        if (!user) return null;

        return { id: user._id!.toString(), email: user.email, emailVerified: null };
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: authCallbacks,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
