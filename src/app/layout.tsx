import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FitVision AI - 虚拟试衣",
  description: "智能虚拟试衣，在购买前看到衣服穿在身上的效果",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
