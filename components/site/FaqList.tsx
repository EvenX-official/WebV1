import { Plus } from "lucide-react";
import type { Faq } from "@/lib/faqs";

/**
 * Questions and answers as plain HTML (<details>), so every answer is in the
 * page for search engines and AI tools, and works without JavaScript.
 */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="rounded-2xl border border-surface-border bg-white shadow-card px-6 md:px-8">
      {faqs.map((f) => (
        <details key={f.q} className="group border-b border-surface-border last:border-b-0">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="text-[16px] font-medium text-content-strong leading-snug">{f.q}</h3>
            <span
              aria-hidden
              className="shrink-0 mt-0.5 h-7 w-7 rounded-full border border-surface-border grid place-items-center text-content-muted transition-transform duration-300 group-open:rotate-45 group-hover:text-content-strong"
            >
              <Plus className="h-4 w-4" strokeWidth={2.2} />
            </span>
          </summary>
          <div className="pb-5 pr-12 text-[14.5px] text-content-muted leading-[1.6] max-w-[720px] space-y-2">
            <p>{f.a}</p>
            {f.link && (
              <p>
                <a href={f.link.href} className="font-medium text-brand-blue-strong hover:underline underline-offset-2">
                  {f.link.label}
                </a>
              </p>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
