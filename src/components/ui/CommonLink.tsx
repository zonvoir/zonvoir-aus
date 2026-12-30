import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

export type CommonLinkVariant =
  | "plain"
  | "coral"
  | "nav"
  | "footer"
  | "social"
  | "pill-btn"
  | "btn"
  | "worklink"
  | "closing-worklink"
  | "score-primary"
  | "score-secondary"
  | "legal-pill";

interface CommonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: CommonLinkVariant;
  external?: boolean;
  children: ReactNode;
}

const variantClasses: Record<CommonLinkVariant, string> = {
  plain: "",
  coral: "font-semibold text-(--coral) underline-offset-[5px] hover:underline",
  nav: "zv-nav-link relative flex items-center gap-[9px] px-[16px] py-[9px] text-[#dfe1e9] transition-colors duration-[180ms] hover:text-white aria-[current]:text-white max-[1199px]:min-[1061px]:px-[9px] max-[1060px]:justify-between max-[1060px]:rounded-[14px] max-[1060px]:px-[18px] max-[1060px]:py-[15px] max-[1060px]:text-[17px] max-[1060px]:hover:bg-[#2a2d3b] max-[1060px]:aria-[current]:bg-[#2a2d3b]",
  footer:
    "inline-flex items-center gap-[6px] py-[5px] text-[14.5px] font-semibold transition-colors duration-150 hover:text-[#ff8a66]",
  social:
    "zv-social-link inline-flex h-[40px] min-w-[40px] items-center justify-center gap-[8px] rounded-[12px] border border-[#343849] bg-(--card) text-[13.5px] font-semibold transition-[background,border-color] duration-150",
  "pill-btn":
    "zv-btn-grad inline-flex min-h-[44px] items-center justify-center gap-[13px] whitespace-nowrap rounded-full py-[4px] pl-[20px] pr-[5px] text-[15px] font-bold leading-[1.2] text-white transition-[filter] duration-150 min-[1200px]:justify-self-end max-[1199px]:min-[1061px]:gap-[11px] max-[1199px]:min-[1061px]:pl-[18px] max-[1060px]:ml-auto max-[620px]:min-h-[40px] max-[620px]:px-[12px] max-[620px]:text-[12.5px] max-[620px]:tracking-[-0.01em] max-[380px]:px-[10px] max-[380px]:text-[12px] max-[340px]:px-[8px] max-[340px]:text-[11.5px]",
  btn: "zv-btn-grad inline-flex min-h-[50px] items-center justify-center gap-[10px] rounded-[12px] px-[26px] py-[12px] text-[15px] font-bold leading-[1.2] text-white transition-[filter] duration-150",
  worklink:
    "inline-flex min-h-[50px] items-center gap-[10px] rounded-[12px] border-[1.5px] border-(--coral) bg-(--bg) px-[24px] py-[12px] text-[15px] font-bold transition-[background,color] duration-150 hover:bg-(--coral) hover:text-white",
  "closing-worklink":
    "inline-flex min-h-[50px] items-center gap-[10px] whitespace-nowrap rounded-[12px] border-[1.5px] border-[#ffffff4d] bg-[#ffffff0f] px-[21px] py-[12px] text-[15px] font-bold transition-[background,color,border-color] duration-150 hover:border-white hover:bg-white hover:text-[#14151b]",
  "score-primary":
    "grid min-h-[50px] place-items-center rounded-[12px] border-[1.5px] border-white bg-white text-[15px] font-bold text-[#a82a1a] transition-colors duration-150 hover:border-[#101115] hover:bg-[#101115] hover:text-white hover:no-underline",
  "score-secondary":
    "grid min-h-[50px] place-items-center rounded-[12px] border-[1.5px] border-white bg-[#7d1f1440] text-[15px] font-bold text-white transition-colors duration-150 hover:border-[#101115] hover:bg-[#101115] hover:text-white hover:no-underline",
  "legal-pill":
    "inline-flex min-h-[32px] items-center gap-[6px] rounded-[9px] border border-[#4a4e60] bg-[#14161e] px-[11px] text-[12px] transition-[border-color] duration-150 hover:border-(--coral)",
};

export function CommonLink({
  href,
  variant = "plain",
  external,
  className = "",
  children,
  ...props
}: CommonLinkProps) {
  const combined = `${variantClasses[variant]} ${className}`.trim();
  const isHash = href.startsWith("#");
  const isExternalProtocol =
    external ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");

  if (isHash || isExternalProtocol) {
    return (
      <a href={href} className={combined} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={combined} {...props}>
      {children}
    </Link>
  );
}
