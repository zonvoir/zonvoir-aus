import type { ReactNode } from "react";

interface CommonSectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

export function CommonSectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: CommonSectionHeaderProps) {
  const alignment =
    align === "center"
      ? "mx-auto mb-[44px] max-w-[720px] text-center max-[620px]:mb-[32px]"
      : "";

  return (
    <div className={`${alignment} ${className}`.trim()}>
      <p className="mb-[10px] text-[13px] font-bold uppercase tracking-[0.08em] text-(--coral)">
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {subtitle && (
        <p className="mt-[14px] text-[17px]">{subtitle}</p>
      )}
    </div>
  );
}
