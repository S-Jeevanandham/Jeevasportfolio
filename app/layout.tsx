import type { Metadata } from "next";
import "@/styles/globals.css";
import { FAQ_ITEMS, SITE_CONFIG, withBasePath } from "@/lib/config";
import { ClientProviders } from "@/components/ClientProviders";
import { BoardingLoader } from "@/components/BoardingLoader";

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
    canonical: `${SITE_CONFIG.siteUrl}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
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
    google: "FuToIraj7XFFiXXdfwfKeDcMJjSQL07aYymHeSWC8mA",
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_CONFIG.siteUrl}/#person`,
      name: SITE_CONFIG.fullName,
      url: SITE_CONFIG.siteUrl,
      image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.profileImage}`,
      jobTitle: `Freelance ${SITE_CONFIG.role}`,
      email: SITE_CONFIG.email,
      telephone: SITE_CONFIG.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kumbakonam",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      knowsAbout: [
        "Java",
        "Spring Boot",
        "React.js",
        "Next.js",
        "Python",
        "PHP",
        "MySQL",
        "MongoDB",
        "REST APIs",
        "Full Stack Web Development",
      ],
      sameAs: [
        SITE_CONFIG.socials.github,
        SITE_CONFIG.socials.linkedin,
        SITE_CONFIG.socials.googleCloud,
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_CONFIG.siteUrl}/#service`,
      name: `${SITE_CONFIG.fullName} — Freelance Web Development`,
      url: SITE_CONFIG.siteUrl,
      provider: { "@id": `${SITE_CONFIG.siteUrl}/#person` },
      areaServed: ["Tamil Nadu", "India", "Remote"],
      serviceType: [
        "Full Stack Web Application Development",
        "Java Spring Boot API Development",
        "React & Next.js Frontend Development",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="relative min-h-screen antialiased">
        <BoardingLoader name={SITE_CONFIG.name} role={SITE_CONFIG.role} />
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
