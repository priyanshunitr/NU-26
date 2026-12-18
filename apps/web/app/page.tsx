import Hero from "@/components/Hero/Hero";
import Footer from "@/components/Footer/Footer";
import StickyReveal from "@/components/StickyReveal/StickyReveal";

export default function WebHomePage() {
  return (
    <>
      <StickyReveal className="bg-[#790d26]">
        <Hero />
      </StickyReveal>
      <Footer />
    </>
  );
}
