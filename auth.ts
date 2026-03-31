import NextAuth from "next-auth"
import Discord from "next-auth/providers/discord"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Discord],
  trustHost: true,
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async session({ session, token }) {
      // Expose Discord user ID on the session object
      if (token.discordId) {
        (session.user as any).discordId = token.discordId as string;
      }
      return session;
    },
    async jwt({ token, account }) {
      // On first sign-in, account.providerAccountId is the Discord user ID
      if (account?.providerAccountId) {
        token.discordId = account.providerAccountId;
      }
      return token;
    },
  },
})
