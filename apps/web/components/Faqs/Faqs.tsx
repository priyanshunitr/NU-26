"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { Baloo_2, Irish_Grover } from "next/font/google";
import CollageHeading from "./CollageHeading";
import { LINKS, CONTACTS, ADDRESS } from "@/content/links";
import paperDivider from "../../assets/section-art/paper-divider.webp";
import reader from "../../assets/faq-collage/reader.webp";
import chai from "../../assets/faq-collage/chai.webp";
import henna from "../../assets/faq-collage/henna.webp";
import lotus from "../../assets/faq-collage/lotus.webp";
import rose from "../../assets/faq-collage/rose.webp";
import reel from "../../assets/faq-collage/reel.webp";
import "./Faqs.css";

const bodyFont = Baloo_2({
  subsets: ["latin", "devanagari"],
  weight: ["400", "600", "800"],
  variable: "--font-faq-body",
  display: "swap",
});
const displayFont = Irish_Grover({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-faq-display",
  display: "swap",
});

const ext = { target: "_blank", rel: "noopener noreferrer" };

const FAQS = [
  {
    q: "What is Nitrutsav?",
    a: (
      <>
        The annual literary and cultural fest of NIT Rourkela, and Odisha&rsquo;s largest cultural
        fest. This year&rsquo;s theme is the Carnival of Colours.
      </>
    ),
  },
  {
    q: "When and where is Nitrutsav 2027?",
    a: <>6 to 8 February 2027, on the NIT Rourkela campus &mdash; {ADDRESS}.</>,
  },
  {
    q: "Which events can I take part in?",
    a: (
      <>
        Lalkaar (street play), Spotlight (monoact), Breakbeats (street dance battle), Footloose
        (flagship dance) and the MUN, with more being announced. See the{" "}
        <a href={LINKS.events} {...ext}>
          events page
        </a>{" "}
        for rules and details.
      </>
    ),
  },
  {
    q: "How do I register for the MUN?",
    a: (
      <>
        Registrations are open on the{" "}
        <a href={LINKS.mun} {...ext}>
          MUN registration page
        </a>
        .
      </>
    ),
  },
  {
    q: "Is there official merch?",
    a: (
      <>
        Yes &mdash; the Hue Riot and Carniquad T-shirts, in regular fit (₹379) and oversized (₹449).
        Grab yours on the{" "}
        <a href={LINKS.merch} {...ext}>
          merch page
        </a>
        .
      </>
    ),
  },
  {
    q: "Where can I find the brochure?",
    a: (
      <>
        The full brochure is in our{" "}
        <a href={LINKS.brochure} {...ext}>
          Google Drive folder
        </a>
        .
      </>
    ),
  },
  {
    q: "Who do I contact with questions?",
    a: (
      <>
        Reach the convenors:{" "}
        {CONTACTS.filter((c) => c.role === "Convenor").map((c, i) => (
          <span key={c.name}>
            {i > 0 && " or "}
            {c.name} (<a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a>)
          </span>
        ))}
        . All contacts are listed at the bottom of this page.
      </>
    ),
  },
];

interface FaqItemProps {
  q: string;
  a: ReactNode;
  index: number;
}

function FaqItem({ q, a, index }: FaqItemProps) {
  const [open, setOpen] = useState(index === 0);
  const id = useId();
  return (
    <div
      className="faq"
      data-open={open}
      data-reveal="faq"
      style={{ "--d": index % 3 } as CSSProperties}
    >
      <h3 className="faq__heading">
        <button
          className="faq__q"
          id={`${id}-question`}
          aria-expanded={open}
          aria-controls={`${id}-answer`}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="faq__num" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span>{q}</span>
          <span className="faq__icon" aria-hidden="true">
            +
          </span>
        </button>
      </h3>
      <div
        className="faq__panel"
        id={`${id}-answer`}
        role="region"
        aria-labelledby={`${id}-question`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="faq__panel-inner">
          <p className="faq__a">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function Faqs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const elements = section.querySelectorAll("[data-reveal]");
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    // Content stays readable before hydration; motion is an enhancement.
    section.classList.add("faqs--motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );
    elements.forEach((element) => observer.observe(element));
    const fallback = window.setTimeout(() => section.classList.remove("faqs--motion-ready"), 2500);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      section.classList.remove("faqs--motion-ready");
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="faqs"
      className={`section faqs ${bodyFont.variable} ${displayFont.variable}`}
      aria-labelledby="faq-title"
    >
      <div className="faqs__divider" aria-hidden="true">
        <Image src={paperDivider} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="faqs__art" aria-hidden="true">
        <Image className="faqs__reader" src={reader} alt="" loading="lazy" decoding="async" />
        <div className="faqs__chai-scene">
          <Image className="faqs__henna" src={henna} alt="" loading="lazy" decoding="async" />
          <Image className="faqs__chai" src={chai} alt="" loading="lazy" decoding="async" />
        </div>
        <Image className="faqs__lotus" src={lotus} alt="" loading="lazy" decoding="async" />
        <Image className="faqs__rose" src={rose} alt="" loading="lazy" decoding="async" />
        <Image className="faqs__reel" src={reel} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="container faqs__inner">
        <CollageHeading />
        <div className="faqs__list">
          {FAQS.map((faq, index) => (
            <FaqItem key={faq.q} {...faq} index={index} />
          ))}
        </div>
        <p className="faqs__signoff">बस आ जाओ। बाकी यहाँ मिलकर देखते हैं।</p>
      </div>
    </section>
  );
}
