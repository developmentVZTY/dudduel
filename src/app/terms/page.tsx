import { JsonLd } from "@/components/ui/JsonLd";
import { Lines } from "@/components/ui/Lines";
import { pageMeta } from "@/lib/meta";
import { pageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const page = {
  title: "Terms of Service",
  description: "The terms that govern your use of the Dudduel Co. website and services.",
  path: "/terms",
};

export const metadata = pageMeta(page);

export default function TermsPage() {
  return (
    <>
      <JsonLd data={pageSchema({ ...page, type: "WebPage" })} />
      <section className="pb-[clamp(5rem,11.5vw,11.5rem)] pt-32 lg:pt-44">
        <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <Lines as="h1" className="t-h2 lg:col-span-4" lines={["Terms of", "Service"]} />
          <div className="space-y-10 lg:col-span-6 lg:col-start-6">
            <p className="t-lead">
              These Terms of Service govern your use of the Dudduel Co. website and services. By
              accessing or using our site, you agree to these terms.
            </p>
            <div>
              <h2 className="t-h3">Use of the site</h2>
              <p className="mt-3 text-charcoal/80">
                You may use our site for lawful purposes only. You agree not to misuse the site or
                interfere with its operation.
              </p>
            </div>
            <div>
              <h2 className="t-h3">Limitation of liability</h2>
              <p className="mt-3 text-charcoal/80">
                To the fullest extent permitted by law, Dudduel Co. is not responsible for indirect
                or consequential damages arising from use of the site.
              </p>
            </div>
            <div>
              <h2 className="t-h3">Contact</h2>
              <p className="mt-3 text-charcoal/80">
                For questions about these Terms, contact us at{" "}
                <a href={`mailto:${site.email}`} className="link-text">
                  {site.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
