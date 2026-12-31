"use client";

import { useState } from "react";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import {
  CommonButton,
  CommonIcon,
  CommonImage,
  CommonLink,
  CommonSectionHeader,
} from "@/components/ui";
import { CASE_STUDIES } from "@/data/site-data";

interface WorkSectionProps {
  onPickService?: (pickIndex: number) => void;
}

export function WorkSection({ onPickService }: WorkSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStudy = CASE_STUDIES[activeIndex];

  return (
    <section
      id="work"
      className="px-(--gutter) py-[clamp(64px,6.4vw,96px)]"
    >
      <CommonSectionHeader
        eyebrow="Australian client work"
        title={
          <>
            Software in <em>everyday use</em>
          </>
        }
        className="mb-[28px]"
      />

      <div
        role="tablist"
        aria-label="Client industries"
        className="zv-no-scrollbar mb-[26px] flex flex-wrap items-center justify-center gap-[7px] max-[1060px]:mx-[calc(-1*var(--gutter))] max-[1060px]:flex-nowrap max-[1060px]:justify-start max-[1060px]:overflow-x-auto max-[1060px]:px-(--gutter) max-[1060px]:pb-[4px]"
      >
        {CASE_STUDIES.map((study, index) => {
          const isActive = index === activeIndex;
          return (
            <CommonButton
              key={study.id}
              variant="tab"
              role="tab"
              aria-selected={isActive}
              className="shrink-0"
              onClick={(e) => {
                setActiveIndex(index);
                e.currentTarget.scrollIntoView({
                  behavior: "smooth",
                  inline: "center",
                  block: "nearest",
                });
              }}
            >
              {study.tab}
            </CommonButton>
          );
        })}
      </div>

      <article
        role="tabpanel"
        className="zv-cases rounded-[24px] border border-(--line) p-[34px] max-[1060px]:bg-(--card) max-[1060px]:p-[28px] max-[620px]:rounded-[20px] max-[620px]:p-[20px]"
      >
        <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-center gap-[32px] max-[1060px]:grid-cols-1 max-[1060px]:gap-[24px]">
          <div>
            <span className="mb-[14px] inline-block rounded-full border border-(--edge) bg-(--tint) px-[12px] py-[4px] text-[11.5px] font-bold tracking-[0.02em] text-(--coral)">
              {activeStudy.badge}
            </span>

            <h3 className="mb-[14px] text-[clamp(22px,2.1vw,28px)] font-bold leading-[1.2] tracking-[-0.025em] text-(--text)">
              {activeStudy.title}
            </h3>

            <p className="mb-[18px] max-w-[44em] border-l-2 border-[#4a4f66] pl-[14px] text-[14.5px] leading-[1.55] text-[#dfe2ec]">
              {activeStudy.summary}
            </p>

            <div className="grid gap-[14px]">
              <div>
                <p className="mb-[4px] text-[13px] font-bold text-(--coral)">
                  Business challenge
                </p>
                <p className="max-w-[46em] text-[14px] leading-[1.6] text-(--muted)">
                  {activeStudy.challenge}
                </p>
              </div>

              <div>
                <p className="mb-[4px] text-[13px] font-bold text-(--coral)">
                  Our solution
                </p>
                <p className="max-w-[46em] text-[14px] leading-[1.6] text-(--muted)">
                  {activeStudy.solution}
                </p>
              </div>
            </div>

            <span className="mt-[18px] inline-block rounded-[8px] border border-(--edge) bg-(--tint) px-[13px] py-[6px] text-[12px] font-semibold text-(--coral)">
              {activeStudy.durationTag}
            </span>
          </div>

          <figure className="m-0 w-full max-w-[400px] justify-self-center max-[1060px]:max-w-[440px]">
            <CommonImage
              src={activeStudy.image}
              alt={activeStudy.imageAlt}
              width={activeStudy.imageWidth}
              height={activeStudy.imageHeight}
              className="block h-auto w-full"
            />
          </figure>
        </div>

        <div className="mt-[26px] border-t border-(--line) pt-[22px]">
          <p className="mb-[14px] text-[13.5px] font-bold text-(--text)">
            Key functionalities developed
          </p>
          <ul className="m-0 grid list-none grid-cols-3 gap-x-[24px] gap-y-[11px] p-0 max-[1060px]:grid-cols-2 max-[620px]:grid-cols-1">
            {activeStudy.highlights.map((point) => (
              <li
                key={point}
                className="flex items-center gap-[9px] text-[13.5px] font-medium text-[#e4e6ee]"
              >
                <CommonIcon
                  icon={LuCheck}
                  iconClassName="size-[15px] shrink-0 text-(--coral)"
                  strokeWidth={2.6}
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-[24px] flex flex-nowrap items-center justify-between gap-[20px] rounded-[14px] border border-(--line) bg-[#101115b8] px-[22px] py-[14px] max-[620px]:flex-col max-[620px]:items-start max-[620px]:gap-[14px] max-[620px]:px-[18px]">
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-bold text-(--text)">
              {activeStudy.ctaTitle}
            </p>
            <p className="mt-[2px] text-[13px] text-(--muted)">
              {activeStudy.ctaSubtitle}
            </p>
          </div>
          <CommonLink
            href="#consult"
            variant="plain"
            onClick={() => onPickService?.(activeStudy.pickIndex)}
            className="zv-btn-grad ml-auto inline-flex min-h-[38px] shrink-0 items-center justify-center gap-[8px] whitespace-nowrap rounded-[10px] px-[16px] py-[8px] text-[13px] font-bold leading-[1.2] text-white transition-[filter] duration-150 max-[620px]:ml-0 max-[620px]:w-full"
          >
            Discuss Your Project
            <CommonIcon
              icon={LuArrowRight}
              iconClassName="size-[14px]"
              strokeWidth={2.3}
            />
          </CommonLink>
        </div>
      </article>
    </section>
  );
}
