import type { TextareaHTMLAttributes } from "react";

interface CommonTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  optional?: boolean;
  wrapperClassName?: string;
}

export function CommonTextarea({
  label,
  optional = false,
  required,
  wrapperClassName = "",
  className = "",
  ...props
}: CommonTextareaProps) {
  return (
    <label className={`text-[14px] font-semibold ${wrapperClassName}`.trim()}>
      {label}{" "}
      {required && <i className="text-(--coral)">*</i>}
      {optional && (
        <small className="text-[13px] font-normal text-(--muted)">
          (optional)
        </small>
      )}
      <textarea
        required={required}
        className={`mt-[6px] block h-[92px] w-full resize-y rounded-[10px] border border-(--field) bg-(--bg) px-[14px] py-[10px] text-[16px] font-normal focus:border-transparent focus:outline-2 focus:outline-offset-0 focus:outline-(--coral) ${className}`.trim()}
        {...props}
      />
    </label>
  );
}
