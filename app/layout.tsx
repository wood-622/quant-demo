import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QuantFlow · AI Quant Trading Demo",
  description: "A polished demo dashboard for a quantitative trading product.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}