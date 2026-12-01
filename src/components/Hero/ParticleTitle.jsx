import React, { useEffect, useState } from "react";
import ParticleText from "../ParticleText";

const COARSE_POINTER_QUERY = "(hover: none) and (pointer: coarse)";

// Touch devices have a fraction of the GPU budget and no idle frames to spare,
// so the same field is sampled coarser, drawn without the glow pass, and stops
// animating once it settles. Desktop keeps the full treatment.
const prefersLowPowerField = () =>
  typeof window.matchMedia === "function" &&
  window.matchMedia(COARSE_POINTER_QUERY).matches;

// Keep the semantic heading and a readable fallback outside the vendor component.
export default function ParticleTitle() {
  const [mode, setMode] = useState({ active: false, lowPower: false });

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let mounted = true;
    let fontReady = !document.fonts?.load;
    let supported = false;
    if (
      typeof window.CanvasRenderingContext2D === "function" &&
      typeof ResizeObserver === "function" &&
      typeof IntersectionObserver === "function"
    ) {
      try {
        supported = !!document.createElement("canvas").getContext("2d");
      } catch {
        supported = false;
      }
    }
    const update = () => {
      if (!mounted) return;
      setMode({
        active: supported && fontReady && !motion.matches,
        lowPower: prefersLowPowerField(),
      });
    };
    update();
    if (supported && document.fonts?.load) {
      document.fonts.load('400 232px "Anton"', "WEN MENG").catch(() => {}).then(() => {
        fontReady = true;
        update();
      });
    }
    motion.addEventListener?.("change", update);
    return () => {
      mounted = false;
      motion.removeEventListener?.("change", update);
    };
  }, []);

  const { active, lowPower } = mode;

  return (
    <h1
      className="hero-display-title"
      data-particle-active={active}
      tabIndex={-1}
      aria-label="WEN MENG"
    >
      {active ? (
        <ParticleText
          text="WEN MENG"
          fullScreen
          scrollScatter
          color="#ffffff"
          highlightColor="#9edbb3"
          introColor="#9edbb3"
          fontFamily='"Anton", sans-serif'
          fontWeight={400}
          fontSize="clamp(96px, 20cqw, 232px)"
          maxParticles={lowPower ? 4200 : 10000}
          density={lowPower ? 6 : 4}
          particleSize={2.2}
          scatter={340}
          burstStrength={1.8}
          pointerRepel={42}
          repelRadius={120}
          idleDrift={lowPower ? 0 : 0.8}
          glow={!lowPower}
          maxDpr={lowPower ? 1.5 : 2}
        />
      ) : (
        <>
          <span>WEN</span> <span>MENG</span>
        </>
      )}
    </h1>
  );
}
