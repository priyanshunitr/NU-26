import "./SectionHeading.css";
import type { CSSProperties } from "react";

interface SectionHeadingProps {
  id?: string;
  kicker: string;
  title: string;
  tone?: "dark" | "light";
  align?: "center" | "left";
}

// Hindi kicker on a tilted sticker, big display title, ornamental rule.
export default function SectionHeading({
  id,
  kicker,
  title,
  tone = "dark",
  align = "center",
}: SectionHeadingProps) {
  return (
    <header
      className={`section-heading section-heading--${tone} section-heading--${align}`}
    >
      <span className="section-heading__kicker" lang="hi" data-reveal="slap">
        {kicker}
      </span>
      <h2
        id={id}
        className="section-heading__title"
        data-reveal="rise"
        style={{ "--d": 1 } as CSSProperties}
      >
        {title}
      </h2>
      <span
        className="section-heading__rule"
        aria-hidden="true"
        data-reveal="grow-x"
        style={{ "--d": 2 } as CSSProperties}
      />
    </header>
  );
}
