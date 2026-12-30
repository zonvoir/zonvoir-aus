import { LuArrowLeft, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { CommonBadge, CommonIcon, CommonLink } from "@/components/ui";
import { SITE_URLS } from "@/data/site-data";
import { Footer } from "./Footer";
import { Header } from "./Header";

export interface LegalSection {
  id: string;
  title: string;
  subtitle?: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  contact?: boolean;
}

interface LegalPageLayoutProps {
  badge: string;
  title: string;
  highlight: string;
  intro: string;
  meta: string;
  sections: readonly LegalSection[];
}

export function LegalPageLayout({
  badge,
  title,
  highlight,
  intro,
  meta,
  sections,
}: LegalPageLayoutProps) {
  return (
    <>
      <Header anchorPrefix="/" />
      <main>
        <div className="zv-hero relative isolate overflow-hidden border-b border-(--rule) pb-[54px] pt-[calc(86px+clamp(36px,4vw,58px))]">
          <div className="px-(--gutter)">
            <CommonLink
              href="/"
              className="group mb-[22px] inline-flex items-center gap-[8px] text-[14px] font-semibold text-(--coral) underline-offset-[4px] hover:underline"
            >
              <CommonIcon
                icon={LuArrowLeft}
                iconClassName="size-[16px] transition-transform duration-150 group-hover:-translate-x-0.5"
                strokeWidth={2.2}
              />
              Back to home
            </CommonLink>

            <div className="max-w-[780px]">
              <CommonBadge className="mb-[18px]">{badge}</CommonBadge>
              <h1 className="mb-[16px] text-[clamp(34px,3.8vw,50px)]">
                {title} <em>{highlight}</em>
              </h1>
              <p className="max-w-[44em] text-[16.5px] leading-[1.6] text-[#c2c5d0]">
                {intro}
              </p>
              <p className="mt-[14px] text-[13.5px] font-medium text-(--muted)">
                {meta}
              </p>
            </div>
          </div>
        </div>

        <section className="px-(--gutter) py-[clamp(48px,5vw,76px)]">
          <div className="grid grid-cols-[260px_minmax(0,1fr)] items-start gap-[36px] max-[1060px]:grid-cols-1 max-[1060px]:gap-[24px]">
            <aside className="sticky top-[96px] rounded-[20px] border border-(--line) bg-(--card) p-[22px] max-[1060px]:static">
              <p className="mb-[12px] text-[12px] font-bold uppercase tracking-[0.08em] text-(--coral)">
                On this page
              </p>
              <nav aria-label="Page sections" className="grid gap-[4px]">
                {sections.map((section, index) => (
                  <CommonLink
                    key={section.id}
                    href={`#${section.id}`}
                    className="rounded-[10px] px-[10px] py-[7px] text-[13.5px] font-medium leading-[1.4] text-(--muted) transition-colors hover:bg-(--card-2) hover:text-(--text)"
                  >
                    <span className="mr-[6px] text-(--coral)">
                      {index + 1}.
                    </span>
                    {section.title}
                  </CommonLink>
                ))}
              </nav>
            </aside>

            <div className="grid gap-[20px]">
              {sections.map((section, index) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-[96px] rounded-[20px] border border-(--line) bg-(--card) p-[30px] max-[620px]:p-[22px]"
                >
                  <div className="mb-[14px] flex items-start gap-[12px]">
                    <span className="grid size-[30px] shrink-0 place-items-center rounded-[9px] border border-(--edge) bg-(--tint) text-[13px] font-bold text-(--coral)">
                      {index + 1}
                    </span>
                    <div>
                      <h2 className="text-[22px] leading-[1.25] tracking-[-0.02em] max-[620px]:text-[19px]">
                        {section.title}
                      </h2>
                      {section.subtitle && (
                        <p className="mt-[6px] text-[14.5px] font-medium text-[#d3d6df]">
                          {section.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {section.paragraphs && (
                    <div className="grid gap-[12px]">
                      {section.paragraphs.map((text, idx) => (
                        <p
                          key={idx}
                          className="text-[15px] leading-[1.7] text-[#c2c5d0]"
                        >
                          {text}
                        </p>
                      ))}
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="mt-[14px] grid list-disc gap-[8px] pl-[20px] text-[15px] leading-[1.65] text-[#c2c5d0]">
                      {section.bullets.map((item, idx) => (
                        <li key={idx} className="marker:text-(--coral)">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.contact && (
                    <div className="mt-[16px] grid gap-[10px] rounded-[14px] border border-(--line) bg-(--bg)/70 p-[18px] text-[14.5px]">
                      <div className="flex items-center gap-[10px]">
                        <CommonIcon
                          icon={LuMail}
                          iconClassName="size-[16px] shrink-0 text-(--coral)"
                          strokeWidth={2}
                        />
                        <span>
                          Email:{" "}
                          <CommonLink
                            href="mailto:info@zonvoir.com"
                            variant="coral"
                          >
                            info@zonvoir.com
                          </CommonLink>
                        </span>
                      </div>
                      <div className="flex items-center gap-[10px]">
                        <CommonIcon
                          icon={LuPhone}
                          iconClassName="size-[16px] shrink-0 text-(--coral)"
                          strokeWidth={2}
                        />
                        <span>
                          Mobile:{" "}
                          <CommonLink href="tel:+918303856931" variant="coral">
                            +91 83038 56931
                          </CommonLink>
                        </span>
                      </div>
                      <div className="flex items-start gap-[10px]">
                        <CommonIcon
                          icon={LuMapPin}
                          iconClassName="mt-[3px] size-[16px] shrink-0 text-(--coral)"
                          strokeWidth={2}
                        />
                        <span className="text-(--muted)">
                          Branch Office: 2 King St, Fortitude Valley QLD
                          Australia 4006 · Head Office: B-2, Vibhuti Khand,
                          Gomti Nagar, Lucknow, UP, India 226010
                        </span>
                      </div>
                    </div>
                  )}
                </article>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-[16px] rounded-[20px] border border-(--edge) bg-(--tint) px-[26px] py-[20px]">
                <div>
                  <p className="text-[15px] font-bold text-(--text)">
                    Have questions about our policies?
                  </p>
                  <p className="mt-[2px] text-[13.5px] text-[#d3d6df]">
                    Reach out directly and our team will respond promptly.
                  </p>
                </div>
                <CommonLink
                  href={SITE_URLS.email}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="btn"
                  className="min-h-[42px] px-[20px] py-[9px] text-[14px]"
                >
                  <CommonIcon
                    icon={LuMail}
                    iconClassName="size-[16px]"
                    strokeWidth={2}
                  />
                  {SITE_URLS.emailLabel}
                </CommonLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer anchorPrefix="/" />
    </>
  );
}
