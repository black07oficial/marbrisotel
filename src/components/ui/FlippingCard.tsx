"use client";

import { useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

interface FlippingCardProps {
  frontImage: string;
  backImage: string;
  frontAlt?: string;
  backAlt?: string;
}

export function FlippingCard({ frontImage, backImage, frontAlt = "Front", backAlt = "Back" }: FlippingCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const mapped = useTransform(scrollYProgress, [0.2, 0.65], [0, 1]);

  useMotionValueEvent(mapped, "change", (v) => {
    setProgress(Math.max(0, Math.min(1, v)));
  });

  // Fold geometry: diagonal peel from bottom-right to top-left
  // foldAmount goes from 0 (no fold) to 200 (fully folded)
  const foldAmount = progress * 200;

  // --- Front image clip-path ---
  // The front image gets clipped by a diagonal line sweeping from BR to TL
  let frontClip: string;
  let foldVertices: { ax: number; ay: number; bx: number; by: number; cx: number; cy: number } | null = null;

  if (foldAmount <= 1) {
    // No fold yet
    frontClip = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
  } else if (foldAmount <= 100) {
    // Fold line intersects right edge and bottom edge
    const ry = 100 - foldAmount; // where fold hits right edge (Y%)
    const bx = 100 - foldAmount; // where fold hits bottom edge (X%)
    frontClip = `polygon(0% 0%, 100% 0%, 100% ${ry}%, ${bx}% 100%, 0% 100%)`;

    // Fold triangle: reflected corner of the peeled part
    // Reflecting (100, 100) across line x + y = 200 - foldAmount:
    // x' = (200 - f) - 100 = 100 - f, y' = (200 - f) - 100 = 100 - f
    const refX = Math.max(0, 100 - foldAmount);
    const refY = Math.max(0, 100 - foldAmount);
    foldVertices = { ax: 100, ay: ry, bx: bx, by: 100, cx: refX, cy: refY };
  } else if (foldAmount < 199) {
    // Fold line intersects top edge and left edge
    const excess = foldAmount - 100;
    const tx = 100 - excess; // where fold hits top edge (X%)
    const ly = 100 - excess; // where fold hits left edge (Y%)
    frontClip = `polygon(0% 0%, ${tx}% 0%, 0% ${ly}%)`;

    // Reflected corner — may be clamped
    const refX = Math.max(0, 100 - foldAmount);
    const refY = Math.max(0, 100 - foldAmount);
    foldVertices = { ax: tx, ay: 0, bx: 0, by: ly, cx: refX, cy: refY };
  } else {
    frontClip = "polygon(0% 0%, 0% 0%, 0% 0%)";
  }

  // Fold triangle clip-path
  const foldClip = foldVertices
    ? `polygon(${foldVertices.ax}% ${foldVertices.ay}%, ${foldVertices.bx}% ${foldVertices.by}%, ${foldVertices.cx}% ${foldVertices.cy}%)`
    : "none";

  // Fold gradient angle (perpendicular to fold line for shadow)
  const foldAngle = 135; // diagonal shadow

  return (
    <div
      ref={containerRef}
      className="absolute top-0 bottom-[100px] right-[8%] md:right-[8%] w-[100px] md:w-[130px] pointer-events-none hidden md:block z-30"
    >
      <div className="sticky top-[calc(100vh-190px)]">
        <div className="w-full aspect-[4/3] relative">

          {/* Layer 1: Back image (always underneath, revealed as front peels) */}
          <div className="absolute inset-0 overflow-hidden shadow-xl">
            <img src={backImage} alt={backAlt} className="w-full h-full object-cover" />
          </div>

          {/* Layer 2: Front image with diagonal clip (peeling away) */}
          <div
            className="absolute inset-0 overflow-hidden shadow-md"
            style={{ clipPath: frontClip, transition: "clip-path 0.05s linear" }}
          >
            <img src={frontImage} alt={frontAlt} className="w-full h-full object-cover" />
          </div>

          {/* Layer 3: Fold triangle — simulates the curled back of the page */}
          {foldVertices && progress > 0.01 && progress < 0.99 && (
            <div
              className="absolute inset-0"
              style={{
                clipPath: foldClip,
                background: `linear-gradient(${foldAngle}deg, 
                  rgba(255,255,255,0.85) 0%, 
                  rgba(240,235,225,0.7) 30%,
                  rgba(200,190,175,0.5) 60%,
                  rgba(180,170,155,0.3) 100%)`,
                transition: "clip-path 0.05s linear",
              }}
            />
          )}

          {/* Layer 4: Shadow line along the fold crease */}
          {foldVertices && progress > 0.01 && progress < 0.99 && (
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="foldShadow" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(0,0,0,0.15)" />
                  <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                </linearGradient>
              </defs>
              <line
                x1={foldVertices.ax}
                y1={foldVertices.ay}
                x2={foldVertices.bx}
                y2={foldVertices.by}
                stroke="rgba(0,0,0,0.12)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
