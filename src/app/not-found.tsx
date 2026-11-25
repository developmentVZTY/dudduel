import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="flex min-h-svh items-center pb-24 pt-40">
      <div className="wrap">
        <p className="t-note text-walnut">Page not found</p>
        <h1 className="t-title mt-4">Off the pattern.</h1>
        <p className="t-lead mt-8 max-w-[34ch]">
          This page has moved or never existed. The collections and the atelier are where they
          have always been.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-5">
          <Link href="/" className="btn btn-espresso">
            Return Home
          </Link>
          <Link href="/collections" className="link-line">
            View the collections
          </Link>
        </div>
      </div>
    </section>
  );
}
