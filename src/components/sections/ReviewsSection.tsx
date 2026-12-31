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
      />

      <div className="grid grid-cols-[330px_repeat(3,minmax(0,1fr))] gap-[18px] max-[1060px]:grid-cols-[repeat(3,minmax(0,1fr))] max-[620px]:grid-cols-1 max-[620px]:gap-[14px]">
        <div className="zv-score relative row-span-2 flex flex-col overflow-hidden rounded-[24px] px-[32px] pb-[32px] pt-[34px] max-[1060px]:col-span-full max-[1060px]:row-auto max-[1060px]:grid max-[1060px]:grid-cols-[auto_1fr_auto] max-[1060px]:items-center max-[1060px]:gap-x-[30px] max-[620px]:grid-cols-[auto_1fr] max-[620px]:gap-x-[20px] max-[620px]:px-[24px] max-[620px]:py-[28px]">
          <b className="relative z-[1] ml-[-5px] text-[98px] font-bold leading-[0.95] tracking-[-0.065em] max-[1060px]:row-span-2 max-[1060px]:text-[82px] max-[620px]:text-[68px]">
            5.0
          </b>
          <CommonStars
            sizeClass="size-[23px] max-[620px]:size-[18px]"
            className="relative z-[1] mb-[12px] mt-[20px] text-white max-[1060px]:mb-[6px] max-[1060px]:mt-0 max-[1060px]:self-end"
          />
          <p className="relative z-[1] text-[16px] font-semibold text-white max-[1060px]:self-start max-[620px]:text-[14.5px]">
            14 reviews on Clutch
          </p>
          <div className="relative z-[1] mt-auto grid gap-[10px] pt-[44px] max-[1060px]:col-start-3 max-[1060px]:row-span-2 max-[1060px]:row-start-1 max-[1060px]:m-0 max-[1060px]:min-w-[210px] max-[1060px]:p-0 max-[620px]:col-span-full max-[620px]:col-start-auto max-[620px]:row-span-1 max-[620px]:row-start-auto max-[620px]:min-w-0 max-[620px]:pt-[24px]">
            <CommonLink href={SITE_URLS.clutch} variant="score-primary">
              Read Clutch reviews
            </CommonLink>
            <CommonLink href={SITE_URLS.trustpilot} variant="score-secondary">
              Visit Trustpilot
            </CommonLink>
          </div>
        </div>

        <figure className="zv-quote-card relative col-span-3 m-0 flex flex-col self-stretch overflow-hidden rounded-[24px] border border-(--line) px-[48px] pb-[38px] pt-[42px] max-[1060px]:p-[36px] max-[620px]:col-span-1 max-[620px]:px-[24px] max-[620px]:pb-[26px] max-[620px]:pt-[112px]">
          <CommonIcon
            icon={FaQuoteLeft}
            iconClassName="pointer-events-none absolute bottom-[38px] right-[44px] size-[104px] text-(--coral) opacity-90 max-[1060px]:bottom-[30px] max-[1060px]:right-[36px] max-[1060px]:size-[84px] max-[620px]:bottom-auto max-[620px]:left-[24px] max-[620px]:right-auto max-[620px]:top-[28px] max-[620px]:size-[64px]"
          />
          <blockquote className="relative z-[1] m-0 max-w-[15.5em] text-[clamp(24px,2.6vw,36px)] font-bold leading-[1.2] tracking-[-0.03em] [text-wrap:pretty]">
            {LEAD_REVIEW.quote}
          </blockquote>
          <figcaption className="mt-[30px] grid border-0 p-0 text-left text-[14.5px] text-(--muted)">
            <strong className="text-[15px] font-bold text-(--text)">
              {LEAD_REVIEW.author}
            </strong>
            {LEAD_REVIEW.meta}
          </figcaption>
        </figure>

        {REVIEWS.map((review) => (
          <figure
            key={review.author}
            className="zv-quote-card m-0 flex flex-col self-stretch rounded-[24px] border border-(--line) p-[28px] max-[1060px]:p-[24px]"
          >
            <CommonStars sizeClass="size-[17px]" />
            <blockquote className="mb-[22px] mt-[16px] text-[14.5px] font-medium leading-[1.55] [text-wrap:pretty]">
              {review.quote}
            </blockquote>
            <figcaption className="mt-auto grid border-t border-(--line) pt-[16px] text-left text-[13.5px] text-(--muted)">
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
