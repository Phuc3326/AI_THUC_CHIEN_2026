import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "QuadCore Studio — Đội ngũ Phát triển Sản phẩm (PM, BA, FE, BE)",
  description:
    "Website giới thiệu năng lực tổng quan và hồ sơ chi tiết 4 vai trò cốt lõi: Product Manager, Business Analyst, Frontend Engineer, Backend Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={inter.className}>
      <body className="min-h-screen antialiased selection:bg-indigo-100 selection:text-indigo-900">
        {children}
      </body>
    </html>
  );
}
