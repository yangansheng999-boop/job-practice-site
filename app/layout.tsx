import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "个人求职刷题网页",
  description: "面向应届生求职复习的刷题和错题本工具"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
