import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { CommonIcon } from "./CommonIcon";

interface CommonBadgeProps {
  variant?: "pill" | "floating";
  icon?: IconType;
  className?: string;
  children: ReactNode;
}

export function CommonBadge({
  variant = "pill",
  icon,
  className = "",
  children,
}: CommonBadgeProps) {
  if (variant === "floating") {
    return (
      <span
        className={`inline-flex items-center gap-[9px] whitespace-nowrap rounded-[12px] border border-[#ffffff38] bg-[#1b1d28f5] py-[9px] pl-[9px] pr-[15px] text-[14px] font-bold text-white shadow-[0_14px_32px_#0009] max-[620px]:gap-[8px] max-[620px]:py-[8px] max-[620px]:pl-[8px] max-[620px]:pr-[13px] max-[620px]:text-[12.5px] ${className}`.trim()}
      >
        {icon && (
          <CommonIcon
            icon={icon}
            variant="grad"
            className="size-[28px] p-[6px] max-[620px]:size-[26px] max-[620px]:p-[6px]"
            iconClassName="size-full"
          />
        )}
        {children}
      </span>
    );
  }

  return (
    <p
      className={`mb-[22px] inline-block rounded-full border border-(--line) bg-(--card-2) px-[16px] py-[7px] text-[14px] font-semibold text-(--text) ${className}`.trim()}
    >
      {children}
    </p>
  );
}
