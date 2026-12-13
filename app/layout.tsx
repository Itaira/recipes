import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Fraunces, IBM_Plex_Sans_Hebrew, Noto_Serif_Hebrew } from "next/font/google";
import { Logo } from "@/components/Logo";
import NoZoom from "@/components/NoZoom";
import "./globals.css";

const notoSerif = Noto_Serif_Hebrew({
  variable: "--font-noto-serif",
  subsets: ["hebrew", "latin"],
  weight: "variable",
});

const plex = IBM_Plex_Sans_Hebrew({
  variable: "--font-plex",
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://recipes-azure-seven.vercel.app"),
  title: { default: "Recipes · המתכונים שלי", template: "%s · Recipes" },
  description: "המתכונים שלי: מסודרים, מוסברים ומוכנים לבישול, עם טיימר לכל שלב.",
  robots: { index: false, follow: false },
  openGraph: { siteName: "Recipes", locale: "he_IL", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#F3EADB",
  // The user asked for no zoom: keep the page at 100% so the phone never zooms it in or out on its own.
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="he"
      dir="rtl"
      suppressHydrationWarning
      className={`${notoSerif.variable} ${plex.variable} ${fraunces.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col">
        <NoZoom />
        <a href="#main" className="skip-link">
          דילוג לתוכן
        </a>
        <header className="no-print relative z-20">
          <div className="mx-auto flex max-w-[1312px] items-center justify-between px-5 py-4 md:px-10 md:py-6">
            <Link href="/" className="-m-2 rounded-[4px] p-2" transitionTypes={["nav-back"]}>
              <Logo className="h-9 w-auto md:h-11" />
            </Link>
          </div>
        </header>
        <main id="main" className="flex-1">
          {children}
        </main>
        <footer className="no-print bg-paper">
          <div className="ceramic-rule" aria-hidden="true" />
          <div className="mx-auto flex max-w-[1312px] flex-col items-start gap-4 px-5 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-10">
            <p>אתר אישי · התמונות נוצרו בבינה מלאכותית</p>
            <Logo className="h-8 w-auto" />
          </div>
        </footer>
      </body>
    </html>
  );
}
