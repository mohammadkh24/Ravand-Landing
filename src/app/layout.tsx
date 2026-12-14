import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "روند | رشد اتفاقی نیست",
  description: "روند؛ دستیار هوشمند رشد تولیدکنندگان محتوا. مسیر رشد پیجت را بشناس.",
  applicationName: "RAVAND",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
