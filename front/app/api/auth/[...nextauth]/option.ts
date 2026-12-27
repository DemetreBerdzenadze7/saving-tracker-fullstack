import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

const API = process.env.API_URL;

export const option: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        try {
          const response = await axios.post(`${API}/users/log-in`, {
            email: credentials?.email,
            password: credentials?.password,
          });

          const { token, user } = response.data;

          return {
            id: user._id,
            name: user.name,
            email: user.email,
            token,
          };
        } catch (error) {
          console.log(error);
          return null;
        }
      },
    }),
  ],

  session: { maxAge: 7 * 24 * 60 * 60 },

  pages: {
    signIn: "/sign-in",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.accessToken = user.token;
      }

      return token;
    },

    async session({ token, session }) {
      if (token.sub) {
        session.user.id = token.sub;
      }

      session.accessToken = token.accessToken;
      return session;
    },
  },
};
