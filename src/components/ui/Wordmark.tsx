import { cn } from "@/lib/cn";

/** The Dudduel Co. wordmark, set in type after the house logo. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn("inline-flex items-start font-display font-medium uppercase leading-none", className)}
      aria-label="Dudduel Co."
      role="img"
    >
      <span aria-hidden className="tracking-[0.34em]">
        Dudduel
      </span>
      <span aria-hidden className="-ml-[0.12em] mt-[-0.08em] text-[0.48em] tracking-[0.12em] normal-case">
        Co.
      </span>
    </span>
  );
}
