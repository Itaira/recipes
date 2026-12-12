import type { Metadata } from "next";
import Link from "next/link";
import { Frank_Ruhl_Libre, Heebo } from "next/font/google";
import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
});

const frankRuhl = Frank_Ruhl_Libre({
  variable: "--font-frank-ruhl",
  subsets: ["hebrew", "latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://recipes-azure-seven.vercel.app"),
  title: { default: "ספר המתכונים", template: "%s · ספר המתכונים" },
  description: "אוסף המתכונים שלי.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} ${frankRuhl.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <header className="no-print border-b border-line">
          <div className="mx-auto max-w-5xl px-5 py-4">
            <Link href="/" className="font-serif text-2xl font-bold tracking-tight">
              ספר המתכונים
            </Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8">{children}</main>
      </body>
    </html>
  );
}
