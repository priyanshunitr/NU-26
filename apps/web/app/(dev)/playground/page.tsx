import type { CSSProperties } from "react";
import Hero from "@/components/Hero/Hero";
import Ticker from "@/components/Ticker/Ticker";
import About from "@/components/About/About";
import Events from "@/components/Events/Events";
import Faqs from "@/components/Faqs/Faqs";
import Sponsors from "@/components/Sponsors/Sponsors";
import Footer from "@/components/Footer/Footer";
import StickyReveal from "@/components/StickyReveal/StickyReveal";

export default function PlaygroundPage() {
  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink-soft)]">
      <StickyReveal className="bg-[var(--paper)]">
        <Hero />
      </StickyReveal>
      <Footer />
    </div>
  );
}
