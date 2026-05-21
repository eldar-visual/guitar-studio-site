import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "אמנות הגיטרה | סטודיו בוטיק לנגינה",
  description: "שיעורי גיטרה בסטנדרט פרימיום - טכניקה, נשמה ויצירתיות.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}