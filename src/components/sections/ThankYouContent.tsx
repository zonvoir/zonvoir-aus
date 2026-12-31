"use client";

import { useEffect, useState } from "react";
import {
  LuArrowRight,
  LuCheck,
  LuClock,
  LuHouse,
  LuLayoutGrid,
  LuMail,
  LuSend,
} from "react-icons/lu";
import { CommonIcon, CommonLink } from "@/components/ui";
import { SITE_URLS } from "@/data/site-data";

interface ThankYouData {
  name: string;
  service: string;
}

function formatFirstName(raw: string): string {
  const first = raw.trim().split(/\s+/)[0] || "";
  if (!first) return "";
  return first.charAt(0).toUpperCase() + first.slice(1);
}

export function ThankYouContent() {
  const [data, setData] = useState<ThankYouData>({ name: "", service: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

    try {
      const stored = sessionStorage.getItem("zv_thankyou_data");
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<ThankYouData>;
        const frameId = requestAnimationFrame(() => {
          setData({
            name: typeof parsed.name === "string" ? parsed.name : "",
            service: typeof parsed.service === "string" ? parsed.service : "",
          });
        });
        return () => cancelAnimationFrame(frameId);
      }
    } catch {
      // Gracefully fall back to generic thank-you copy
    }
  }, []);

  const firstName = formatFirstName(data.name);
  const service = data.service.trim();

  return (
    <div className="relative mx-auto w-full max-w-[740px]">
      <div
        role="status"
        aria-live="polite"
        className="zv-thankyou-card relative rounded-[28px] border border-(--edge) px-[42px] pb-[38px] pt-[74px] text-center backdrop-blur-md max-[1060px]:px-[32px] max-[1060px]:pb-[34px] max-[1060px]:pt-[70px] max-[620px]:rounded-[22px] max-[620px]:px-[20px] max-[620px]:pb-[26px] max-[620px]:pt-[62px] max-[380px]:px-[16px]"
      >
        {/* Subtle coral dot matrix in top-right corner */}
        <div
          aria-hidden="true"
          className="zv-ty-dots pointer-events-none absolute right-[20px] top-[20px] size-[140px] opacity-70 max-[620px]:right-[12px] max-[620px]:top-[12px] max-[620px]:size-[90px]"
        />

        {/* Overlapping 3D-style coral seal badge */}
        <div className="zv-ty-badge-glow pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
          <div className="relative grid size-[116px] place-items-center max-[620px]:size-[92px]">
            {/* Tilted orbit ring */}
            <span
              aria-hidden="true"
              className="zv-ty-ring absolute h-[38px] w-[142px] -rotate-[14deg] rounded-[50%] border-2 border-[#ff9a73]/80 shadow-[0_0_24px_rgba(245,98,63,0.55)] max-[620px]:h-[28px] max-[620px]:w-[114px]"
            />

            {/* Decorative coral spark lines */}
            <span
              aria-hidden="true"
              className="absolute left-[2px] top-[14px] h-[3px] w-[16px] rotate-[38deg] rounded-full bg-[#ff9a73] max-[620px]:left-[1px] max-[620px]:top-[10px] max-[620px]:w-[12px]"
            />
            <span
              aria-hidden="true"
              className="absolute left-[-4px] top-[34px] h-[2.5px] w-[11px] rotate-[16deg] rounded-full bg-(--coral) max-[620px]:left-[-5px] max-[620px]:top-[26px] max-[620px]:w-[9px]"
            />
            <span
              aria-hidden="true"
              className="absolute right-[2px] top-[14px] h-[3px] w-[16px] -rotate-[38deg] rounded-full bg-[#ff9a73] max-[620px]:right-[1px] max-[620px]:top-[10px] max-[620px]:w-[12px]"
            />
            <span
              aria-hidden="true"
              className="absolute right-[-4px] top-[34px] h-[2.5px] w-[11px] -rotate-[16deg] rounded-full bg-(--coral) max-[620px]:right-[-5px] max-[620px]:top-[26px] max-[620px]:w-[9px]"
            />

            {/* Scalloped coral gradient seal */}
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="relative size-[96px] max-[620px]:size-[78px]"
            >
              <defs>
                <linearGradient id="zvSealGrad" x1="15%" y1="10%" x2="85%" y2="90%">
                  <stop offset="0%" stopColor="#ff9a62" />
                  <stop offset="50%" stopColor="#f5623f" />
                  <stop offset="100%" stopColor="#cf3622" />
                </linearGradient>
                <linearGradient id="zvSealInner" x1="20%" y1="0%" x2="80%" y2="100%">
                  <stop offset="0%" stopColor="#f76d40" />
                  <stop offset="100%" stopColor="#b92d1b" />
                </linearGradient>
              </defs>
              <path
                fill="url(#zvSealGrad)"
                d="M50 3c4.7 0 8.5 5.4 13 6.9 4.7 1.5 10.6-1.4 14.5 1.5 3.9 2.8 3.6 9.4 6.5 13.3 2.9 3.9 9.5 3.7 11 8.3 1.5 4.5-2.5 9.9-2.5 14.7s4 10.2 2.5 14.7c-1.5 4.6-8.1 4.4-11 8.3-2.9 3.9-2.6 10.5-6.5 13.3-3.9 2.9-9.8 0-14.5 1.5-4.5 1.5-8.3 6.9-13 6.9s-8.5-5.4-13-6.9c-4.7-1.5-10.6 1.4-14.5-1.5-3.9-2.8-3.6-9.4-6.5-13.3-2.9-3.9-9.5-3.7-11-8.3-1.5-4.5 2.5-9.9 2.5-14.7s-4-10.2-2.5-14.7c1.5-4.6 8.1-4.4 11-8.3 2.9-3.9 2.6-10.5 6.5-13.3 3.9-2.9 9.8 0 14.5-1.5C41.5 8.4 45.3 3 50 3z"
              />
              <circle
                cx="50"
                cy="48"
                r="31"
                fill="url(#zvSealInner)"
                stroke="#ffb494"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
            </svg>
            <CommonIcon
              icon={LuCheck}
              iconClassName="absolute size-[42px] text-white max-[620px]:size-[34px]"
              strokeWidth={3.4}
            />
          </div>
        </div>

        {/* Enquiry Received pill */}
        <span className="mb-[18px] inline-flex items-center gap-[8px] rounded-full border border-(--edge) bg-[#101115]/80 px-[18px] py-[7px] text-[14px] font-bold text-white shadow-[inset_0_1px_0_#ffffff14] max-[620px]:px-[15px] max-[620px]:py-[6px] max-[620px]:text-[13px]">
          <CommonIcon
            icon={LuSend}
            iconClassName="size-[15px] text-(--coral)"
            strokeWidth={2.2}
          />
          Enquiry Received
        </span>

        {/* Bold italic Thank You heading with curved underline */}
        <h1 className="mb-[16px] text-[clamp(28px,4.5vw,50px)] font-bold italic leading-[1.12] tracking-[-0.03em] text-white max-[620px]:mb-[14px]">
          Thank You{firstName ? ", " : "!"}
          {firstName && (
            <span className="relative inline-block">
              <em className="italic">{firstName}!</em>
              <svg
                viewBox="0 0 180 14"
                aria-hidden="true"
                preserveAspectRatio="none"
                className="absolute -bottom-[6px] left-0 h-[10px] w-full"
              >
                <path
                  d="M4 10Q90 -2 176 9"
                  fill="none"
                  stroke="url(#zvUnderline)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="zvUnderline" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f04f38" />
                    <stop offset="100%" stopColor="#ff8a50" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          )}
        </h1>

        <p className="mx-auto max-w-[34em] text-[16px] leading-[1.6] text-[#dfe2ec] max-[620px]:text-[14.5px]">
          We’ve received your request
          {service ? " for " : ". "}
          {service && (
            <strong className="font-bold text-[#ff8a50]">{service}.</strong>
          )}
          <br className="max-[700px]:hidden" /> Our team will review your
          project details and get back to you shortly.
        </p>

        {/* Two side-by-side glossy info cards */}
        <div className="mt-[28px] grid grid-cols-2 gap-[16px] text-left max-[680px]:grid-cols-1 max-[620px]:mt-[22px] max-[620px]:gap-[12px]">
          <div className="flex items-center gap-[14px] rounded-[18px] border border-(--line) bg-[#101115]/75 px-[18px] py-[16px] shadow-[inset_0_1px_0_#ffffff0f] max-[380px]:gap-[12px] max-[380px]:rounded-[15px] max-[380px]:px-[14px] max-[380px]:py-[13px]">
            <span className="grid size-[46px] shrink-0 place-items-center rounded-[13px] border border-(--edge) bg-(--tint) text-(--coral) max-[380px]:size-[40px] max-[380px]:rounded-[11px]">
              <CommonIcon
                icon={LuClock}
                iconClassName="size-[22px] max-[380px]:size-[19px]"
                strokeWidth={2}
              />
            </span>
            <div className="min-w-0">
              <p className="text-[14.5px] font-bold leading-[1.3] text-white max-[380px]:text-[13.5px]">
                Reply Time
              </p>
              <p className="mt-[2px] text-[13.5px] text-(--muted) max-[380px]:text-[12.5px]">
                Within one business day
              </p>
            </div>
          </div>

          <div className="flex items-center gap-[14px] rounded-[18px] border border-(--line) bg-[#101115]/75 px-[18px] py-[16px] shadow-[inset_0_1px_0_#ffffff0f] max-[380px]:gap-[12px] max-[380px]:rounded-[15px] max-[380px]:px-[14px] max-[380px]:py-[13px]">
            <span className="grid size-[46px] shrink-0 place-items-center rounded-[13px] border border-(--edge) bg-(--tint) text-(--coral) max-[380px]:size-[40px] max-[380px]:rounded-[11px]">
              <CommonIcon
                icon={LuMail}
                iconClassName="size-[22px] max-[380px]:size-[19px]"
                strokeWidth={2}
              />
            </span>
            <div className="min-w-0">
              <p className="text-[14.5px] font-bold leading-[1.3] text-white max-[380px]:text-[13.5px]">
                Direct Email
              </p>
              <CommonLink
                href={SITE_URLS.email}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-[2px] block truncate text-[13.5px] font-semibold text-[#ff8a50] underline-offset-[4px] hover:underline max-[380px]:text-[12.5px]"
              >
                {SITE_URLS.emailLabel}
              </CommonLink>
            </div>
          </div>
        </div>

        {/* Two side-by-side pill action buttons */}
        <div className="mt-[28px] grid grid-cols-2 gap-[16px] max-[740px]:grid-cols-1 max-[620px]:mt-[22px] max-[620px]:gap-[12px]">
          <CommonLink
            href="/"
            className="zv-btn-grad group inline-flex min-h-[54px] items-center justify-center gap-[10px] whitespace-nowrap rounded-full px-[20px] text-[15px] font-bold text-white transition-[filter] duration-150 max-[620px]:min-h-[50px] max-[620px]:text-[14.5px] max-[380px]:min-h-[48px] max-[380px]:gap-[8px] max-[380px]:px-[16px] max-[380px]:text-[13.5px]"
          >
            <CommonIcon
              icon={LuHouse}
              iconClassName="size-[18px] shrink-0 max-[380px]:size-[16px]"
              strokeWidth={2.2}
            />
            Back to Home
            <CommonIcon
              icon={LuArrowRight}
              iconClassName="size-[18px] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 max-[380px]:size-[16px]"
              strokeWidth={2.3}
            />
          </CommonLink>

          <CommonLink
            href="/#work"
            className="group inline-flex min-h-[54px] items-center justify-center gap-[10px] whitespace-nowrap rounded-full border-[1.5px] border-(--edge) bg-[#101115]/75 px-[20px] text-[15px] font-bold text-white transition-[background,border-color] duration-150 hover:border-(--coral) hover:bg-(--tint) max-[620px]:min-h-[50px] max-[620px]:text-[14.5px] max-[380px]:min-h-[48px] max-[380px]:gap-[8px] max-[380px]:px-[16px] max-[380px]:text-[13.5px]"
          >
            <CommonIcon
              icon={LuLayoutGrid}
              iconClassName="size-[18px] shrink-0 text-(--coral) max-[380px]:size-[16px]"
              strokeWidth={2}
            />
            See Our Australian Projects
            <CommonIcon
              icon={LuArrowRight}
              iconClassName="size-[18px] shrink-0 text-(--coral) transition-transform duration-150 group-hover:translate-x-0.5 max-[380px]:size-[16px]"
              strokeWidth={2.3}
            />
          </CommonLink>
        </div>
      </div>
    </div>
  );
}
