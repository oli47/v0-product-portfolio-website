import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { Analytics } from "@/components/analytics";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/theme-provider";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { PageTransition } from "@/components/page-transition";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600"],
});

const META_DESCRIPTION =
  "Olaf Otrząsek, Senior Product Designer with 7+ years in SaaS. I design how a product works as much as how it looks.";

export const metadata: Metadata = {
  title: { default: "Olaf Otrząsek · Senior Product Designer", template: "%s · Olaf Otrząsek" },
  description: META_DESCRIPTION,
  metadataBase: new URL("https://www.00laf.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Olaf Otrząsek · Senior Product Designer",
    description: META_DESCRIPTION,
    url: "https://www.00laf.com",
    siteName: "Olaf Otrząsek",
    images: [
      {
        url: "/images/og-thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Olaf Otrząsek · Senior Product Designer",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Olaf Otrząsek · Senior Product Designer",
    description: META_DESCRIPTION,
    images: ["/images/og-thumbnail.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/ppmondwest-regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/ppneuebit-bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Olaf Otrząsek",
              url: "https://www.00laf.com",
              jobTitle: "Senior Product Designer",
              description: META_DESCRIPTION,
              sameAs: ["https://www.linkedin.com/in/olafotrzasek/"],
            }),
          }}
        />
        <meta
          name="google-site-verification"
          content="pa_6ATuIpCRPicyx4NIKwWLa-nTBiEws9-jxEtU7ygw"
        />
      </head>
      <body
        className={`${dmSans.variable} font-sans antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:rounded-sm focus:bg-[var(--accent)] focus:text-white focus:text-eyebrow"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          disableTransitionOnChange
        >
          <SmoothScroll />
          <Nav />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
