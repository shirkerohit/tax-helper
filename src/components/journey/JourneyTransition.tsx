"use client";

import { useRef, useEffect, type ReactNode } from "react";

interface JourneyTransitionProps {
  children: ReactNode;
  direction: "forward" | "back";
  stepKey: string;
}

export default function JourneyTransition({
  children,
  direction,
  stepKey,
}: JourneyTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove("animate-journey-slide-forward", "animate-journey-slide-back");
    void el.offsetWidth;
    el.classList.add(
      direction === "forward" ? "animate-journey-slide-forward" : "animate-journey-slide-back"
    );
  }, [stepKey, direction]);

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
@keyframes journeySlideForward {
  from { opacity: 0; transform: translateX(40px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes journeySlideBack {
  from { opacity: 0; transform: translateX(-40px); }
  to   { opacity: 1; transform: translateX(0); }
}
.animate-journey-slide-forward {
  animation: journeySlideForward 0.35s ease-out both;
}
.animate-journey-slide-back {
  animation: journeySlideBack 0.35s ease-out both;
}
`,
        }}
      />
      <div ref={ref} key={stepKey} aria-live="polite" className="w-full">
        {children}
      </div>
    </>
  );
}
