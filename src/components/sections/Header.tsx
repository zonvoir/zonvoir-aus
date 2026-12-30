"use client";

import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { FaStar } from "react-icons/fa6";
import {
  LuArrowRight,
  LuBriefcase,
  LuChevronRight,
  LuCircleHelp,
  LuLayoutPanelLeft,
  LuMail,
  LuMapPin,
  LuMenu,
  LuShieldCheck,
  LuWorkflow,
  LuX,
} from "react-icons/lu";
import { CommonIcon, CommonImage, CommonLink } from "@/components/ui";
import { NAV_ITEMS, SITE_URLS } from "@/data/site-data";

const NAV_META: Record<string, { icon: IconType; hint: string }> = {
  "#services": { icon: LuLayoutPanelLeft, hint: "Web, apps, CRM & AI" },
  "#work": { icon: LuBriefcase, hint: "9 Australian industries" },
  "#why": { icon: LuShieldCheck, hint: "Long-term tech partner" },
  "#locations": { icon: LuMapPin, hint: "Sydney to Perth & remote" },
  "#process": { icon: LuWorkflow, hint: "From call to launch" },
  "#faq": { icon: LuCircleHelp, hint: "Pricing, timeline & code" },
};

export function Header({ anchorPrefix = "" }: { anchorPrefix?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeOnOutside = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (menuBtnRef.current?.contains(target)) return;
      if (navRef.current?.contains(target)) return;
      setMenuOpen(false);
    };
    const closeOnKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.innerWidth > 1060) setMenuOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnKey);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnKey);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, []);

  useEffect(() => {
    if (anchorPrefix) return;
    const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
    const sections = sectionIds.map((id) => document.getElementById(id));

    const track = () => {
      const line = window.innerHeight * 0.4;
      let now = -1;
      for (let i = 0; i < sections.length; i++) {
        const el = sections[i];
        if (el && el.getBoundingClientRect().top <= line) {
          now = i;
        }
      }
      const currentEl = now >= 0 ? sections[now] : null;
      const past =
        now >= 0 &&
        currentEl !== null &&
        currentEl.getBoundingClientRect().bottom < line &&
        now === sections.length - 1;

      setActiveId(now >= 0 && !past ? sectionIds[now] : null);
    };

    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    track();
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, [anchorPrefix]);

  return (
    <>
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-10 hidden bg-black/55 backdrop-blur-[3px] max-[1060px]:block"
        />
      )}

      <header className="zv-header sticky top-[12px] z-20 mx-auto mt-[12px] mb-[-74px] w-[min(1260px,calc(100%-40px))] rounded-full border border-transparent max-[1060px]:w-[calc(100%-28px)] max-[620px]:top-[8px] max-[620px]:mt-[8px] max-[620px]:mb-[-62px] max-[620px]:w-[calc(100%-20px)] max-[340px]:w-[calc(100%-12px)]">
        <div className="flex h-[60px] items-center justify-between gap-[24px] py-0 pl-[24px] pr-[8px] min-[1200px]:grid min-[1200px]:grid-cols-[1fr_auto_1fr] max-[1199px]:min-[1061px]:gap-[12px] max-[1199px]:min-[1061px]:pl-[22px] max-[1060px]:h-[58px] max-[1060px]:gap-[12px] max-[1060px]:pl-[20px] max-[1060px]:pr-[7px] max-[620px]:h-[52px] max-[620px]:gap-[8px] max-[620px]:pl-[14px] max-[620px]:pr-[6px] max-[380px]:gap-[6px] max-[380px]:pl-[12px] max-[380px]:pr-[6px]">
          <CommonLink href={SITE_URLS.home} className="w-fit shrink-0">
            <CommonImage
              src="/images/zonvoir-logo.png"
              alt="Zonvoir - We Turn Vision Into Live"
              width={2000}
              height={521}
              priority
              className="block h-auto w-[138px] max-[1199px]:min-[1061px]:w-[128px] max-[620px]:w-[86px] max-[420px]:w-[74px] max-[340px]:w-[64px]"
            />
          </CommonLink>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="flex gap-[2px] text-[16px] font-semibold max-[1199px]:min-[1061px]:text-[15px] max-[1060px]:hidden"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <CommonLink
                  key={item.href}
                  href={`${anchorPrefix}${item.href}`}
                  variant="nav"
                  aria-current={isActive ? "true" : undefined}
                >
                  {item.label}
                </CommonLink>
              );
            })}
          </nav>

          {/* Mobile & tablet navigation drawer */}
          {menuOpen && (
            <nav
              ref={navRef}
              id="nav"
              aria-label="Mobile navigation"
              className="zv-mobile-drawer absolute left-0 right-0 top-[calc(100%+10px)] z-30 hidden rounded-[24px] border border-(--edge) p-[14px] max-[1060px]:block"
            >
              <div className="mb-[10px] flex items-center justify-between px-[6px]">
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-(--coral)">
                  Explore Zonvoir
                </span>
                <span className="inline-flex items-center gap-[6px] rounded-full border border-[#7fe0b2]/30 bg-[#7fe0b2]/10 px-[9px] py-[2px] text-[11px] font-semibold text-[#7fe0b2]">
                  <span className="size-[6px] rounded-full bg-[#7fe0b2]" />
                  AU Time Zone
                </span>
              </div>

              <div className="grid gap-[6px]">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.href.slice(1);
                  const meta = NAV_META[item.href];
                  return (
                    <CommonLink
                      key={item.href}
                      href={`${anchorPrefix}${item.href}`}
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`group flex items-center gap-[12px] rounded-[14px] border px-[12px] py-[10px] transition-all duration-150 ${
                        isActive
                          ? "border-(--edge) bg-(--tint) text-white"
                          : "border-transparent bg-white/[0.03] text-[#e6e8f0] hover:border-(--edge) hover:bg-white/[0.06]"
                      }`}
                    >
                      {meta && (
                        <span
                          className={`grid size-[36px] shrink-0 place-items-center rounded-[10px] border transition-colors ${
                            isActive
                              ? "border-transparent bg-(--coral) text-white"
                              : "border-(--edge) bg-(--tint) text-(--coral) group-hover:bg-(--coral) group-hover:text-white"
                          }`}
                        >
                          <CommonIcon
                            icon={meta.icon}
                            iconClassName="size-[17px]"
                            strokeWidth={1.9}
                          />
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-semibold leading-[1.25]">
                          {item.label}
                        </span>
                        {meta && (
                          <span className="block text-[12px] font-normal text-(--muted)">
                            {meta.hint}
                          </span>
                        )}
                      </span>
                      <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-white/[0.05] text-(--coral) transition-transform duration-150 group-hover:translate-x-0.5">
                        <CommonIcon
                          icon={LuChevronRight}
                          iconClassName="size-[15px]"
                          strokeWidth={2.4}
                        />
                      </span>
                    </CommonLink>
                  );
                })}
              </div>

              <div className="mt-[12px] border-t border-(--line) pt-[12px]">
                <CommonLink
                  href={`${anchorPrefix}#consult`}
                  onClick={() => setMenuOpen(false)}
                  className="zv-btn-grad flex min-h-[44px] w-full items-center justify-center gap-[8px] rounded-[13px] px-[16px] text-[14px] font-bold text-white"
                >
                  Book a free consultation
                  <CommonIcon
                    icon={LuArrowRight}
                    iconClassName="size-[16px]"
                    strokeWidth={2.3}
                  />
                </CommonLink>

                <div className="mt-[10px] flex items-center justify-between gap-[8px] px-[4px] text-[12.5px]">
                  <CommonLink
                    href={SITE_URLS.email}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-[6px] font-semibold text-[#dfe1e9] hover:text-(--coral)"
                  >
                    <CommonIcon
                      icon={LuMail}
                      iconClassName="size-[14px] text-(--coral)"
                      strokeWidth={2}
                    />
                    {SITE_URLS.emailLabel}
                  </CommonLink>
                  <span className="inline-flex items-center gap-[4px] font-semibold text-(--muted)">
                    <CommonIcon
                      icon={FaStar}
                      iconClassName="size-[12px] text-[#ff8a50]"
                    />
                    <b className="text-(--text)">5.0</b> Clutch
                  </span>
                </div>
              </div>
            </nav>
          )}

          <CommonLink
            href={`${anchorPrefix}#consult`}
            variant="pill-btn"
            className="group min-w-0 shrink overflow-hidden"
          >
            <span className="truncate">Book a free consultation</span>
            <i className="grid size-[34px] shrink-0 place-items-center rounded-full bg-white text-[#dc412c] transition-transform duration-250 group-hover:-rotate-45 max-[620px]:hidden">
              <CommonIcon icon={LuArrowRight} iconClassName="size-[18px]" strokeWidth={2.2} />
            </i>
          </CommonLink>

          <button
            ref={menuBtnRef}
            type="button"
            className={`zv-menu relative hidden size-[44px] shrink-0 place-items-center rounded-full border text-white transition-colors duration-150 max-[1060px]:grid max-[620px]:size-[38px] ${
              menuOpen
                ? "border-(--coral) bg-(--coral)"
                : "border-[#ffffff3d] bg-[#14161dcc]"
            }`}
            aria-label="Toggle navigation"
            aria-controls="nav"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <CommonIcon
              icon={menuOpen ? LuX : LuMenu}
              iconClassName="size-[20px] max-[620px]:size-[18px]"
              strokeWidth={2}
            />
          </button>
        </div>
      </header>
    </>
  );
}
