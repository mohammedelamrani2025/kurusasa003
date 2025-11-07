import type { Metadata } from "next";
import "./globals.css";
import ClientBody from "./ClientBody";
import WalletProvider from "@/components/WalletProvider";

export const metadata: Metadata = {
  title: "Kuru Exchange",
  description: "Kuru :)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <ClientBody>
        <WalletProvider>{children}</WalletProvider>
      </ClientBody>
    </html>
  );
}
