import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import Session from "@/models/Session";
import Account from "@/models/Account";
import bcrypt from "bcryptjs";
import crypto from "crypto";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        await connectDB();
        // const user = await User.findOne({ email: credentials?.email });
        if (!credentials?.email) {
          throw new Error("Missing Email");
        }

        const user = await User.findOne({ email: credentials.email });
        if (!user) {
          throw new Error("User Not Found");
        }

        const isCorrect = await bcrypt.compare(
          credentials.password,
          user.password
        );
        if (!isCorrect) {
          throw new Error("Invalid Password");
        }
        // Create a session token
        const sessionToken = crypto.randomBytes(32).toString("hex");
        await Session.create({
          userId: user._id,
          sessionToken,
          expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
        });

        // Return user object + token to be added to JWT
        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          image: user.image,
          sessionToken, // this will be added to JWT
        };
      },
    }),
  ],

  secret: process.env.NEXTAUTH_SECRET,

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },

  callbacks: {
    // Add sessionToken to JWT
    async jwt({ token, user }) {
      if (user?.sessionToken) {
        token.sessionToken = user.sessionToken;
        token.id = user.id; // keep user id
      }
      return token;
    },

    // Make sessionToken available in session
    async session({ session, token }) {
      if (token?.sessionToken) {
        session.user.id = token.id;
        session.user.sessionToken = token.sessionToken;
      }
      return session;
    },

    async signIn({ user, account }) {
      await connectDB();

      let dbUser = await User.findOne({ email: user.email });
      if (!dbUser) {
        dbUser = await User.create({
          name: user.name,
          email: user.email,
          image: user.image,
        });
      }

      if (account) {
        const accountRecord = await Account.findOne({
          provider: account.provider,
          providerAccountId: account.providerAccountId,
        });
        if (!accountRecord) {
          await Account.create({
            userId: dbUser._id,
            provider: account.provider,
            providerAccountId: account.providerAccountId,
          });
        }
      }

      // For OAuth login, also create session token
      if (!user.sessionToken) {
        const token = crypto.randomBytes(32).toString("hex");
        await Session.create({
          userId: dbUser.id,
          sessionToken: token,
          expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
        });
        user.sessionToken = token;
      }

      return true;
    },
  },

  pages: {
    signIn: "/",
  },
};

const handler = NextAuth(authOptions);

// Export named HTTP methods
export { handler as GET, handler as POST };
