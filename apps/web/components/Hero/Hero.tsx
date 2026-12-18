"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import artwork from "@/assets/hero/artwork.json";
import registerPlaque from "@/assets/hero/register-ivory-plaque.png";
import hero00 from "@/assets/hero/00-burgundy-paisley-background.webp";
import hero01 from "@/assets/hero/01-white-black-mandala.webp";
import hero02 from "@/assets/hero/02-sunglasses-muse.webp";
import hero03 from "@/assets/hero/03-sari-dj-and-turntable.webp";
import hero04 from "@/assets/hero/04-teal-folk-matchbox.webp";
import hero05 from "@/assets/hero/05-ace-of-spades-portrait-card.webp";
import hero06 from "@/assets/hero/06-red-lotus-corner.webp";
import hero07 from "@/assets/hero/07-blue-auto-rickshaw.webp";
import hero08 from "@/assets/hero/08-rajasthani-painted-arch.webp";
import hero09 from "@/assets/hero/09-mehndi-hand-raised.webp";
import hero10 from "@/assets/hero/10-pink-cameo-portrait.webp";
import hero11 from "@/assets/hero/11-mint-decorated-truck.webp";
import hero12 from "@/assets/hero/12-we-desi-sticker.webp";
import hero13 from "@/assets/hero/13-namaste-swag-poster.webp";
import hero14 from "@/assets/hero/14-brass-gramophone.webp";
import hero15 from "@/assets/hero/15-sanskari-krantikaari-sticker.webp";
import hero16 from "@/assets/hero/16-turquoise-desi-label.webp";
import hero17 from "@/assets/hero/17-piano-key-fan.webp";
import hero18 from "@/assets/hero/18-mehndi-hand-black-nails.webp";
import hero19 from "@/assets/hero/19-brass-chai-kettle.webp";
import hero20 from "@/assets/hero/20-cutting-chai-glass.webp";
import hero21 from "@/assets/hero/21-mamu-kaka-chai-badge.webp";
import hero22 from "@/assets/hero/22-and-she-lived-card.webp";
import hero23 from "@/assets/hero/23-nitrutsav-complete-logo.webp";
import "./Hero.css";

interface Geometry {
  x: number;
  y: number;
  w: number;
  h: number;
  imageX: number;
  imageY: number;
  imageW: number;
  imageH: number;
}

interface ArtworkAsset {
  id: number;
  name: string;
  file: string;
  width: number;
  height: number;
  rotation: number;
  desktop: Geometry;
  mobile: Geometry;
}

const HERO_IMAGES: Record<string, StaticImageData> = {
  "00-burgundy-paisley-background.webp": hero00,
  "01-white-black-mandala.webp": hero01,
  "02-sunglasses-muse.webp": hero02,
  "03-sari-dj-and-turntable.webp": hero03,
  "04-teal-folk-matchbox.webp": hero04,
  "05-ace-of-spades-portrait-card.webp": hero05,
  "06-red-lotus-corner.webp": hero06,
  "07-blue-auto-rickshaw.webp": hero07,
  "08-rajasthani-painted-arch.webp": hero08,
  "09-mehndi-hand-raised.webp": hero09,
  "10-pink-cameo-portrait.webp": hero10,
  "11-mint-decorated-truck.webp": hero11,
  "12-we-desi-sticker.webp": hero12,
  "13-namaste-swag-poster.webp": hero13,
  "14-brass-gramophone.webp": hero14,
  "15-sanskari-krantikaari-sticker.webp": hero15,
  "16-turquoise-desi-label.webp": hero16,
  "17-piano-key-fan.webp": hero17,
  "18-mehndi-hand-black-nails.webp": hero18,
  "19-brass-chai-kettle.webp": hero19,
  "20-cutting-chai-glass.webp": hero20,
  "21-mamu-kaka-chai-badge.webp": hero21,
  "22-and-she-lived-card.webp": hero22,
  "23-nitrutsav-complete-logo.webp": hero23,
};

// Parallax depth (in 1308px design units) per artwork layer:
// keep the backdrop (0) anchored, and scale depth forward.
function parallaxDepth(id: number, index: number, total: number): number {
  if (id === 0) return 0;
  if (id === 23) return 10;
  const progress = index / Math.max(1, total - 1);
  return Math.round(8 + progress * 24);
}

// Anchor fraction along extra vertical height when viewport > 1308:651.
function verticalAnchor(id: number): number {
  if (id === 0 || id === 4 || id === 6) return 0;
  if (id === 23) return 0.45;
  return 1;
}

function placementStyle(
  asset: ArtworkAsset,
  index: number,
  total: number
): CSSProperties {
  const style: Record<string, string> = {
    "--rotation": `${asset.rotation}deg`,
    "--depth": `${parallaxDepth(asset.id, index, total)}`,
    "--anchor": `${verticalAnchor(asset.id)}`,
  };
  for (const [mode, geometry] of Object.entries({
    d: asset.desktop,
    m: asset.mobile,
  })) {
    for (const [key, value] of Object.entries(geometry)) {
      style[`--${mode}-${key}`] =
        key === "y" || key === "h" ? `${value}` : `${value}%`;
    }
  }
  return style as CSSProperties;
}

function CollageAsset({
  asset,
  index,
  total,
}: {
  asset: ArtworkAsset;
  index: number;
  total: number;
}) {
  const isLogo = asset.id === 23;
  const Element = isLogo ? "h1" : "div";
  const imageSrc = HERO_IMAGES[asset.file];

  if (!imageSrc) return null;

  return (
    <Element
      className={`hero__asset hero__asset--${asset.id}${isLogo ? "hero__title" : ""}`}
      style={placementStyle(asset, index, total)}
      aria-hidden={isLogo ? undefined : true}
      data-artwork={asset.name}
    >
      <Image
        src={imageSrc}
        width={asset.width}
        height={asset.height}
        alt=""
        draggable={false}
        priority={isLogo || asset.id === 0}
        sizes="100vw"
      />
      {isLogo && <span className="sr-only">Nitrutsav 2027 — NIT Rourkela</span>}
    </Element>
  );
}

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);
  const assets = (artwork as ArtworkAsset[]).filter((asset) => asset.id !== 24);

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
    <header
      className="hero"
      id="home"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="hero__stage" ref={stageRef}>
        {assets.map((asset, index) => (
          <CollageAsset
            key={asset.id}
            asset={asset}
            index={index}
            total={assets.length}
          />
        ))}

        <div className="hero__register">
          <span className="hero__register-art" aria-hidden="true">
            <Image src={registerPlaque} alt="" draggable={false} />
          </span>
          <span className="hero__register-label">Coming Soon</span>
        </div>
      </div>
    </header>
  );
}
