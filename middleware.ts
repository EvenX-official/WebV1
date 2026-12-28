import { NextResponse, type NextRequest } from "next/server";
import { buildCsp, CSP_HEADER } from "@/lib/csp";

export function middleware(request: NextRequest) {
  // `next dev` needs eval and inline styles that the live site doesn't.
  if (process.env.NODE_ENV === "development") return NextResponse.next();

  const csp = buildCsp(btoa(crypto.randomUUID()));

  // Next reads the nonce from this request header and puts it on its own scripts.
  const headers = new Headers(request.headers);
  headers.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers } });
  response.headers.set(CSP_HEADER, csp);
  return response;
}

export const config = {
  // Pages only: skip built assets and the files in /public.
  matcher: "/((?!_next/static|_next/image|.*\\.(?:css|ico|jpg|png|svg|txt|woff2|xml)$).*)",
};
