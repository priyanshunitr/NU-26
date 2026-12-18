import type { ReactNode } from "react";
import Footer from "@/components/Footer/Footer";
import StickyReveal from "@/components/StickyReveal/StickyReveal";

interface SubpageShellProps {
  children: ReactNode;
  className?: string;
  offsetClassName?: string;
}

export default function SubpageShell({
  children,
  className = "",
  offsetClassName = "pt-[calc(115*(100vw/1308))] max-[600px]:pt-[calc(88*(100vw/390))]",
}: SubpageShellProps) {
  return (
    <>
      <StickyReveal className={className}>
        <main>
          <div className={offsetClassName}>{children}</div>
        </main>
      </StickyReveal>
      <Footer />
    </>
  );
}
