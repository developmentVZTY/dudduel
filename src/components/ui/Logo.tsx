import Image from "next/image";
import { cn } from "@/lib/cn";
import { brand } from "@/lib/brand.generated";

/**
 * The Dudduel Co. logo for the header: crest and wordmark side by side.
 * `light` swaps the plum wordmark for its ivory version on dark backgrounds.
 * Decorative here; the link around it carries the name.
 */
export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5 sm:gap-3", className)}>
      <Image
        src={brand.mark.src}
        alt=""
        width={brand.mark.width}
        height={brand.mark.height}
        loading="eager"
        className="h-10 w-auto lg:h-12"
      />
      <span
        className="relative block h-[0.8rem] sm:h-[0.9rem] lg:h-[1.05rem]"
        style={{ aspectRatio: `${brand.wordmark.width} / ${brand.wordmark.height}` }}
      >
        <Image
          src={brand.wordmark.src}
          alt=""
          fill
          sizes="180px"
          loading="eager"
          className={cn("object-contain transition-opacity duration-500", light && "opacity-0")}
        />
        <Image
          src={brand.wordmarkLight.src}
          alt=""
          fill
          sizes="180px"
          loading="eager"
          className={cn("object-contain transition-opacity duration-500", !light && "opacity-0")}
        />
      </span>
    </span>
  );
}
