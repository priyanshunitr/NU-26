"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import StickyReveal from "@/components/StickyReveal/StickyReveal";
import { LINKS } from "@/content/links";
import aboutBg from "@/assets/about/about-bg.png";
import lalkaarImg from "@/assets/events/lalkaar.png";
import spotlightImg from "@/assets/events/spotlight.png";
import breakbeatsImg from "@/assets/events/breakbeats.png";
import footlooseImg from "@/assets/events/footloose.png";
import munImg from "@/assets/events/mun.png";
import moreSoonImg from "@/assets/events/more-soon.png";
import "./Events.css";

interface EventItem {
  id: string;
  title: string;
  kicker: string;
  href: string;
  bg: string;
  fg: string;
  border: string;
  innerBorder: string;
  artwork: StaticImageData;
  titleSize?: number;
}

const EVENTS: EventItem[] = [
  {
    id: "lalkaar",
    title: "Lalkaar",
    kicker: "STREET PLAY",
    href: LINKS.events,
    bg: "#e16837",
    fg: "#331719",
    border: "rgba(51, 23, 25, 0.65)",
    innerBorder: "rgba(51, 23, 25, 0.42)",
    artwork: lalkaarImg,
  },
  {
    id: "spotlight",
    title: "Spotlight",
    kicker: "MONOACT",
    href: LINKS.events,
    bg: "#5d439b",
    fg: "#fff4d9",
    border: "rgba(255, 244, 217, 0.65)",
    innerBorder: "rgba(255, 244, 217, 0.42)",
    artwork: spotlightImg,
  },
  {
    id: "breakbeats",
    title: "Breakbeats",
    kicker: "STREET DANCE",
    href: LINKS.events,
    bg: "#c42d65",
    fg: "#fff4d9",
    border: "rgba(255, 244, 217, 0.65)",
    innerBorder: "rgba(255, 244, 217, 0.42)",
    artwork: breakbeatsImg,
    titleSize: 30,
  },
  {
    id: "footloose",
    title: "Footloose",
    kicker: "FLAGSHIP DANCE",
    href: LINKS.events,
    bg: "#00786b",
    fg: "#fff4d9",
    border: "rgba(255, 244, 217, 0.65)",
    innerBorder: "rgba(255, 244, 217, 0.42)",
    artwork: footlooseImg,
  },
  {
    id: "mun",
    title: "MUN",
    kicker: "MODEL UNITED NATIONS",
    href: LINKS.mun,
    bg: "#f9bb39",
    fg: "#391a16",
    border: "rgba(57, 26, 22, 0.65)",
    innerBorder: "rgba(57, 26, 22, 0.42)",
    artwork: munImg,
  },
  {
    id: "more-soon",
    title: "More soon",
    kicker: "LINEUP UPDATES",
    href: LINKS.instagram,
    bg: "#842d38",
    fg: "#fff4d9",
    border: "rgba(255, 244, 217, 0.65)",
    innerBorder: "rgba(255, 244, 217, 0.42)",
    artwork: moreSoonImg,
  },
];

// Bottom row starts offset to Footloose -> Breakbeats as in the Figma frame.
const ROW_TWO_EVENTS = [...EVENTS.slice(3), ...EVENTS.slice(0, 3)];

// Original truck-art event cards shown below the pinned twin marquee showcase.
const CLASSIC_EVENTS = [
  {
    hindi: "ललकार",
    title: "Lalkaar",
    tag: "Street play",
    blurb:
      "A nukkad natak competition where teams take short street plays to the crowd to put real-life issues and social messages front and centre.",
    href: LINKS.events,
    cta: "View details",
    bg: "var(--maroon)",
    fg: "var(--cream)",
    accent: "var(--marigold)",
  },
  {
    hindi: "मंच",
    title: "Spotlight",
    tag: "Monoact · by RITVIC",
    blurb:
      "One performer, one stage, one round. Drama, satire or soulful storytelling — bring your story, own the stage and let the act speak.",
    href: LINKS.events,
    cta: "View details",
    bg: "var(--indigo)",
    fg: "var(--cream)",
    accent: "var(--saffron)",
  },
  {
    hindi: "ताल",
    title: "Breakbeats",
    tag: "Street dance battle",
    blurb:
      "1 vs 1 Open Style and 3 vs 3 All Style. Hip-hop, popping, locking, waacking, breaking, krumping, lite-feet and afro — the streets are calling.",
    href: LINKS.events,
    cta: "View details",
    bg: "var(--rani)",
    fg: "var(--cream)",
    accent: "var(--marigold)",
  },
  {
    hindi: "नृत्य",
    title: "Footloose",
    tag: "Flagship dance · by Synergy",
    blurb:
      "NITR’s flagship dance event, where rhythm meets rebellion. Solos, duets and full crews — every style gets its space to shine.",
    href: LINKS.events,
    cta: "View details",
    bg: "var(--peacock)",
    fg: "var(--cream)",
    accent: "var(--marigold)",
  },
  {
    hindi: "संसद",
    title: "MUN",
    tag: "Model United Nations",
    blurb:
      "Debate, negotiate and draft resolutions with delegates from across the country. Registrations are open now.",
    href: LINKS.mun,
    cta: "Register",
    bg: "var(--marigold)",
    fg: "var(--ink)",
    accent: "var(--maroon)",
  },
  {
    hindi: "और भी",
    title: "More soon",
    tag: "Stay tuned",
    blurb:
      "More events are being announced. Follow us on Instagram or join the WhatsApp channel so you don’t miss a drop.",
    href: LINKS.instagram,
    cta: "Follow us",
    bg: "var(--ink-soft)",
    fg: "var(--marigold)",
    accent: "var(--rani)",
  },
];

// 3D tilt toward the pointer, like holding a poster up to the light.
function tiltCard(e: PointerEvent<HTMLLIElement>) {
  if (e.pointerType !== "mouse") return;
  const card = e.currentTarget;
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  card.style.setProperty("--ry", `${(x * 14).toFixed(2)}deg`);
  card.style.setProperty("--rx", `${(-y * 14).toFixed(2)}deg`);
}

function untiltCard(e: PointerEvent<HTMLLIElement>) {
  e.currentTarget.style.setProperty("--ry", "0deg");
  e.currentTarget.style.setProperty("--rx", "0deg");
}

function wrap(value: number, period: number): number {
  if (period <= 0) return 0;
  return ((value % period) + period) % period;
}

function PosterCard({
  event,
  tilt,
  hidden = false,
}: {
  event: EventItem;
  tilt: "left" | "right";
  hidden?: boolean;
}) {
  return (
    <li className={`events-marquee__item events-marquee__item--${tilt}`}>
      <a
        href={event.href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={hidden ? -1 : undefined}
        className="events-poster"
        style={
          {
            "--poster-bg": event.bg,
            "--poster-fg": event.fg,
            "--poster-border": event.border,
            "--poster-inner-border": event.innerBorder,
            "--poster-title-size": `${event.titleSize ?? 32}px`,
          } as CSSProperties
        }
      >
        <span className="events-poster__frame" aria-hidden="true" />
        <span className="events-poster__kicker">{event.kicker}</span>
        <span className="events-poster__art" aria-hidden="true">
          <Image
            src={event.artwork}
            alt=""
            width={162}
            height={104}
            className="h-full w-full object-contain"
            draggable={false}
          />
        </span>
        <span className="events-poster__strip">
          <span className="events-poster__title">{event.title}</span>
          <span className="events-poster__arrow" aria-hidden="true">
            ↗
          </span>
        </span>
      </a>
    </li>
  );
}

export default function Events({
  stickyClassic = false,
}: {
  stickyClassic?: boolean;
}) {
  const pinTrackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const topTrackRef = useRef<HTMLUListElement>(null);
  const bottomTrackRef = useRef<HTMLUListElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const hoveredRef = useRef(false);
  const wheelTargetRef = useRef(0);

  useEffect(() => {
    const pinTrack = pinTrackRef.current;
    const stage = stageRef.current;
    const topTrack = topTrackRef.current;
    const bottomTrack = bottomTrackRef.current;
    if (!pinTrack || !stage || !topTrack || !bottomTrack) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let lastTime = performance.now();
    let autoOffset = 0;
    let currentProgress = 0;
    let currentExtra = 0;

    const readPinProgress = () => {
      const rect = pinTrack.getBoundingClientRect();
      const scrollable = Math.max(
        1,
        pinTrack.offsetHeight - window.innerHeight
      );
      const traveled = Math.min(scrollable, Math.max(0, -rect.top));
      return traveled / scrollable;
    };

    currentProgress = readPinProgress();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!reducedMotion && !hoveredRef.current) {
        autoOffset += dt * 42;
      }

      const targetProgress = readPinProgress();
      const targetExtra = wheelTargetRef.current;

      if (reducedMotion) {
        currentProgress = targetProgress;
        currentExtra = targetExtra;
      } else {
        currentProgress += (targetProgress - currentProgress) * 0.16;
        currentExtra += (targetExtra - currentExtra) * 0.16;
      }

      const halfWidth = topTrack.scrollWidth / 2;
      if (halfWidth > 0) {
        // Scroll more than one full loop across all 6 posters while the section stays pinned.
        const scrollTravel = currentProgress * halfWidth * 1.15;
        const offset = wrap(
          autoOffset + scrollTravel + currentExtra,
          halfWidth
        );
        topTrack.style.transform = `translate3d(${(-offset).toFixed(2)}px, 0, 0)`;
        bottomTrack.style.transform = `translate3d(${(offset - halfWidth).toFixed(2)}px, 0, 0)`;

        if (progressBarRef.current) {
          const barProgress = Math.min(1, Math.max(0, currentProgress));
          const segment = 100 / EVENTS.length;
          const maxLeft = 100 - segment;
          progressBarRef.current.style.left = `${(barProgress * maxLeft).toFixed(2)}%`;
          progressBarRef.current.style.width = `${segment.toFixed(2)}%`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        wheelTargetRef.current += e.deltaX;
      }
    };

    rafId = requestAnimationFrame(tick);
    stage.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener("wheel", onWheel);
    };
  }, []);

  const classicSection = (
    <div className="section events__classic">
      <div className="events__classic-bg" aria-hidden="true">
        <Image src={aboutBg} alt="" fill sizes="100vw" />
        <div className="events__bg-tint" />
      </div>
      <div className="container events__classic-inner">
        <p className="events__intro" data-reveal="rise">
          Three days of high-energy events and captivating performances.
          Here&rsquo;s what&rsquo;s been announced so far &mdash; full rules and
          registration are on each event page.
        </p>

        <ul className="events__grid">
          {CLASSIC_EVENTS.map(
            ({ hindi, title, tag, blurb, href, cta, bg, fg, accent }, i) => (
              <li
                key={title}
                className="event-card"
                data-reveal="rise"
                style={
                  {
                    "--card-bg": bg,
                    "--card-fg": fg,
                    "--card-accent": accent,
                    "--d": i % 3,
                  } as CSSProperties
                }
                onPointerMove={tiltCard}
                onPointerLeave={untiltCard}
              >
                <span
                  className="event-card__hindi"
                  lang="hi"
                  aria-hidden="true"
                >
                  {hindi}
                </span>
                <h3 className="event-card__title">{title}</h3>
                <span className="event-card__tag">{tag}</span>
                <p className="event-card__blurb">{blurb}</p>
                <a
                  className="event-card__link"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {cta} <span aria-hidden="true">→</span>
                  <span className="sr-only">
                    {" "}
                    for {title} (opens in a new tab)
                  </span>
                </a>
              </li>
            )
          )}
        </ul>
      </div>
    </div>
  );

  const pinSection = (
    <div className="events__pin-track" ref={pinTrackRef}>
      <div className="events__pin-viewport">
        <div className="events__pin-bg" aria-hidden="true">
          <Image src={aboutBg} alt="" fill sizes="100vw" priority />
          <div className="events__bg-tint" />
        </div>
        <div className="events__hero">
          <div className="events__header">
            <SectionHeading
              id="events-title"
              kicker="कार्यक्रम"
              title="Events"
              align="center"
            />
          </div>

          <div
            className="events__stage"
            ref={stageRef}
            onPointerEnter={() => {
              hoveredRef.current = true;
            }}
            onPointerLeave={() => {
              hoveredRef.current = false;
            }}
          >
            <div className="events-marquee">
              <ul className="events-marquee__track" ref={topTrackRef}>
                {EVENTS.map((event) => (
                  <PosterCard
                    key={`r1-a-${event.id}`}
                    event={event}
                    tilt="left"
                  />
                ))}
                {EVENTS.map((event) => (
                  <PosterCard
                    key={`r1-b-${event.id}`}
                    event={event}
                    tilt="left"
                    hidden
                  />
                ))}
              </ul>
            </div>

            <div className="events__dividers" aria-hidden="true">
              <span />
              <span />
            </div>

            <div className="events-marquee">
              <ul className="events-marquee__track" ref={bottomTrackRef}>
                {ROW_TWO_EVENTS.map((event) => (
                  <PosterCard
                    key={`r2-a-${event.id}`}
                    event={event}
                    tilt="right"
                  />
                ))}
                {ROW_TWO_EVENTS.map((event) => (
                  <PosterCard
                    key={`r2-b-${event.id}`}
                    event={event}
                    tilt="right"
                    hidden
                  />
                ))}
              </ul>
            </div>
          </div>

          <div className="events__controls">
            <div className="events__progress" aria-hidden="true">
              <span
                ref={progressBarRef}
                className="events__progress-bar"
                style={{
                  left: "0%",
                  width: `${(100 / EVENTS.length).toFixed(2)}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (stickyClassic) {
    return (
      <>
        <section id="events" className="events" aria-labelledby="events-title">
          {pinSection}
        </section>
        <StickyReveal className="bg-[#fddaa5]">
          <div className="events events--classic-only">{classicSection}</div>
        </StickyReveal>
      </>
    );
  }

  return (
    <section id="events" className="events" aria-labelledby="events-title">
      {pinSection}
      {classicSection}
    </section>
  );
}
