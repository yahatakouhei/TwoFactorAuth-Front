import type { Metadata } from "next";
import "./globals.css";
import Header from "@/src/components/organisms/Header/Header"
import Footer from "@/src/components/organisms/Footer/Footer"

export const metadata: Metadata = {
  title: "2FA App",
  description: "Two-Factor Authentication App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <Header/>
        <main>
          {children}
        </main>
        <Footer/>
      </body>
    </html>
  );
}
