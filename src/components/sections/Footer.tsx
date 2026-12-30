import { FaStar } from "react-icons/fa6";
import { LuChevronRight, LuGlobe, LuMail } from "react-icons/lu";
import { CommonIcon, CommonImage, CommonLink, CommonStars } from "@/components/ui";
import {
  FOOTER_QUICK_LINKS,
  SITE_URLS,
  SOCIAL_LINKS,
} from "@/data/site-data";

export function Footer({ anchorPrefix = "" }: { anchorPrefix?: string }) {
  return (
    <footer className="zv-footer relative isolate overflow-hidden border-t border-(--rule) px-(--gutter)">
      <div className="grid grid-cols-[1.4fr_0.95fr_1.3fr] gap-x-[48px] gap-y-[40px] pb-[92px] pt-[58px] max-[1060px]:grid-cols-[1fr_1.2fr] max-[1060px]:gap-[40px] max-[620px]:grid-cols-1 max-[620px]:gap-[34px] max-[620px]:pb-[128px] max-[620px]:pt-[46px]">
        <div className="max-[1060px]:col-span-full">
          <CommonLink href={SITE_URLS.home} className="mb-[22px] inline-block">
            <CommonImage
              src="/images/zonvoir-logo.png"
              alt="Zonvoir - We Turn Vision Into Live"
              width={2000}
              height={521}
              className="block h-auto w-[190px]"
            />
          </CommonLink>
          <p className="mb-[8px] max-w-none text-[16px] font-semibold text-(--text)">
            Serving Australian businesses from India.
          </p>
          <p className="max-w-[23em] text-[13.5px]">
            Bug-fixing support for existing features, subject to agreed scope
            and duration.
          </p>
        </div>

        <nav
          aria-label="Quick links"
          className="grid content-start justify-items-start"
        >
          <h3 className="mb-[12px] mt-[4px] text-[12px] font-bold uppercase tracking-[0.07em] text-[#9296ab]">
            Quick links
          </h3>
          {FOOTER_QUICK_LINKS.map((link) => {
            const href = link.href.startsWith("#")
              ? `${anchorPrefix}${link.href}`
              : link.href;
            return (
              <CommonLink key={link.label} href={href} variant="footer">
                <CommonIcon
                  icon={LuChevronRight}
                  iconClassName="size-[14px] shrink-0 text-(--coral)"
                  strokeWidth={2.6}
                />
                {link.label}
              </CommonLink>
            );
          })}
        </nav>

        <div>
          <h3 className="mb-[12px] mt-[4px] text-[12px] font-bold uppercase tracking-[0.07em] text-[#9296ab]">
            Connect with us
          </h3>
          <p className="max-w-[23em] text-[13.5px]">
            Follow our updates or explore our global software &amp; AI services.
          </p>
          <CommonLink
            href={SITE_URLS.email}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-[16px] mt-[12px] inline-flex items-center gap-[9px] text-[14.5px] font-semibold transition-colors duration-150 hover:text-[#ff8a66]"
          >
            <CommonIcon
              icon={LuMail}
              iconClassName="size-[17px] text-(--coral)"
              strokeWidth={1.7}
            />
            {SITE_URLS.emailLabel}
          </CommonLink>

          <div className="flex flex-wrap gap-[8px]">
            {SOCIAL_LINKS.map((social) => (
              <CommonLink
                key={social.label}
                href={social.href}
                variant="social"
                aria-label={social.label}
              >
                <CommonIcon icon={social.icon} iconClassName="size-[16px]" />
              </CommonLink>
            ))}
            <CommonLink
              href={SITE_URLS.home}
              variant="social"
              className="px-[14px]"
            >
              <CommonIcon
                icon={LuGlobe}
                iconClassName="size-[17px]"
                strokeWidth={2.1}
              />
              zonvoir.com
            </CommonLink>
          </div>
        </div>
      </div>

      <div
        className="zv-horizon relative mx-[calc(-1*var(--gutter))] h-[2px]"
        aria-hidden="true"
      />

      <div className="zv-legal relative flex flex-wrap items-center gap-[10px] pb-[16px] pt-[14px] text-[12.5px]">
        <p className="mr-auto max-[620px]:w-full">
          © 2026 Zonvoir Technologies Pvt Ltd. All rights reserved.
        </p>
        <CommonLink href={SITE_URLS.clutch} variant="legal-pill">
          <b>Clutch</b> 5.0 <CommonStars sizeClass="size-[12px]" className="gap-[2px] text-[#ff8a50]" />
        </CommonLink>
        <CommonLink href={SITE_URLS.trustpilot} variant="legal-pill">
          <CommonIcon
            icon={FaStar}
            variant="trustpilot"
            className="size-[16px] p-[2px]"
            iconClassName="size-[10px]"
          />
          <b>Trustpilot</b>
        </CommonLink>
      </div>
    </footer>
  );
}
