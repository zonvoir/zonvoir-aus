"use client";

import { useEffect, useState } from "react";
import { CommonIcon } from "@/components/ui";
import { STATS } from "@/data/site-data";

function AnimatedStatValue({
  target,
  duration = 1400,
}: {
  target: number;
  duration?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frameId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (prefersReduced) {
        setCount(target);
        return;
      }

      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, duration]);

  return (
    <b
      className="tabular-nums text-[32px] leading-[1.15] tracking-[-0.03em] text-(--text) max-[620px]:text-[29px]"
      aria-label={`${target}+`}
    >
      {count}
      <em>+</em>
    </b>
  );
}

export function StatsBar() {
  return (
    <div className="zv-stats relative z-[2] mx-(--gutter) grid -translate-y-1/2 grid-cols-4 rounded-(--radius) border border-(--line) py-[26px] text-[15px] leading-[1.4] text-(--muted) max-[1060px]:grid-cols-2 max-[1060px]:p-0">
      {STATS.map((stat, index) => (
        <div
          key={stat.label}
          className={`grid grid-cols-[52px_1fr] items-center gap-x-[18px] pl-[32px] pr-[26px] max-[1060px]:px-[24px] max-[1060px]:py-[22px] max-[620px]:grid-cols-1 max-[620px]:content-start max-[620px]:gap-[4px] max-[620px]:px-[18px] max-[620px]:py-[20px] ${
            index > 0 ? "border-l border-(--line)" : ""
          } ${index === 2 ? "max-[1060px]:border-l-0" : ""} ${
            index >= 2 ? "max-[1060px]:border-t max-[1060px]:border-(--line)" : ""
          }`}
        >
          <CommonIcon
            icon={stat.icon}
            variant="circle"
            className="row-span-2 size-[52px] p-[13px] max-[620px]:row-auto max-[620px]:mb-[6px] max-[620px]:size-[44px] max-[620px]:p-[11px]"
            iconClassName="size-full"
            strokeWidth={1.7}
          />
          <AnimatedStatValue target={Number(stat.value)} />
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
