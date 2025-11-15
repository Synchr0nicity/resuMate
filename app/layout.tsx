import Nav from "@/components/Nav";
import "./globals.css";
import SessionProvider from "./providers/SessionProvider";
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";

export const metadata = {
  title: "Resumate",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  console.log("session", session);
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          {session && <Nav />}
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
