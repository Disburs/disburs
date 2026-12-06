import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import ProductBand from "@/components/landing/ProductBand";
import Benefits from "@/components/landing/Benefits";
import Showcase from "@/components/landing/Showcase";
import Capabilities from "@/components/landing/Capabilities";
import Privacy from "@/components/landing/Privacy";
import Security from "@/components/landing/Security";
import Proof from "@/components/landing/Proof";
import Pricing from "@/components/landing/Pricing";
import Faq from "@/components/landing/Faq";
import FinalCta from "@/components/landing/FinalCta";
import Footer from "@/components/landing/Footer";

/**
 * The landing page, December 2026. Order follows the research in
 * research/landing-2026-12/research.md: hero, the product on a mint band,
 * three benefits, the pinned how-it-works, the capability list, the ledger
 * comparison, security, proof numbers, pricing, FAQ, final CTA, footer with
 * the large wordmark.
 */
export default function Home() {
  return (
    <main id="top" className="overflow-x-clip">
      <Nav />
      <Hero />
      <ProductBand />
      <Benefits />
      <Showcase />
      <Capabilities />
      <Privacy />
      <Security />
      <Proof />
      <Pricing />
      <Faq />
      <FinalCta />
      <Footer />
    </main>
  );
}
