import { LuArrowRight, LuMapPin, LuUsers } from "react-icons/lu";
import { CommonBadge, CommonIcon, CommonImage, CommonLink, CommonStars } from "@/components/ui";

export function ClosingSection() {
  return (
    <section className="overflow-hidden px-(--gutter) pb-[clamp(64px,6.4vw,96px)] pt-[clamp(96px,8.4vw,124px)] max-[1060px]:pt-[72px]">
      <div className="zv-closing relative isolate grid min-h-[384px] grid-cols-[1.12fr_1fr] items-center rounded-[32px] px-[56px] py-[48px] max-[1060px]:grid-cols-1 max-[1060px]:px-[40px] max-[1060px]:pb-0 max-[1060px]:pt-[48px] max-[620px]:rounded-[26px] max-[620px]:px-[24px] max-[620px]:pb-0 max-[620px]:pt-[36px]">
        <div>
          <h2 className="mb-[14px] text-[clamp(32px,3.5vw,48px)] leading-[1.05] tracking-[-0.04em]">
            What would you like <em>to build?</em>
          </h2>
          <p className="mb-[26px] text-[17px] text-[#dfe2ec] max-[620px]:text-[16.5px]">
            Tell us what you need. We’ll reply within one business day.
          </p>

          <CommonLink
            href="#consult"
            variant="btn"
            className="mb-[10px] mr-[8px] whitespace-nowrap px-[21px] align-top max-[620px]:mr-0 max-[620px]:w-full"
          >
            Book a free consultation
            <CommonIcon icon={LuArrowRight} iconClassName="size-[18px]" strokeWidth={2.2} />
          </CommonLink>
          <CommonLink
            href="#work"
            variant="closing-worklink"
            className="mb-[10px] mr-[8px] align-top max-[620px]:mr-0 max-[620px]:w-full max-[620px]:justify-center"
          >
            See our Australian projects
          </CommonLink>

          <div className="mt-[10px] flex flex-wrap items-center gap-x-[12px] gap-y-[8px] text-[15px] text-[#dfe2ec]">
            <CommonStars />
            <span>
              <b className="text-(--text)">5.0</b> from 14 reviews on Clutch
            </span>
          </div>
        </div>

        <div
          className="zv-show absolute bottom-[26px] right-[14px] w-[45%] max-[1060px]:relative max-[1060px]:bottom-auto max-[1060px]:right-auto max-[1060px]:mx-auto max-[1060px]:mt-[60px] max-[1060px]:w-[min(100%,460px)] max-[1060px]:pb-[52px] max-[620px]:mx-[-6%] max-[620px]:mt-[58px] max-[620px]:w-[112%] max-[620px]:pb-[40px]"
          aria-hidden="true"
        >
          <CommonImage
            src="/images/dashboard-mockup.webp"
            alt=""
            width={1536}
            height={1024}
            className="zv-drift-img block h-auto w-full"
          />
          <CommonBadge
            variant="floating"
            icon={LuMapPin}
            className="zv-drift-tag absolute left-[-3%] top-[-3%] max-[620px]:left-[6%] max-[620px]:top-[-9%]"
          >
            Australian time zone support
          </CommonBadge>
          <CommonBadge
            variant="floating"
            icon={LuUsers}
            className="zv-drift-tag-slow absolute bottom-[-2%] left-[26%] max-[1060px]:bottom-[18px] max-[620px]:bottom-[16px]"
          >
            Dedicated developers
          </CommonBadge>
        </div>
      </div>
    </section>
  );
}
