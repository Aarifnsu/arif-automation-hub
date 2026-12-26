import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://arifaiautomationhub.com";
const siteTitle = "3AH | Arif AI Automation Hub";
const siteDescription =
  "3AH (Arif AI Automation Hub) builds Shopify stores, websites, brands and SEO that help businesses grow online. Start with a free website audit.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s | 3AH" },
  description: siteDescription,
  applicationName: "3AH",
  keywords: [
    "3AH",
    "Arif AI Automation Hub",
    "Shopify development",
    "AI automation",
    "web development",
    "SEO",
    "branding",
    "business automation",
  ],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "3AH",
    title: siteTitle,
    description: siteDescription,
    url: "./",
    images: [{ url: "/og-3ah.png", width: 1200, height: 630, alt: "3AH, Arif AI Automation Hub" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-3ah.png"] },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "3AH",
  alternateName: ["Arif AI Automation Hub", "Triple-A Hub"],
  url: siteUrl,
  logo: `${siteUrl}/icon.png`,
  email: "arif.frelance@gmail.com",
  sameAs: [
    "https://www.facebook.com/Arifautomationhub",
    "https://www.linkedin.com/company/arifautomationhub/",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.setAttribute('data-theme', localStorage.getItem('theme') || 'light');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTop />
          <WhatsAppFloat />
        </ThemeProvider>
      </body>
    </html>
  );
}
