"use client";

import { useRef } from "react";
import { useInView, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import FloatingModelScene from "@/components/kit/FloatingModelScene";
import ModelErrorBoundary from "@/components/kit/ModelErrorBoundary";
import Model128ec132 from "@/components/custom/Model128ec132";

const BRAND_MODEL = <Model128ec132 />;

export default function BrandModelBlock() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const inView = useInView(containerRef, { margin: "100px 0px 100px 0px" });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const progress = useMotionValue(0);
  const spin = useTransform(scrollYProgress, [0, 1], [-0.4, 0.4]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Shamim Palace Banquet 3D emblem"
      className="relative mx-auto h-[45svh] min-h-[260px] max-h-[420px] w-full max-w-3xl lg:w-3/4"
    >
      <ModelErrorBoundary>
        <FloatingModelScene
          model={BRAND_MODEL}
          progress={progress}
          spin={spin}
          started
          active={inView}
          reduce={reduce}
          scale={1.5}
        />
      </ModelErrorBoundary>
    </div>
  );
}
