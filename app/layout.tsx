import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import { SITE_CONFIG, withBasePath } from "@/lib/config";
import { ClientProviders } from "@/components/ClientProviders";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: SITE_CONFIG.keywords,
  icons: {
    icon: withBasePath("/logo.png"),
    apple: withBasePath("/logo.png"),
  },
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
  openGraph: {
    type: "website",
    url: SITE_CONFIG.siteUrl,
    title: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}`,
    description: SITE_CONFIG.description,
    siteName: `${SITE_CONFIG.name} Portfolio`,
    images: [
      {
        url: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.profileImage}?v=2`,
        secureUrl: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.profileImage}?v=2`,
        type: "image/png",
        width: 880,
        height: 968,
        alt: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}`,
    description: SITE_CONFIG.description,
    images: [`${SITE_CONFIG.siteUrl}${SITE_CONFIG.profileImage}?v=2`],
  },
  verification: {
    google: "googlea273fcb98edafd0e.html",
  },
};

/**
 * Inline pre-paint script to set data-theme before first paint,
 * preventing any flash of incorrect theme.
 */
const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('jeeva-portfolio-theme');
    var theme = stored === 'dark' || stored === 'light'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${displayFont.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="relative min-h-screen antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {/* Subtle film grain overlay */}
        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none fixed inset-0 z-40"
        />
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
