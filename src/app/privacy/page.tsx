import { JsonLd } from "@/components/ui/JsonLd";
import { Lines } from "@/components/ui/Lines";
import { pageMeta } from "@/lib/meta";
import { pageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const page = {
  title: "Privacy Policy",
  description: "How Dudduel Co. collects, uses and protects the personal information you share with us.",
  path: "/privacy",
};

export const metadata = pageMeta(page);

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={pageSchema({ ...page, type: "WebPage" })} />
      <section className="pb-[clamp(5rem,11.5vw,11.5rem)] pt-32 lg:pt-44">
        <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <Lines as="h1" className="t-h2 lg:col-span-4" lines={["Privacy", "Policy"]} />
          <div className="space-y-10 lg:col-span-6 lg:col-start-6">
            <p className="t-lead">
              At Dudduel Co. we respect your privacy and are committed to protecting the personal
              information you share with us. This Privacy Policy explains what data we collect, how
              we use it, and the choices you have regarding your information.
            </p>
            <div>
              <h2 className="t-h3">Information we collect</h2>
              <p className="mt-3 text-charcoal/80">
                We may collect information you provide directly, for example when you contact us or
                request an appointment.
              </p>
            </div>
            <div>
              <h2 className="t-h3">How we use information</h2>
              <p className="mt-3 text-charcoal/80">
                We use the information to respond to inquiries, provide and improve our services,
                process bookings, and manage store contact requests. We do not sell your personal
                data to third parties.
              </p>
            </div>
            <div>
              <h2 className="t-h3">Security</h2>
              <p className="mt-3 text-charcoal/80">
                We take reasonable measures to protect data, but no system is completely secure. If
                you have concerns about your data, contact us at{" "}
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
