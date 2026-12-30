import type { SelectHTMLAttributes } from "react";
import { LuChevronDown } from "react-icons/lu";
import { CommonIcon } from "./CommonIcon";

interface CommonSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: readonly string[];
  placeholder?: string;
  optional?: boolean;
  wrapperClassName?: string;
}

export function CommonSelect({
  label,
  options,
  placeholder = "Select an option",
  optional = false,
  required,
  wrapperClassName = "",
  className = "",
  ...props
}: CommonSelectProps) {
  return (
    <label className={`text-[14px] font-semibold ${wrapperClassName}`.trim()}>
      {label}{" "}
      {required && <i className="text-(--coral)">*</i>}
      {optional && (
        <small className="text-[13px] font-normal text-(--muted)">
          (optional)
        </small>
      )}
      <span className="relative mt-[6px] block">
        <select
          required={required}
          className={`block h-[48px] w-full appearance-none rounded-[10px] border border-(--field) bg-(--bg) py-[10px] pl-[14px] pr-[40px] text-[16px] font-normal focus:border-transparent focus:outline-2 focus:outline-offset-0 focus:outline-(--coral) ${className}`.trim()}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-[15px] top-1/2 -translate-y-1/2 text-(--coral)">
          <CommonIcon icon={LuChevronDown} iconClassName="size-[18px]" strokeWidth={2.2} />
        </span>
      </span>
    </label>
  );
}
