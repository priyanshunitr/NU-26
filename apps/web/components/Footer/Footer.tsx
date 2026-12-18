"use client";

import type { RefObject } from "react";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { LINKS } from "@/content/links";
import mandala from "@/assets/footer/mandala.webp";
import arch from "@/assets/footer/arch.webp";
import collage from "@/assets/footer/collage.webp";
import cornerFloral from "@/assets/footer/corner-floral.webp";
import cornerTeal from "@/assets/footer/corner-teal.webp";
import hand from "@/assets/footer/hand.webp";
import lotusDivider from "@/assets/footer/lotus-divider.webp";
import logoGold from "@/assets/footer/logo-gold.svg";
import instagram from "@/assets/footer/instagram.svg";
import whatsapp from "@/assets/footer/whatsapp.svg";
import "./Footer.css";

// Built from the 2026 footer frame (2766 × 2233) in the NU 2k25 Figma file.
// Every layer is positioned in frame units via --u and moves on scroll (see useParallax).

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const SOCIALS = [
  { label: "Instagram", href: LINKS.instagram, icon: instagram },
  { label: "WhatsApp", href: LINKS.whatsapp, icon: whatsapp },
];

const BOTTOM_LINKS = [
  ...LINKS.legal,
  { label: "Contact", href: LINKS.team },
];

// Sets --p and --p-slow (0 → 1, eased) as the footer scrolls into view, and
// --mx/--my (-1 → 1) from the pointer, for the layered parallax in Footer.css.
function useParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      el.style.setProperty("--p-slow", "1");
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Fraction of the footer's height that has scrolled into view (1 = bottom
      // edge at the bottom of the viewport).
      // --p: quick ease-out as the footer enters (corners, logo, arch, text, collage).
      // --p-slow: the hands and mandala take the whole scroll-in to settle.
      const quick = Math.min(
        1,
        Math.max(0, (vh - rect.top) / Math.min(rect.height, vh * 0.9))
      );
      el.style.setProperty("--p", (1 - Math.pow(1 - quick, 3)).toFixed(4));
      const visible = (vh - rect.top) / rect.height;
      const slow = Math.min(1, Math.max(0, (visible - 0.1) / 0.9));
      el.style.setProperty(
        "--p-slow",
        (slow * slow * (3 - 2 * slow)).toFixed(4)
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty(
        "--mx",
        (((e.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3)
      );
      el.style.setProperty(
        "--my",
        (((e.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3)
      );
    };
    const onLeave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    el.addEventListener("pointermove", onPointer);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      el.removeEventListener("pointermove", onPointer);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [ref]);
}

function SocialLinks({ className }: { className: string }) {
  return (
    <ul className={className} aria-label="Social media">
      {SOCIALS.map(({ label, href, icon }) => (
        <li key={label}>
          <a href={href} {...ext}>
            <Image src={icon} alt="" width={59} height={59} />
            <span>{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function BottomBar({ className }: { className: string }) {
  return (
    <div className={`${className} `}>
      <nav className="footer__legal" aria-label="Footer">
        {BOTTOM_LINKS.map(({ label, href }) => (
          <a key={label} href={href} {...ext}>
            {label}
          </a>
        ))}
      </nav>
      <p className="footer__credit">
        Crafted with <span aria-label="love">💗</span> by{" "}
        <a href={LINKS.dsc} {...ext}>
          DSC NIT Rourkela
        </a>
      </p>
    </div>
  );
}

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  useParallax(ref);

  return (
    <footer id="contact" className="footer" ref={ref}>
      <div className="footer__stage">
        <Image className="footer__layer footer__mandala" src={mandala} alt="" />
        <Image
          className="footer__layer footer__corner footer__corner--floral"
          src={cornerFloral}
          alt=""
        />
        <Image
          className="footer__layer footer__corner footer__corner--teal"
          src={cornerTeal}
          alt=""
        />
        <Image
          className="footer__layer footer__hand footer__hand--left"
          src={hand}
          alt=""
        />
        <Image
          className="footer__layer footer__hand footer__hand--right"
          src={hand}
          alt=""
        />
        <Image
          className="footer__layer footer__logo"
          src={logoGold}
          alt="Nitrutsav 2027 — NIT Rourkela"
        />
        <Image className="footer__layer footer__arch" src={arch} alt="" />

        <p className="footer__tagline">
          A celebration of culture, creativity and campus spirit.
        </p>
        <SocialLinks className="footer__socials-bar" />
        <Image
          className="footer__layer footer__lotus"
          src={lotusDivider}
          alt=""
        />
        <BottomBar className="footer__bottom" />

        <Image
          className="footer__layer footer__collage footer__collage--center"
          src={collage}
          alt=""
        />
        <Image
          className="footer__layer footer__collage footer__collage--left"
          src={collage}
          alt=""
        />
        <Image
          className="footer__layer footer__collage footer__collage--right"
          src={collage}
          alt=""
        />
      </div>

      {/* Below 768px the links leave the artwork and stack here. */}
      <div className="footer__stack">
        <p className="footer__tagline footer__tagline--stack">
          A celebration of culture, creativity and campus spirit.
        </p>
        <SocialLinks className="footer__socials-bar footer__socials-bar--stack" />
        <BottomBar className="footer__bottom footer__bottom--stack" />
      </div>
    </footer>
  );
}
