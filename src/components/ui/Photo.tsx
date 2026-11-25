import Image from "next/image";
import { cn } from "@/lib/cn";
import { images, type ImageKey } from "@/lib/images.generated";

type PhotoProps = {
  name: ImageKey;
  alt: string;
  /** Responsive width hint, e.g. "(min-width: 1024px) 40vw, 100vw". */
  sizes: string;
  /** Classes for the frame. Set the aspect ratio or height here. */
  className?: string;
  /** Cover the nearest positioned ancestor instead of sizing its own frame. */
  fill?: boolean;
  /** CSS object-position, to keep the subject in an art-directed crop. */
  position?: string;
  /** Load ahead of everything else. Reserve for the first image on a page. */
  preload?: boolean;
  quality?: 75 | 85;
  /** Reveal the frame from the bottom as it enters the viewport. */
  unveil?: boolean;
  /** Drift the image slowly against the scroll. */
  parallax?: boolean;
  delay?: number;
};

/**
 * A photograph in a fixed frame. The frame owns the crop; the image fills it.
 * Motion is opted into with `unveil` and `parallax` and wired up by PageMotion.
 */
export function Photo({
  name,
  alt,
  sizes,
  className,
  fill,
  position,
  preload,
  quality = 75,
  unveil,
  parallax,
  delay,
}: PhotoProps) {
  const image = images[name];

  return (
    <div
      className={cn(
        "photo overflow-hidden bg-champagne/25",
        fill ? "absolute inset-0" : "relative",
        className,
      )}
      data-unveil={unveil ? "" : undefined}
      data-delay={delay}
    >
      <div
        className={cn("photo-shift absolute inset-x-0", parallax ? "-inset-y-[8%]" : "inset-y-0")}
        data-parallax={parallax ? "" : undefined}
      >
        <Image
          src={image.src}
          alt={alt}
          fill
          sizes={sizes}
          quality={quality}
          preload={preload}
          placeholder="blur"
          blurDataURL={image.blur}
          className="photo-img object-cover"
          style={position ? { objectPosition: position } : undefined}
        />
      </div>
    </div>
  );
}
