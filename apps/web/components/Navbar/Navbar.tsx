"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import navPlaque from "@/assets/hero/24-red-gold-navigation-plaque.webp";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "Home", href: "/", center: 404, size: 30.19, scale: 0.718 },
  { label: "About", href: "/about", center: 516.5, size: 28.33, scale: 0.809 },
  { label: "Events", href: "/events", center: 630, size: 30.17, scale: 0.737 },
  { label: "FAQs", href: "/faqs", center: 735.5, size: 21.93, scale: 1.054 },
  {
    label: "Sponsors",
    href: "/sponsors",
    center: 863.5,
    size: 22.39,
    scale: 1.01,
  },
];

function isLinkActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setHidden(false);
    let frame = 0;
    let lastY = window.scrollY;

    const check = () => {
      frame = 0;
      const y = window.scrollY;
      const footer = document.getElementById("contact");
      const footerVisible = footer
        ? footer.getBoundingClientRect().top < window.innerHeight * 0.92
        : false;

      if (footerVisible) {
        setHidden(true);
      } else if (y <= 32) {
        setHidden(false);
      } else if (y > lastY + 4) {
        setHidden(true);
      } else if (y < lastY - 4) {
        setHidden(false);
      }

      lastY = y;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return (
    <div className="navbar" data-hidden={hidden ? "true" : undefined}>
      <div className="navbar__plaque" aria-hidden="true">
        <Image
          src={navPlaque}
          width={1623}
          height={541}
          alt=""
          draggable={false}
          priority
          sizes="(max-width: 600px) 94vw, 62vw"
        />
      </div>

      <nav className="navbar__navigation" aria-label="Primary">
        <ul className="navbar__nav">
          {NAV_LINKS.map(({ label, href, center, size, scale }) => {
            const active = isLinkActive(pathname, href);
            return (
              <li
                key={label}
                style={
                  {
                    "--center": `${(center / 1308) * 100}%`,
                    "--label-size": size,
                    "--label-scale": scale,
                  } as CSSProperties
                }
              >
                <Link href={href} aria-current={active ? "page" : undefined}>
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
