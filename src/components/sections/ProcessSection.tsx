import { PiStarFourFill } from "react-icons/pi";
import { CommonIcon, CommonSectionHeader } from "@/components/ui";
import { PROCESS_STEPS, TECHNOLOGIES } from "@/data/site-data";

const ROAD_PATH =
  "M-420 330C-170 330 10 240 150 240C267 240 268 370 385 370C502 370 503 240 620 240C737 240 738 370 855 370C972 370 973 240 1090 240C1230 240 1330 150 1680 60";

export function ProcessSection() {
  return (
    <section id="process" className="relative overflow-hidden">
      <div className="px-(--gutter) py-[clamp(64px,6.4vw,96px)]">
        <CommonSectionHeader
          eyebrow="Our process"
          title={
            <>
              From the first call <em>to launch</em>
            </>
          }
        />

        <div className="zv-steps relative mt-[-20px] h-[590px] max-[1060px]:mx-auto max-[1060px]:mt-0 max-[1060px]:grid max-[1060px]:h-auto max-[1060px]:max-w-[640px] max-[1060px]:gap-[26px]">
          <svg
            className="zv-road absolute inset-0 size-full overflow-visible max-[1060px]:hidden"
            viewBox="0 0 1240 590"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="roadfill"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="1240"
                y2="0"
              >
                <stop stopColor="#5b2a25" />
                <stop offset=".45" stopColor="#e84a33" />
                <stop offset="1" stopColor="#ff8a50" />
              </linearGradient>
            </defs>
            <path className="glow" d={ROAD_PATH} />
            <path className="kerb" d={ROAD_PATH} />
            <path className="lane" d={ROAD_PATH} />
            <path className="dash" d={ROAD_PATH} />
          </svg>

          {PROCESS_STEPS.map((step) => (
            <article key={step.title} className="zv-step">
              <span className="zv-orb absolute left-[-46px] top-[-46px] z-[1] grid size-[92px] place-items-center rounded-full border-[3px] border-white text-[#ff9166]">
                <CommonIcon
                  icon={step.icon}
                  iconClassName="size-[36px] max-[1060px]:size-[29px] max-[620px]:size-[19px]"
                  strokeWidth={1.8}
                />
              </span>
              <div className="zv-step-card">
                <h3 className="text-[22px] tracking-[-0.02em]">{step.title}</h3>
                <p className="text-[15.5px]">{step.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="zv-tech relative mt-[22px] flex flex-wrap items-center justify-center gap-x-0 gap-y-[10px] border-y border-(--line) py-[22px] max-[1060px]:mt-[44px]">
          <b className="mr-[14px] font-medium text-(--muted) max-[620px]:mb-[4px] max-[620px]:mr-0 max-[620px]:w-full max-[620px]:text-center">
            Technologies we use
          </b>
          {TECHNOLOGIES.map((tech) => (
            <span
              key={tech}
              className="flex items-center text-[18px] font-bold tracking-[-0.015em] max-[620px]:text-[16px]"
            >
              <CommonIcon
                icon={PiStarFourFill}
                iconClassName="ml-[22px] mr-[14px] size-[13px] shrink-0 text-(--coral) max-[620px]:ml-[14px] max-[620px]:mr-[9px] max-[620px]:size-[11px]"
              />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
