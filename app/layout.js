import "./globals.css";
import { site } from "@/lib/site";
import { Header, Footer } from "@/components/Chrome";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} | Chai, Coffee, Momos & Snacks`,
    template: `%s | ${site.fullName}`,
  },
  description: site.description,
  keywords: site.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.fullName,
    description: site.description,
    url: site.url,
    siteName: site.fullName,
    locale: "hi_IN",
    type: "website",
  },
};

export const viewport = { themeColor: "#0e0b08" };

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Hind:wght@400;500;600&family=Poppins:wght@400;500;600&display=swap"
        />
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>
        <div className="ambient" aria-hidden="true">
          <span />
          <span />
        </div>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
