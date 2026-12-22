import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURES } from "@/lib/features";

/**
 * The opening of /platform (its h1) or a short block on /eva, linking to the feature pages.
 */
export function FeatureLinks({ variant }: { variant: "platform" | "eva" }) {
  const isPlatform = variant === "platform";
  const Heading = isPlatform ? "h1" : "h2";
  return (
    <section className={isPlatform ? "pt-16 md:pt-24 pb-4" : "py-16 md:py-20"}>
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <Heading
          className={
            isPlatform
              ? "font-display text-[40px] sm:text-[50px] md:text-[58px] leading-[1.04] tracking-tightest font-semibold text-content-strong max-w-[860px]"
              : "font-display text-[28px] sm:text-[34px] leading-[1.1] tracking-tightest font-semibold text-content-strong"
          }
        >
          {isPlatform ? "The event operations platform for in-house and agency teams" : "See how Eva fits into the work"}
        </Heading>
        {isPlatform && (
          <p className="mt-5 text-[17px] leading-[1.6] text-content-muted max-w-[680px]">
            Tasks with owners, supplier quotes, budgets and approvals, guests and registration, run of show and
            speakers, with Eva drafting and recommending while your team decides. Start with the part you need.
          </p>
        )}
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <li key={f.path}>
              <Link
                href={f.path}
                className="group flex h-full items-start justify-between gap-3 rounded-xl border border-surface-border bg-white p-4 hover:border-surface-border-strong transition-colors"
              >
                <span>
                  <span className="block text-[15px] font-semibold text-content-strong">{f.name}</span>
                  <span className="mt-1 block text-[13.5px] leading-snug text-content-muted">{f.summary}</span>
                </span>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-content-subtle group-hover:text-content" aria-hidden />
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/faq"
              className="group flex h-full items-start justify-between gap-3 rounded-xl border border-dashed border-surface-border-strong p-4 hover:bg-surface-muted transition-colors"
            >
              <span>
                <span className="block text-[15px] font-semibold text-content-strong">Questions</span>
                <span className="mt-1 block text-[13.5px] leading-snug text-content-muted">Agencies, approvals, registration, support and hosting.</span>
              </span>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-content-subtle group-hover:text-content" aria-hidden />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
