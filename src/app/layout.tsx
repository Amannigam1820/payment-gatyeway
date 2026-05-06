import type { Metadata } from "next";
import ReduxProvider from "@/providers/ReduxProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Payment Gateway",
  description: "Mock payment gateway built with Next.js and Redux Toolkit",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-slate-100 text-slate-900 antialiased transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
