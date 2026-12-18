import type { CSSProperties } from "react";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import aboutBg from "@/assets/about/about-bg.png";
import { LINKS, CONTACTS, ADDRESS } from "@/content/links";
import "./Faqs.css";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const FAQS = [
  {
    q: "What is Nitrutsav?",
    a: (
      <>
        The annual literary and cultural fest of NIT Rourkela, and
        Odisha&rsquo;s largest cultural fest. This year&rsquo;s theme is the
        Carnival of Colours.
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
        Lalkaar (street play), Spotlight (monoact), Breakbeats (street dance
        battle), Footloose (flagship dance) and the MUN, with more being
        announced. See the{" "}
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
        Yes &mdash; the Hue Riot and Carniquad T-shirts, in regular fit (₹379)
        and oversized (₹449). Grab yours on the{" "}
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
            {c.name} (
            <a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a>)
          </span>
        ))}
        . All contacts are listed at the bottom of this page.
      </>
    ),
  },
];

export default function Faqs() {
  return (
    <section id="faqs" className="section faqs">
      <div className="faqs__bg" aria-hidden="true">
        <Image src={aboutBg} alt="" fill sizes="100vw" priority />
        <div className="faqs__bg-tint" />
      </div>
      <div className="faqs__inner container">
        <SectionHeading kicker="सवाल जवाब" title="FAQs" />
        <div className="faqs__list">
          {FAQS.map(({ q, a }, i) => (
            <details
              key={q}
              className="faq"
              open={i === 0}
              data-reveal="rise"
              style={{ "--d": i } as CSSProperties}
            >
              <summary className="faq__q">
                <span className="faq__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{q}</span>
              </summary>
              <p className="faq__a">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
