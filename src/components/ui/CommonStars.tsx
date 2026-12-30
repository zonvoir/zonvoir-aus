import { FaStar } from "react-icons/fa6";
import { CommonIcon } from "./CommonIcon";

interface CommonStarsProps {
  count?: number;
  sizeClass?: string;
  className?: string;
  label?: string;
}

export function CommonStars({
  count = 5,
  sizeClass = "size-[19px]",
  className = "text-[#ff8a50]",
  label = "5 out of 5 stars",
}: CommonStarsProps) {
  return (
    <span
      className={`inline-flex items-center gap-[4px] ${className}`.trim()}
      role="img"
      aria-label={label}
    >
      {Array.from({ length: count }).map((_, index) => (
        <CommonIcon
          key={index}
          icon={FaStar}
          iconClassName={sizeClass}
        />
      ))}
    </span>
  );
}
