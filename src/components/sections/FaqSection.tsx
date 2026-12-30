"use client";

import { useState } from "react";
import { LuArrowRight, LuMail, LuMinus, LuPlus } from "react-icons/lu";
import { CommonIcon, CommonLink, CommonSectionHeader } from "@/components/ui";
import { FAQ_COLUMNS, SITE_URLS } from "@/data/site-data";

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<[number | null, number | null]>([
    0, 0,
  ]);

  return (
    <section id="faq" className="px-(--gutter) py-[clamp(64px,6.4vw,96px)]">
      <CommonSectionHeader
        eyebrow="FAQs"
        title={
          <>
            Before you <em>get started</em>
          </>
        }
      />

      <div className="grid grid-cols-2 items-start gap-x-[20px] gap-y-[16px] max-[1060px]:grid-cols-1">
        {FAQ_COLUMNS.map((column, colIndex) => {
          const colIdx = colIndex as 0 | 1;
          return (
            <div key={colIdx} className="grid gap-[14px]">
              {column.map((item, itemIdx) => {
                const isOpen = openIndices[colIdx] === itemIdx;
                return (
                  <details
                    key={item.question}
                    className="zv-faq"
                    open={isOpen}
                  >
                    <summary
                      onClick={(e) => {
                        e.preventDefault();
                        setOpenIndices((prev) => {
                          const next: [number | null, number | null] = [...prev];
                          next[colIdx] = prev[colIdx] === itemIdx ? null : itemIdx;
                          return next;
                        });
                      }}
                    >
                      <span>{item.question}</span>
                      <span
                        className={`grid size-[30px] shrink-0 place-items-center rounded-full ${
                          isOpen
                            ? "bg-white text-[#e0452f]"
                            : "bg-(--bg) text-(--coral)"
                        }`}
                      >
                        <CommonIcon
                          icon={isOpen ? LuMinus : LuPlus}
                          iconClassName="size-[15px]"
                          strokeWidth={2.4}
                        />
                      </span>
                    </summary>
                    <p>{item.answer}</p>
                  </details>
                );
              })}

              {colIdx === 1 && (
                <CommonLink
                  href={SITE_URLS.email}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[58px] items-center gap-[12px] rounded-[20px] border-[1.5px] border-(--coral) bg-(--bg) pl-[24px] pr-[14px] text-[16.5px] font-bold tracking-[-0.01em] transition-[background] duration-150 hover:bg-(--card-2) max-[620px]:min-h-[54px] max-[620px]:pl-[18px] max-[620px]:pr-[12px] max-[620px]:text-[15.5px]"
                >
                  <CommonIcon
                    icon={LuMail}
                    iconClassName="size-[16px] shrink-0 text-(--coral)"
                    strokeWidth={1.7}
                  />
                  <span>{SITE_URLS.emailLabel}</span>
                  <i className="zv-btn-grad ml-auto grid size-[30px] shrink-0 place-items-center rounded-full text-white">
                    <CommonIcon
                      icon={LuArrowRight}
                      iconClassName="size-[15px]"
                      strokeWidth={2.3}
                    />
                  </i>
                </CommonLink>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
