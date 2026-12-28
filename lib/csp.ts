// Content Security Policy for the public website (EVE-118).
// Everything the site loads comes from its own address, so nothing else is allowed.
// If you add an outside script, font, image or embed, add its exact address here.

// true: the browser blocks anything the policy doesn't allow.
// false: it only reports it. Use false on a preview first when changing the policy.
export const CSP_ENFORCED = true;

export const CSP_HEADER = CSP_ENFORCED
  ? "Content-Security-Policy"
  : "Content-Security-Policy-Report-Only";

// The one inline <style> on the site, from Next's built-in 404 page. If a Next
// upgrade changes it, the browser console on a missing page shows the new hash.
const NEXT_404_STYLE = "'sha256-Z5XTK23DFuEMs0PwnyZDO9SWxemQ5HxcpVaBNuUJyWY='";

export function buildCsp(nonce: string): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}'`,
    `style-src 'self' ${NEXT_404_STYLE}`,
    // style="" attributes only, used by the page layout and Framer Motion. These
    // can't carry a nonce. <style> tags are still covered by the line above.
    "style-src-attr 'unsafe-inline'",
    "img-src 'self'",
    "font-src 'self'",
    "connect-src 'self'",
    "form-action 'self'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    // Matches X-Frame-Options: SAMEORIGIN. Browsers ignore it in report-only mode.
    "frame-ancestors 'self'",
  ].join("; ");
}
