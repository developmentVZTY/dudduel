import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ImageKey } from "@/lib/images.generated";
import { site, whatsappLink } from "@/lib/site";
import { Lines } from "./Lines";
import { Photo } from "./Photo";

type Props = {
  image: ImageKey;
  alt: string;
  position?: string;
  lines?: string[];
  text?: string;
  tone?: "walnut" | "espresso";
  /** Put the photograph on the right. */
  reverse?: boolean;
  /** Give the photograph the larger share of the band. For landscape pictures. */
  wide?: boolean;
};

/** Closing invitation to book, shown at the foot of most pages. */
export function ConsultationBand({
  image,
  alt,
  position,
  lines = ["Let’s create", "something personal."],
  text = "Book a private consultation at the atelier, at your home, or by video call.",
  tone = "walnut",
  reverse,
  wide,
}: Props) {
  return (
    <section className={cn("text-ivory", tone === "walnut" ? "bg-walnut" : "bg-espresso")}>
      <div className={cn("grid", wide ? "xl:grid-cols-12" : "lg:grid-cols-12")}>
        <div
          className={
            wide
              ? cn("xl:col-span-7", reverse && "xl:order-2 xl:col-start-6")
              : cn("lg:col-span-5", reverse && "lg:order-2 lg:col-start-8")
          }
        >
          <Photo
            name={image}
            alt={alt}
            position={position}
            sizes={wide ? "(min-width: 1280px) 58vw, 100vw" : "(min-width: 1024px) 42vw, 100vw"}
            className={
              wide
                ? "aspect-[3/2] xl:aspect-auto xl:h-full xl:min-h-[40rem]"
                : "aspect-[5/4] lg:aspect-auto lg:h-full lg:min-h-[40rem]"
            }
            parallax={!wide}
          />
        </div>
        <div
          className={cn(
            "flex flex-col justify-center px-(--gutter) py-20",
            wide ? "xl:col-span-5 xl:py-32" : "lg:col-span-7 lg:py-32",
            wide ? (reverse ? "xl:order-1" : "xl:pl-[5vw]") : reverse ? "lg:order-1" : "lg:pl-[8vw]",
          )}
        >
          <Lines as="h2" className="t-h2" lines={lines} />
          <p className="t-lead mt-8 max-w-[32ch] text-ivory/80">{text}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-6">
            <Link href="/contact#appointment" className="btn btn-ivory">
              Book a Private Consultation
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-line">
              Message us on WhatsApp
            </a>
          </div>
          <p className="mt-14 max-w-md text-[0.875rem] text-ivory/60">
            {site.address.street}, {site.address.landmark}, {site.address.city}. Open{" "}
            {site.hours.days}, {site.hours.time}.
          </p>
        </div>
      </div>
    </section>
  );
}
