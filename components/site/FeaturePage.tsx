import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { CTA } from "./CTA";
import { FaqList } from "./FaqList";
import { JsonLd, SITE } from "@/lib/seo";
import { faqSchema } from "@/lib/faqs";
import { FEATURES, type Feature } from "@/lib/features";

/** One feature page: what it does, a worked example, questions, and where to go next. */
export function FeaturePage({ feature }: { feature: Feature }) {
  const related = FEATURES.filter((f) => f.path !== feature.path);
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: feature.parent.name, item: `${SITE}${feature.parent.path}` },
      { "@type": "ListItem", position: 2, name: feature.name, item: `${SITE}${feature.path}` },
    ],
  };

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
          <div className="relative mx-auto max-w-[1200px] px-5 md:px-8 pt-16 md:pt-24 pb-4">
            <nav aria-label="Breadcrumb" className="text-[13px] text-content-subtle">
              <Link href={feature.parent.path} className="hover:text-content">{feature.parent.name}</Link>
              <span aria-hidden className="px-2">/</span>
              <span className="text-content-muted">{feature.name}</span>
            </nav>
            <h1 className="mt-5 font-display text-[40px] sm:text-[50px] md:text-[58px] leading-[1.04] tracking-tightest font-semibold text-content-strong max-w-[860px]">
              {feature.h1}
            </h1>
            <p className="mt-5 text-[17px] leading-[1.6] text-content-muted max-w-[680px]">{feature.intro}</p>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8 grid gap-4 md:grid-cols-2">
            {feature.points.map((p) => (
              <article key={p.title} className="rounded-2xl border border-surface-border bg-white p-6">
                <h2 className="text-[17px] font-semibold text-content-strong leading-snug">{p.title}</h2>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-content-muted">{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="py-16 md:py-20 bg-surface-muted/50 border-y border-surface-border">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-blue-strong">Worked example</div>
            <h2 className="mt-3 font-display text-[30px] sm:text-[36px] leading-[1.1] tracking-tightest font-semibold text-content-strong max-w-[760px]">
              {feature.example.title}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-content-muted max-w-[720px]">{feature.example.setup}</p>
            <ol className="mt-10 grid gap-4 md:grid-cols-2">
              {feature.example.steps.map((s, i) => (
                <li key={s.what} className="rounded-2xl border border-surface-border bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-blue-soft text-[13px] font-semibold text-brand-blue-strong">
                      {i + 1}
                    </span>
                    <h3 className="text-[15.5px] font-semibold text-content-strong leading-snug">{s.what}</h3>
                  </div>
                  <dl className="mt-4 grid grid-cols-[88px_1fr] gap-x-3 gap-y-1.5 text-[14px] leading-[1.55]">
                    <dt className="text-content-subtle">Owner</dt>
                    <dd className="text-content-strong">{s.owner}</dd>
                    <dt className="text-content-subtle">Due</dt>
                    <dd className="text-content-strong">{s.due}</dd>
                    <dt className="text-content-subtle">Who hears</dt>
                    <dd className="text-content-muted">{s.told}</dd>
                  </dl>
                </li>
              ))}
            </ol>
            {feature.example.note && (
              <p className="mt-6 flex items-start gap-2 text-[14px] text-content-muted max-w-[760px]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue-strong" aria-hidden />
                {feature.example.note}
              </p>
            )}
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-[880px] px-5 md:px-8">
            <h2 className="font-display text-[30px] sm:text-[36px] leading-[1.1] tracking-tightest font-semibold text-content-strong">
              Questions about {feature.name.toLowerCase()}
            </h2>
            <div className="mt-8">
              <FaqList faqs={feature.faqs} />
            </div>
            <p className="mt-6 text-[14px] text-content-muted">
              More answers in the <Link href="/faq" className="font-medium text-brand-blue-strong hover:underline underline-offset-2">EvenX FAQ</Link>.
              {feature.blog && (
                <>
                  {" "}Guide:{" "}
                  <a href={feature.blog.href} className="font-medium text-brand-blue-strong hover:underline underline-offset-2">
                    {feature.blog.title}
                    <ArrowUpRight className="ml-0.5 inline h-3.5 w-3.5 align-[-2px]" aria-hidden />
                  </a>
                </>
              )}
            </p>
          </div>
        </section>

        <section className="pb-8">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-content-subtle">More of the platform</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.path}>
                  <Link
                    href={r.path}
                    className="group flex h-full items-start justify-between gap-3 rounded-xl border border-surface-border bg-white p-4 hover:border-surface-border-strong transition-colors"
                  >
                    <span>
                      <span className="block text-[14.5px] font-semibold text-content-strong">{r.name}</span>
                      <span className="mt-1 block text-[13px] leading-snug text-content-muted">{r.summary}</span>
                    </span>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-content-subtle group-hover:text-content" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqSchema(feature.faqs)} />
    </>
  );
}
