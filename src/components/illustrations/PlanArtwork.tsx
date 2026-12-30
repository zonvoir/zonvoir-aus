import type { PlanArtworkType } from "@/data/site-data";

interface PlanArtworkProps {
  type: PlanArtworkType;
}

export function PlanArtwork({ type }: PlanArtworkProps) {
  if (type === "fixed") {
    return (
      <svg
        className="zv-art max-[1060px]:absolute max-[1060px]:inset-y-0 max-[1060px]:left-0 max-[1060px]:h-full max-[1060px]:w-[44%] max-[1060px]:border-b-0 max-[1060px]:border-r max-[1060px]:border-(--line) max-[620px]:static max-[620px]:h-auto max-[620px]:w-full max-[620px]:border-b max-[620px]:border-r-0"
        viewBox="0 0 360 190"
        aria-hidden="true"
      >
        <rect className="s" x="54" y="24" width="150" height="142" rx="12" />
        <rect className="f" x="72" y="44" width="58" height="9" rx="4.5" />
        <path className="m" d="M72 70h112M72 86h92M72 102h104" />
        <path
          className="c"
          d="M72 142c10-16 16-16 15-4s8 8 14-2 9 2 20 2"
        />
        <path className="c" d="M236 50v84" />
        <path className="dash" d="M236 134v20" />
        <circle className="f" cx="236" cy="46" r="11" />
        <path className="k" d="M231.5 46.5l3.2 3.2 6-6.7" />
        <circle className="f" cx="236" cy="90" r="11" />
        <path className="k" d="M231.5 90.5l3.2 3.2 6-6.7" />
        <circle className="s hot" cx="236" cy="134" r="11" />
        <path className="m" d="M262 46h52M262 90h40M262 134h20" />
        <path className="c" d="M296 148v-34" />
        <path className="f" d="M296 113h26l-7 8 7 8h-26z" />
      </svg>
    );
  }

  if (type === "dedicated") {
    return (
      <svg
        className="zv-art max-[1060px]:absolute max-[1060px]:inset-y-0 max-[1060px]:left-0 max-[1060px]:h-full max-[1060px]:w-[44%] max-[1060px]:border-b-0 max-[1060px]:border-r max-[1060px]:border-(--line) max-[620px]:static max-[620px]:h-auto max-[620px]:w-full max-[620px]:border-b max-[620px]:border-r-0"
        viewBox="0 0 360 190"
        aria-hidden="true"
      >
        <rect className="s" x="34" y="34" width="196" height="122" rx="61" />
        <g className="them">
          <circle className="ring" cx="82" cy="95" r="26" />
          <circle className="body" cx="82" cy="89.3" r="7" />
          <path className="body" d="M68.5 109.3a13.5 13.0 0 0 1 27.0 0z" />
        </g>
        <g className="them">
          <circle className="ring" cx="132" cy="95" r="26" />
          <circle className="body" cx="132" cy="89.3" r="7" />
          <path className="body" d="M118.5 109.3a13.5 13.0 0 0 1 27.0 0z" />
        </g>
        <g className="them">
          <circle className="ring" cx="182" cy="95" r="26" />
          <circle className="body" cx="182" cy="89.3" r="7" />
          <path className="body" d="M168.5 109.3a13.5 13.0 0 0 1 27.0 0z" />
        </g>
        <path className="dash" d="M230 95h26" />
        <circle className="f" cx="243" cy="95" r="12" />
        <path className="k" d="M243 89.5v11M237.5 95h11" />
        <rect className="s hot" x="256" y="34" width="70" height="122" rx="35" />
        <g className="ours">
          <circle className="ring" cx="291" cy="70" r="24" />
          <circle className="body" cx="291" cy="64.7" r="6.5" />
          <path className="body" d="M278.5 83.2a12.5 12.0 0 0 1 25.0 0z" />
        </g>
        <g className="ours">
          <circle className="ring" cx="291" cy="122" r="24" />
          <circle className="body" cx="291" cy="116.7" r="6.5" />
          <path className="body" d="M278.5 135.2a12.5 12.0 0 0 1 25.0 0z" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className="zv-art max-[1060px]:absolute max-[1060px]:inset-y-0 max-[1060px]:left-0 max-[1060px]:h-full max-[1060px]:w-[44%] max-[1060px]:border-b-0 max-[1060px]:border-r max-[1060px]:border-(--line) max-[620px]:static max-[620px]:h-auto max-[620px]:w-full max-[620px]:border-b max-[620px]:border-r-0"
      viewBox="0 0 360 190"
      aria-hidden="true"
    >
      <rect className="s" x="48" y="26" width="236" height="138" rx="12" />
      <path className="edge" d="M48 52h236" />
      <circle className="f" cx="65" cy="39" r="3.5" />
      <circle className="mdot" cx="78" cy="39" r="3.5" />
      <circle className="mdot" cx="91" cy="39" r="3.5" />
      <path className="c" d="M66 112h42l10-24 16 48 14-34 8 10h44" />
      <path className="m" d="M66 72h54M66 146h90" />
      <circle className="f" cx="284" cy="128" r="32" />
      <path
        className="k big"
        d="M298.5 122a15.5 15.5 0 0 0-28-2M269.5 134a15.5 15.5 0 0 0 28 2M270.5 111v9.5h9.5M297.5 145v-9.5H288"
      />
    </svg>
  );
}
