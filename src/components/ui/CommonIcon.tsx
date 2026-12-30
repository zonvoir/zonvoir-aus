import type { IconType } from "react-icons";

export type CommonIconVariant =
  | "bare"
  | "circle"
  | "square"
  | "check"
  | "grad"
  | "trustpilot";

interface CommonIconProps {
  icon: IconType;
  variant?: CommonIconVariant;
  className?: string;
  iconClassName?: string;
  strokeWidth?: number;
  label?: string;
}

const variantWrapper: Record<CommonIconVariant, string> = {
  bare: "",
  circle:
    "grid shrink-0 place-items-center rounded-full border border-(--edge) bg-(--tint) text-(--coral)",
  square:
    "grid shrink-0 place-items-center rounded-[12px] border border-(--edge) bg-(--tint) text-(--coral)",
  check:
    "grid size-[21px] shrink-0 place-items-center rounded-full bg-(--coral) text-white",
  grad: "zv-btn-grad grid shrink-0 place-items-center rounded-[9px] text-white",
  trustpilot:
    "grid size-[21px] shrink-0 place-items-center rounded-[5px] bg-[#00b67a] p-[3px] text-white",
};

export function CommonIcon({
  icon: Icon,
  variant = "bare",
  className = "",
  iconClassName = "size-5",
  strokeWidth,
  label,
}: CommonIconProps) {
  const ariaProps = label
    ? { role: "img" as const, "aria-label": label }
    : { "aria-hidden": true as const };

  if (variant === "bare") {
    return (
      <Icon
        className={`${iconClassName} ${className}`.trim()}
        strokeWidth={strokeWidth}
        {...ariaProps}
      />
    );
  }

  return (
    <span className={`${variantWrapper[variant]} ${className}`.trim()}>
      <Icon
        className={iconClassName}
        strokeWidth={strokeWidth}
        {...ariaProps}
      />
    </span>
  );
}
