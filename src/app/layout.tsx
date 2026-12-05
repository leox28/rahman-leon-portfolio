import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const REPO_NAME = "rahman-leon-portfolio";
const USERNAME = "rahamanleon";
const SITE_URL = `https://${USERNAME}.github.io/${REPO_NAME}/`;
const SITE_NAME = "Rahman Leon";
const DESCRIPTION =
  "Rahman Leon — Student, Software Developer & AI Enthusiast from Rajshahi, Bangladesh. Building clean web experiences and AI-powered tools with React, Node.js, and more.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rahman Leon — Software Developer & AI Enthusiast",
    template: "%s | Rahman Leon",
  },
  description: DESCRIPTION,
  keywords: [
    "Rahman Leon",
    "software developer",
    "portfolio",
    "Rajshahi",
    "Bangladesh",
    "React developer",
    "Node.js",
    "JavaScript",
    "Java",
    "MongoDB",
    "AI enthusiast",
    "web developer",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Rahman Leon — Software Developer & AI Enthusiast",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahman Leon — Software Developer & AI Enthusiast",
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07070c" },
    { media: "(prefers-color-scheme: light)", color: "#fbfbfe" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Applied before first paint so the correct theme shows with no flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t='dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}