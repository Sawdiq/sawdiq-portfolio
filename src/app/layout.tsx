import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = "https://www.sawdiq.com";
const SITE_TITLE =
  "Sawdiq Jinad — Corporate Operations Engineer & UX/Product Designer";
const SITE_DESCRIPTION =
  "Portfolio of Sawdiq Jinad — Corporate Operations Engineer at Google and UX/Product Designer based in Austin, TX. Crafting systems-first interfaces, enterprise workflows, and AI-assisted product experiences.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s · Sawdiq Jinad",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Sawdiq Jinad",
    "UX Designer",
    "Product Designer",
    "Corporate Operations Engineer",
    "Google",
    "Austin TX",
    "Design Systems",
    "Enterprise UX",
    "Human-Centered Design",
    "AI Prototyping",
    "Portfolio",
  ],
  authors: [{ name: "Sawdiq Jinad", url: SITE_URL }],
  creator: "Sawdiq Jinad",
  publisher: "Sawdiq Jinad",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      {
        url: "/images/favicon-portrait.png",
        type: "image/png",
        sizes: "48x48",
      },
    ],
    shortcut: ["/images/favicon-portrait.png"],
    apple: [
      {
        url: "/images/sawdiq-avatar.png",
        type: "image/png",
        sizes: "400x400",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Sawdiq Jinad",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0B0E" },
    { media: "(prefers-color-scheme: light)", color: "#F8F9FB" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `(function(){try{var s=localStorage.getItem('sawdiq-theme');var t=s==='light'||s==='dark'?s:'dark';var r=document.documentElement;r.dataset.theme=t;r.classList.toggle('dark',t==='dark');}catch(e){var r=document.documentElement;r.dataset.theme='dark';r.classList.add('dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
