import { Gallery } from "@/components/journal/Gallery";
import { ConsultationBand } from "@/components/ui/ConsultationBand";
import { Lines } from "@/components/ui/Lines";
import { images } from "@/lib/images.generated";
import { journal } from "@/lib/journal";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Journal",
  description:
    "The Dudduel Co. lookbook: bespoke suits, wedding sherwanis, bandhgalas, Indo-western ensembles and the cloth and handwork behind them.",
  path: "/journal",
  image: images.blazerRouge01,
});

export default function JournalPage() {
  return (
    <>
      <section className="pt-32 lg:pt-44">
        <div className="wrap grid gap-y-8 pb-12 lg:grid-cols-12 lg:items-end lg:gap-x-10 lg:pb-16">
          <Lines as="h1" className="t-title lg:col-span-8" lines={["The", "Journal"]} delay={0.15} />
          <p className="t-lead max-w-[30ch] lg:col-span-4 lg:pb-3" data-fade data-delay={0.8}>
            A lookbook of recent work: suits and sherwanis, worn in the world, and the cloth they
            began as.
          </p>
        </div>
      </section>

      <section className="pb-[clamp(5rem,11.5vw,11.5rem)]" aria-label="Lookbook">
        <div className="wrap">
          <Gallery entries={journal} />
        </div>
      </section>

      <ConsultationBand
        image="champagne06"
        alt="A groom in a champagne brocade sherwani standing beneath a crystal chandelier"
        position="50% 40%"
        lines={["The next look", "could be yours."]}
        text="Every photograph here began as a consultation. Book yours at the atelier, at home, or by video call."
      />
    </>
  );
}
