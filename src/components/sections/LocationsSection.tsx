"use client";

import { useEffect, useRef, useState } from "react";
import { CommonSectionHeader } from "@/components/ui";
import {
  AUSTRALIA_DOTS_PATH,
  AUSTRALIA_LAND_PATH,
} from "@/data/australia-map";
import { MAP_PINS, SERVICE_AREAS } from "@/data/site-data";

export function LocationsSection() {
  const regionsRef = useRef<HTMLDivElement>(null);
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const [wires, setWires] = useState<Array<{ id: string; d: string }>>([]);

  useEffect(() => {
    const regions = regionsRef.current;
    if (!regions) return;

    const drawWires = () => {
      const box = regions.getBoundingClientRect();
      const next: Array<{ id: string; d: string }> = [];

      SERVICE_AREAS.forEach((area) => {
        const card = regions.querySelector(`#${area.id}`);
        const dot = regions.querySelector(
          `.pin[data-city="${area.id}"] .dot`
        );
        if (!card || !dot) return;

        const c = card.getBoundingClientRect();
        const d = dot.getBoundingClientRect();
        const x = d.x + d.width / 2 - box.x;
        const y = d.y + d.height / 2 - box.y;
        const left = c.x - box.x < x;
        const from = left ? c.right - box.x : c.x - box.x;
        const top = c.y + c.height / 2 - box.y;
        const mid = (from + x) / 2;

        next.push({
          id: area.id,
          d: `M${from} ${top}C${mid} ${top} ${mid} ${y} ${x} ${y}`,
        });
      });

      setWires(next);
    };

    const observer = new ResizeObserver(drawWires);
    observer.observe(regions);
    drawWires();

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="locations"
      className="zv-locations px-(--gutter) py-[clamp(64px,6.4vw,96px)]"
    >
      <CommonSectionHeader
        eyebrow="Service areas"
        title={
          <>
            Working across <em>Australia</em>
          </>
        }
        subtitle="Our team in India works remotely with Australian businesses, with local support from our Brisbane branch."
      />

      <div ref={regionsRef} className="zv-regions relative grid">
        <svg
          className="zv-wires pointer-events-none absolute inset-0 z-[1] size-full overflow-visible max-[1060px]:hidden"
          aria-hidden="true"
        >
          {wires.map((wire) => (
            <path
              key={wire.id}
              d={wire.d}
              className={activeCity === wire.id ? "on" : undefined}
            />
          ))}
        </svg>

        <svg
          className="zv-map block h-auto w-full self-center overflow-visible max-[1060px]:col-span-full max-[1060px]:mx-auto max-[1060px]:mb-[18px] max-[1060px]:max-w-[560px]"
          viewBox="0 0 512 462"
          aria-hidden="true"
        >
          <path className="land" d={AUSTRALIA_LAND_PATH} />
          <path className="dots" d={AUSTRALIA_DOTS_PATH} />

          {MAP_PINS.map((pin) => {
            const isActive = activeCity === pin.city;
            return (
              <g
                key={pin.city}
                data-city={pin.city}
                className={`pin ${pin.wide ? "wide" : ""} ${
                  isActive ? "on" : ""
                }`.trim()}
                onMouseEnter={() => setActiveCity(pin.city)}
                onMouseLeave={() => setActiveCity(null)}
              >
                {pin.wide ? (
                  <>
                    <circle className="ripple" cx={pin.cx} cy={pin.cy} r={58} />
                    <circle className="ripple" cx={pin.cx} cy={pin.cy} r={34} />
                  </>
                ) : (
                  <circle className="halo" cx={pin.cx} cy={pin.cy} r={15} />
                )}
                <circle className="dot" cx={pin.cx} cy={pin.cy} r={7} />
                {pin.label && (
                  <text
                    x={pin.labelX}
                    y={pin.labelY}
                    textAnchor={pin.anchor}
                  >
                    {pin.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {SERVICE_AREAS.map((area) => {
          const isActive = activeCity === area.id;
          return (
            <article
              key={area.id}
              id={area.id}
              onMouseEnter={() => setActiveCity(area.id)}
              onMouseLeave={() => setActiveCity(null)}
              className={`relative z-[1] rounded-[18px] border px-[24px] py-[22px] transition-[border-color,background] duration-200 ${
                isActive
                  ? "border-(--coral) bg-(--card-2)"
                  : "border-(--line) bg-(--card)"
              }`}
            >
              <small className="mb-[8px] block text-[22px] font-bold leading-[1.3] tracking-[-0.025em] text-(--text)">
                {area.city}
              </small>
              <h3 className="mb-[8px] text-[15px] font-semibold text-[#ff8a66]">
                {area.headline}
              </h3>
              <p className="text-[14.5px] leading-[1.55]">
                {area.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
