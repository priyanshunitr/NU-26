"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useEffect, useRef } from "react";
import Image from "next/image";
import aboutFramedBg from "@/assets/about/about-framed-bg.png";
import mirchi from "@/assets/about/mirchi.png";
import aboutUsTitle from "@/assets/about/about-us-title.png";
import womanLeft from "@/assets/about/woman-left.png";
import nazarNimbuMirchi from "@/assets/about/nazar-nimbu-mirchi.png";
import golgappaPlate from "@/assets/about/golgappa-plate.png";
import chaiMehndiHand from "@/assets/about/chai-mehndi-hand.png";
import humareBareMe from "@/assets/about/humare-bare-me.png";
import accentDrops from "@/assets/about/accent-drops.png";
import "./About.css";

export default function About() {
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const px = Math.max(
      -1,
      Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1)
    );
    const py = Math.max(
      -1,
      Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1)
    );

    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      stage.dataset.hovering = "true";
      stage.style.setProperty("--px", px.toFixed(4));
      stage.style.setProperty("--py", py.toFixed(4));
    });
  };

  const onPointerLeave = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    const stage = stageRef.current;
    if (!stage) return;
    delete stage.dataset.hovering;
    stage.style.setProperty("--px", "0");
    stage.style.setProperty("--py", "0");
  };

  return (
    <section
      id="about"
      className="about"
      aria-labelledby="about-heading"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="about__stage" ref={stageRef}>
        <div className="about__bg" aria-hidden="true">
          <Image src={aboutFramedBg} alt="" fill sizes="100vw" priority />
        </div>

        <div
          className="about__prop about__mirchi"
          style={{ "--depth": 18 } as CSSProperties}
          aria-hidden="true"
        >
          <div className="about__mirchi-inner">
            <Image src={mirchi} alt="" fill sizes="16vw" />
          </div>
        </div>

        <div
          className="about__prop about__golgappa"
          style={{ "--depth": 14 } as CSSProperties}
          aria-hidden="true"
        >
          <div className="about__golgappa-inner">
            <Image src={golgappaPlate} alt="" fill sizes="34vw" />
          </div>
        </div>

        <div
          className="about__prop about__chai"
          style={{ "--depth": 22 } as CSSProperties}
          aria-hidden="true"
        >
          <div className="about__chai-inner">
            <Image src={chaiMehndiHand} alt="" fill sizes="39vw" />
          </div>
        </div>

        <div
          className="about__prop about__nazar"
          style={{ "--depth": 16 } as CSSProperties}
          aria-hidden="true"
        >
          <div className="about__nazar-inner">
            <Image src={nazarNimbuMirchi} alt="" fill sizes="24vw" />
          </div>
        </div>

        <div
          className="about__prop about__woman"
          style={{ "--depth": 10 } as CSSProperties}
          aria-hidden="true"
        >
          <div className="about__woman-inner">
            <Image src={womanLeft} alt="" fill sizes="29vw" priority />
          </div>
        </div>

        <div
          className="about__prop about__accent about__accent--top"
          style={{ "--depth": 8 } as CSSProperties}
          aria-hidden="true"
        >
          <div className="about__accent-inner about__accent-inner--top">
            <Image src={accentDrops} alt="" fill sizes="9vw" />
          </div>
        </div>

        <div
          className="about__prop about__accent about__accent--bottom"
          style={{ "--depth": 8 } as CSSProperties}
          aria-hidden="true"
        >
          <div className="about__accent-inner about__accent-inner--bottom">
            <Image src={accentDrops} alt="" fill sizes="9vw" />
          </div>
        </div>

        <div className="about__content">
          <h1 id="about-heading" className="sr-only">
            हमारे बारे में — About Us
          </h1>

          <div
            className="about__kicker about__parallax"
            style={{ "--depth": 12 } as CSSProperties}
            aria-hidden="true"
          >
            <Image src={humareBareMe} alt="" fill sizes="15vw" />
          </div>

          <div
            className="about__title-art about__parallax"
            style={{ "--depth": 16 } as CSSProperties}
            aria-hidden="true"
          >
            <Image src={aboutUsTitle} alt="" fill sizes="41vw" priority />
          </div>

          <div
            className="about__copy about__parallax"
            style={{ "--depth": 6 } as CSSProperties}
          >
            <p>
              <strong>NITRUTSAV 2026</strong> is a celebration of everything
              that makes us vibrantly, unapologetically desi. Embracing the
              spirit of <strong>Indian Maximalism</strong>, this year&rsquo;s
              edition brings traditions that meets trends, and the joy of being
              more. From electrifying performances to artistic expressions, NIT
              Rourkela comes alive with three days of creativity, culture, and
              chaos.
            </p>
            <p>Come for the fest. Stay for the feeling.</p>
          </div>

          <p
            className="about__tagline about__parallax"
            style={{ "--depth": 8 } as CSSProperties}
          >
            Culture served with a little extra masala.
          </p>

          <p
            className="about__hindi about__parallax"
            style={{ "--depth": 10 } as CSSProperties}
            lang="hi"
          >
            थोड़ा देसी,थोड़ा ड्रामा
          </p>
        </div>
      </div>
    </section>
  );
}
