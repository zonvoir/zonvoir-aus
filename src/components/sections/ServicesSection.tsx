"use client";

import { CommonIcon, CommonLink, CommonSectionHeader } from "@/components/ui";
import { SERVICES } from "@/data/site-data";

interface ServicesSectionProps {
  onPickService: (pickIndex: number) => void;
}

export function ServicesSection({ onPickService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-t-0 px-(--gutter) pb-[clamp(64px,6.4vw,96px)] pt-[clamp(0px,2.6vw,36px)] max-[620px]:mt-[-84px] max-[620px]:pt-0"
    >
      <CommonSectionHeader
        eyebrow="Our expertise"
        title={
          <>
            Web design &amp; development <em>services</em>
          </>
        }
        className="mb-0"
      />

      <div className="mt-[44px] grid grid-cols-4 gap-[18px] max-[1060px]:grid-cols-2 max-[620px]:grid-cols-1 max-[620px]:gap-[12px]">
        {SERVICES.map((service) => (
          <article
            key={service.title}
            className="zv-service-card relative flex flex-col rounded-(--radius) border border-(--line) p-[26px] transition-[border-color] duration-150 max-[620px]:p-[22px]"
          >
            <CommonIcon
              icon={service.icon}
              variant="square"
              className="mb-[22px] size-[50px] p-[12px] max-[620px]:mb-[16px]"
              iconClassName="size-full"
              strokeWidth={1.7}
            />
            <h3>
              <CommonLink
                href="#consult"
                data-pick={service.pickIndex}
                onClick={() => onPickService(service.pickIndex)}
                className="after:absolute after:inset-0 after:rounded-(--radius) after:content-['']"
              >
                {service.title}
              </CommonLink>
            </h3>
            <p className="text-[15px]">
              {service.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
