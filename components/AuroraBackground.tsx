"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function AuroraBackground() {
  const blob1 = useRef<HTMLDivElement>(null);
  const blob2 = useRef<HTMLDivElement>(null);
  const blob3 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(blob1.current, {
        x: 60,
        y: 40,
        duration: 14,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(blob2.current, {
        x: -50,
        y: 60,
        duration: 17,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(blob3.current, {
        x: 40,
        y: -50,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div
        ref={blob1}
        className="absolute w-[520px] h-[520px] rounded-full opacity-45 blur-[90px] -top-[10%] -left-[8%]"
        style={{
          background:
            "radial-gradient(circle, #9b8cff, transparent 70%)",
        }}
      />
      <div
        ref={blob2}
        className="absolute w-[480px] h-[480px] rounded-full opacity-30 blur-[90px] top-[30%] -right-[10%]"
        style={{
          background: "radial-gradient(circle, #d4af6a, transparent 70%)",
        }}
      />
      <div
        ref={blob3}
        className="absolute w-[420px] h-[420px] rounded-full opacity-35 blur-[90px] bottom-[-8%] left-[20%]"
        style={{
          background: "radial-gradient(circle, #5a4fcf, transparent 70%)",
        }}
      />
    </div>
  );
}
