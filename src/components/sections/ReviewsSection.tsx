import { FaQuoteLeft } from "react-icons/fa6";
import { CommonIcon, CommonLink, CommonSectionHeader, CommonStars } from "@/components/ui";
import { LEAD_REVIEW, REVIEWS, SITE_URLS } from "@/data/site-data";

export function ReviewsSection() {
  return (
    <section className="zv-reviews px-(--gutter) py-[clamp(64px,6.4vw,96px)]">
      <CommonSectionHeader
        eyebrow="Client feedback"
        title={
          <>
            What clients <em>say</em>
          </>
        }
        className="mb-[36px]"
      />

      {/* Horizontal rating summary bar */}
      <div className="flex flex-wrap items-center justify-between gap-[20px] border-y border-(--line) py-[22px] max-[620px]:flex-col max-[620px]:items-start">
        <div className="flex items-center gap-[18px]">
          <b className="text-[48px] font-bold leading-none tracking-[-0.04em] text-(--text) max-[620px]:text-[40px]">
            5.0
          </b>
          <div className="grid gap-[4px]">
            <CommonStars sizeClass="size-[18px]" />
            <p className="text-[14.5px] font-semibold text-(--muted)">
              14 reviews on Clutch
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-[10px] max-[620px]:w-full">
          <CommonLink
            href={SITE_URLS.clutch}
            variant="btn"
            className="min-h-[42px] px-[20px] py-[9px] text-[14px] max-[620px]:flex-1"
          >
            Read Clutch reviews
          </CommonLink>
          <CommonLink
            href={SITE_URLS.trustpilot}
            variant="worklink"
            className="min-h-[42px] justify-center border-[#4a4e60] px-[20px] py-[9px] text-[14px] hover:border-(--coral) max-[620px]:flex-1"
          >
            Visit Trustpilot
          </CommonLink>
        </div>
      </div>

      {/* Featured lead testimonial */}
      <figure className="relative m-0 my-[40px] border-l-2 border-(--coral) pl-[32px] max-[620px]:my-[32px] max-[620px]:pl-[20px]">
        <CommonIcon
          icon={FaQuoteLeft}
          iconClassName="mb-[14px] size-[28px] text-(--coral) opacity-90"
        />
        <blockquote className="m-0 max-w-[22em] text-[clamp(24px,2.5vw,34px)] font-bold leading-[1.25] tracking-[-0.025em] text-(--text) [text-wrap:pretty]">
          {LEAD_REVIEW.quote}
        </blockquote>
        <figcaption className="mt-[18px] flex flex-wrap items-center gap-x-[10px] gap-y-[2px] text-[14.5px] text-(--muted)">
          <strong className="font-bold text-(--text)">
            {LEAD_REVIEW.author}
          </strong>
          <span aria-hidden="true">·</span>
          <span>{LEAD_REVIEW.meta}</span>
        </figcaption>
      </figure>

      {/* Clean 3-column editorial review list */}
      <div className="grid grid-cols-3 border-t border-(--line) max-[1060px]:grid-cols-1">
        {REVIEWS.map((review, index) => (
          <figure
            key={review.author}
            className={`m-0 flex flex-col py-[28px] max-[1060px]:py-[22px] ${
              index > 0
                ? "border-l border-(--line) pl-[28px] max-[1060px]:border-l-0 max-[1060px]:border-t max-[1060px]:pl-0"
                : ""
            } ${index < REVIEWS.length - 1 ? "pr-[28px] max-[1060px]:pr-0" : ""}`}
          >
            <CommonStars sizeClass="size-[16px]" />
            <blockquote className="mb-[20px] mt-[14px] text-[15px] font-medium leading-[1.6] text-(--text) [text-wrap:pretty]">
              {review.quote}
            </blockquote>
            <figcaption className="mt-auto grid gap-[2px] text-left text-[13.5px] text-(--muted)">
              <strong className="text-[14.5px] font-bold text-(--text)">
                {review.author}
              </strong>
              {review.meta}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
