import { CommonIcon } from "@/components/ui";
import { WHY_POINTS } from "@/data/site-data";

export function WhySection() {
  return (
    <section id="why" className="px-(--gutter) py-[clamp(64px,6.4vw,96px)]">
      <div className="zv-journey relative isolate overflow-hidden rounded-[28px] border border-(--line) bg-[#14161e]">
        <div
          className="zv-scene pointer-events-none absolute inset-x-0 top-0 -z-1 h-[calc(var(--scene)+30px)]"
          aria-hidden="true"
        >
          <div className="zv-sunset absolute left-[calc(67.33%+28px)] top-[126px] size-[164px] -translate-x-1/2 -translate-y-1/2 rounded-full max-[1060px]:top-[110px] max-[1060px]:size-[136px] max-[620px]:left-[82%] max-[620px]:top-[228px] max-[620px]:size-[88px]" />
          <svg
            viewBox="0 0 1240 460"
            preserveAspectRatio="none"
            className="absolute inset-0 z-[2] h-(--scene) w-full max-[620px]:hidden"
          >
            <path
              className="zv-trail"
              d="M-10 392C30 382 50 374 78 362C220 306 330 290 470 252C620 210 730 170 863 126C990 84 1130 44 1250 -6"
            />
          </svg>
        </div>

        <div className="h-(--scene) px-[4%] pt-[46px] max-[620px]:px-[22px] max-[620px]:pt-[28px]">
          <p className="mb-[10px] text-[13px] font-bold uppercase tracking-[0.08em] text-(--coral)">
            Why Zonvoir
          </p>
          <h2 className="max-w-[11em] text-[clamp(28px,3.2vw,44px)] leading-[1.08]">
            A development partner for <em>the long term</em>
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-[3%] px-[4%] pb-[46px] pt-[22px] max-[620px]:grid-cols-1 max-[620px]:gap-0 max-[620px]:px-[22px] max-[620px]:pb-[26px] max-[620px]:pt-[16px]">
          {WHY_POINTS.map((point) => (
            <article key={point.title} className="zv-point">
              <span className="zv-stop absolute left-0 grid size-[56px] place-items-center rounded-full border-2 border-white bg-(--bg) text-(--coral) shadow-[0_8px_24px_#0006]">
                <CommonIcon icon={point.icon} iconClassName="size-[24px]" strokeWidth={1.7} />
              </span>
              <h3 className="text-[21px] tracking-[-0.02em] max-[1060px]:text-[18px] max-[620px]:pt-[12px]">
                {point.title}
              </h3>
              <p className="text-[#b4b8c5] max-[1060px]:text-[15px]">
                {point.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
