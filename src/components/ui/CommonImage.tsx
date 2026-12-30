import Image, { type ImageProps } from "next/image";

interface CommonImageProps extends Omit<ImageProps, "alt"> {
  alt?: string;
}

export function CommonImage({
  alt = "",
  className = "",
  unoptimized,
  src,
  ...props
}: CommonImageProps) {
  const isSvg = typeof src === "string" && src.toLowerCase().endsWith(".svg");

  return (
    <Image
      src={src}
      alt={alt}
      unoptimized={unoptimized ?? isSvg}
      className={className}
      {...props}
    />
  );
}
