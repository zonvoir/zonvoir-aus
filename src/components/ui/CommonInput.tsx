import type { InputHTMLAttributes } from "react";

interface CommonInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  optional?: boolean;
  wrapperClassName?: string;
}

export function CommonInput({
  label,
  optional = false,
  required,
  wrapperClassName = "",
  className = "",
  ...props
}: CommonInputProps) {
  return (
    <label className={`text-[14px] font-semibold ${wrapperClassName}`.trim()}>
      {label}{" "}
      {required && <i className="text-(--coral)">*</i>}
      {optional && (
        <small className="text-[13px] font-normal text-(--muted)">
          (optional)
        </small>
      )}
      <input
        required={required}
        className={`mt-[6px] block h-[48px] w-full rounded-[10px] border border-(--field) bg-(--bg) px-[14px] py-[10px] text-[16px] font-normal focus:border-transparent focus:outline-2 focus:outline-offset-0 focus:outline-(--coral) ${className}`.trim()}
        {...props}
      />
    </label>
  );
}
