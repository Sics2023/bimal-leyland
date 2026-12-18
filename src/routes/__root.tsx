import { HeadContent, Link, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import soraFont from "@fontsource-variable/sora/files/sora-latin-wght-normal.woff2?url";
import manropeFont from "@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url";
import { SITE } from "@/lib/site";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { FloatingCTAs } from "@/components/site/Floating";
import { AssistantLoader } from "@/components/site/AssistantLoader";
import { EnquiryDialog } from "@/components/site/Enquiry";
import { RevealSafety } from "@/components/site/Reveal";
import { btn } from "@/components/site/kit";

const TITLE = `${SITE.name} — Authorised Ashok Leyland Dealer in Guwahati, Assam`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#061634" },
      { title: TITLE },
      { name: "description", content: SITE.description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE.name },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: SITE.description },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", sizes: "64x64", href: "/favicon.png" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      // self-hosted fonts: fetch the two latin files early so text renders in the right font straight away
      { rel: "preload", as: "font", type: "font/woff2", href: soraFont, crossOrigin: "anonymous" },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: manropeFont,
        crossOrigin: "anonymous",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["AutoDealer", "LocalBusiness"],
          "@id": `${SITE.url}/#dealer`,
          name: SITE.name,
          description: SITE.description,
          url: SITE.url,
          telephone: SITE.phone,
          email: SITE.email,
          brand: { "@type": "Brand", name: "Ashok Leyland" },
          address: {
            "@type": "PostalAddress",
            streetAddress: SITE.address.line2,
            addressLocality: SITE.address.city,
            addressRegion: SITE.address.state,
            postalCode: SITE.address.pin,
            addressCountry: "IN",
          },
          areaServed: [{ "@type": "State", name: "Assam" }],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <RevealSafety />
      <Navbar />
      <div className="pb-16 md:pb-0">
        <Outlet />
        <Footer />
      </div>
      <FloatingCTAs />
      <AssistantLoader />
      <EnquiryDialog />
    </>
  );
}

function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-navy px-6 pt-24 text-center text-white">
      <title>{`Page not found — ${SITE.name}`}</title>
      <meta name="robots" content="noindex, follow" />
      <div>
        <p className="font-display text-8xl font-semibold text-gradient">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold">This road doesn't go anywhere.</h1>
        <p className="mt-2 text-white/60">
          The page you're looking for has moved or never existed.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/" className={btn.primary}>
            Back to home
          </Link>
          <Link to="/vehicles" className={btn.glass}>
            Browse vehicles
          </Link>
        </div>
      </div>
    </main>
  );
}
