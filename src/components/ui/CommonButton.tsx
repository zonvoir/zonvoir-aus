import type { ButtonHTMLAttributes, ReactNode } from "react";

export type CommonButtonVariant = "primary" | "tab" | "ghost";

interface CommonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: CommonButtonVariant;
  children: ReactNode;
}

const variantClasses: Record<CommonButtonVariant, string> = {
  primary:
    "zv-btn-grad inline-flex min-h-[50px] items-center justify-center gap-[10px] rounded-[12px] px-[26px] py-[12px] text-[15px] font-bold leading-[1.2] text-white transition-[filter] duration-150",
  tab: "zv-tab-btn inline-flex min-h-[38px] items-center justify-center whitespace-nowrap rounded-full border border-(--line) bg-(--card-2) px-[14px] py-[7px] text-[13px] font-semibold text-[#e5e7ef] transition-[background,border-color,color] duration-150 hover:border-(--edge) hover:bg-[#2a2d3c] hover:text-white max-[1199px]:px-[12px] max-[1199px]:text-[12.5px] max-[620px]:min-h-[36px] max-[620px]:px-[12px] max-[620px]:py-[6px] max-[620px]:text-[12.5px]",
  ghost: "",
};

export function CommonButton({
  variant = "primary",
  type = "button",
  className = "",
  children,
  ...props
}: CommonButtonProps) {
  return (
    <button
      type={type}
      className={`${variantClasses[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
