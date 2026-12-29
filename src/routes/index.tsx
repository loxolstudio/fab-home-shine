import { createFileRoute } from '@tanstack/react-router'
import {
  AreasAndContact,
  Hero,
  MobileActionBar,
  Pricing,
  Proof,
  Services,
  SiteHeader,
  TrustStrip,
} from "@/components/home/sections";

const title = "FAB Windows & Gutters | Window, Gutter & Driveway Cleaning in Bilston";
const description =
  "Streak-free window, gutter and driveway restoration across Bilston, Coseley, Wolverhampton & Walsall. Get a free WhatsApp quote.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <SiteHeader />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <Proof />
        <Pricing />
      </main>
      <AreasAndContact />
      <MobileActionBar />
    </div>
  );
}
