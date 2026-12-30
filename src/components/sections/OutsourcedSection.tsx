"use client";

import { LuArrowRight } from "react-icons/lu";
import { PlanArtwork } from "@/components/illustrations/PlanArtwork";
import { CommonIcon, CommonLink, CommonSectionHeader } from "@/components/ui";
import { OUTSOURCED_PLANS } from "@/data/site-data";

interface OutsourcedSectionProps {
  onPickService: (pickIndex: number) => void;
}

export function OutsourcedSection({
  onPickService,
}: OutsourcedSectionProps) {
  return (
    <section>
      <div className="px-(--gutter) py-[clamp(64px,6.4vw,96px)]">
        <div className="mb-[44px] grid grid-cols-2 items-end gap-x-[72px] gap-y-[16px] max-[1060px]:mb-[32px] max-[1060px]:grid-cols-1">
          <CommonSectionHeader
            eyebrow="Ways to work together"
            title="Outsourced website development"
            align="left"
          />
          <p className="text-[17px]">
            Our developers in India work with Australian teams on everything
            from small upgrades to custom web based application development.
            Choose how much of the project you want us to manage.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-[20px] max-[1060px]:grid-cols-1">
          {OUTSOURCED_PLANS.map((plan) => (
            <article
              key={plan.title}
              className="relative flex flex-col overflow-hidden rounded-[20px] border border-(--line) bg-(--card) max-[1060px]:min-h-[250px] max-[1060px]:justify-center max-[1060px]:pl-[44%] max-[620px]:min-h-0 max-[620px]:pl-0"
            >
              <PlanArtwork type={plan.artwork} />
              <h3 className="mx-[28px] mb-[10px] mt-[26px] text-[22px] tracking-[-0.02em] max-[620px]:mx-[22px]">
                {plan.title}
              </h3>
              <p className="mx-[28px] mb-[26px] max-[620px]:mx-[22px]">
                {plan.description}
              </p>
              <CommonLink
                href="#consult"
                data-pick={plan.pickIndex}
                onClick={() => onPickService(plan.pickIndex)}
                className="group mx-[28px] mb-[28px] mt-auto flex min-h-[50px] items-center justify-between rounded-[12px] border-[1.5px] border-(--coral) px-[20px] text-[15px] font-bold transition-[background,color] duration-150 hover:bg-(--coral) hover:text-white max-[1060px]:mt-0 max-[1060px]:gap-[22px] max-[1060px]:self-start max-[620px]:mx-[22px] max-[620px]:mb-[24px] max-[620px]:self-stretch"
              >
                {plan.cta}
                <CommonIcon
                  icon={LuArrowRight}
                  iconClassName="size-[20px] text-(--coral) transition-colors duration-150 group-hover:text-white"
                  strokeWidth={1.7}
                />
              </CommonLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
