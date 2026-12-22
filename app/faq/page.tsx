import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CTA } from "@/components/site/CTA";
import { FaqList } from "@/components/site/FaqList";
import { JsonLd, pageMeta } from "@/lib/seo";
import { FAQ_GROUPS, SUPPORT_EMAIL, faqSchema } from "@/lib/faqs";
import { FEATURES } from "@/lib/features";

export const metadata: Metadata = pageMeta(
  "EvenX FAQ — Agencies, Approvals, Registration, Support and Hosting",
  "Answers to common questions about EvenX: who it is for, agencies, approvals, public registration, availability, integrations, support, UK hosting and ICO registration.",
  "/faq"
);

export default function FaqPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-[-10%] h-[520px]
                     bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,235,0.08),transparent_70%),radial-gradient(40%_40%_at_82%_10%,rgba(124,92,250,0.06),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-[880px] px-5 md:px-8 pt-16 md:pt-24 pb-4">
            <h1 className="font-display text-[40px] sm:text-[50px] md:text-[58px] leading-[1.04] tracking-tightest font-semibold text-content-strong">
              Questions about EvenX
            </h1>
            <p className="mt-5 text-[17px] leading-[1.6] text-content-muted max-w-[640px]">
              Straight answers on who EvenX is for, how it works and how we look after your data. For plan
              limits and trial terms, see{" "}
              <Link href="/pricing" className="font-medium text-brand-blue-strong hover:underline underline-offset-2">pricing</Link>.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-[880px] px-5 md:px-8 space-y-12">
            {FAQ_GROUPS.map((g) => (
              <div key={g.heading}>
                <h2 className="mb-5 font-display text-[26px] sm:text-[30px] leading-[1.15] tracking-tightest font-semibold text-content-strong">
                  {g.heading}
                </h2>
                <FaqList faqs={g.faqs} />
              </div>
            ))}
            <div>
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-content-subtle">How it works in practice</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {FEATURES.map((f) => (
                  <li key={f.path}>
                    <Link href={f.path} className="text-[15px] font-medium text-brand-blue-strong hover:underline underline-offset-2">
                      {f.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-[14px] text-content-muted">
                Still have a question? Email{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="font-medium text-brand-blue-strong hover:underline underline-offset-2">{SUPPORT_EMAIL}</a>.
              </p>
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
      <JsonLd data={faqSchema(FAQ_GROUPS.flatMap((g) => g.faqs))} />
    </>
  );
}
