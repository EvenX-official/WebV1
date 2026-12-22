/**
 * Questions buyers ask, shown on /faq (EVE-111). Answers describe the app as it
 * is today; plan limits live on /pricing only, so they are never repeated here.
 */
export type Faq = { q: string; a: string; link?: { label: string; href: string } };

export const SUPPORT_EMAIL = "support@evenx.co.uk";

export const FAQ_GROUPS: { heading: string; faqs: Faq[] }[] = [
  {
    heading: "About EvenX",
    faqs: [
      {
        q: "What is EvenX?",
        a: "EvenX is an event operations platform for professional event teams. It brings tasks, suppliers and quotes, budgets and approvals, guests and registration, run of show and speakers into one workspace, with Eva, an AI assistant that drafts and recommends while your team decides.",
      },
      {
        q: "What is an event operations platform?",
        a: "Software for the execution side of events: coordinating suppliers, tracking budgets, managing tasks and responsibilities, and keeping everything moving as the event date approaches. Unlike general project tools, it understands suppliers, quotes, guests and the run of show.",
      },
      {
        q: "How is EvenX different from tools like Cvent or Eventbrite?",
        a: "Cvent is built for large enterprise procurement teams, with long implementations and budgets to match. Eventbrite focuses on ticketing and registration. EvenX is for event teams who need operational rigour, such as supplier coordination, budget tracking, task ownership and approvals, without the complexity of enterprise software.",
      },
      {
        q: "Is EvenX suitable for small event teams?",
        a: "Yes. EvenX works for a single event manager as well as larger teams with several business units.",
      },
    ],
  },
  {
    heading: "Using EvenX",
    faqs: [
      {
        q: "Can agencies use EvenX to run events for clients?",
        a: "Yes. Agencies run client events in EvenX the same way in-house teams do. You can belong to several organisations and switch between them, and use business units and event visibility to keep each client's events to the right people.",
      },
      {
        q: "How do approvals work?",
        a: "Supplier, budget, contract and event-change decisions can be sent to a named approver with an amount and urgency. Approvers see their requests under Waiting for you, and each decision is recorded with who made it and any reason. Eva's recommendations also need a person to approve them before anything changes.",
        link: { label: "See a worked example", href: "/platform/supplier-follow-ups" },
      },
      {
        q: "Can people register for our event publicly?",
        a: "Yes. Turn on a public registration link for an event. Anyone with the link can register and receives a confirmation email. You can set a capacity limit, and the page closes when it is full. Paid ticketing is not available yet.",
      },
      {
        q: "Is EvenX generally available, or only as a pilot?",
        a: "EvenX is available now. Any team can sign up and start a free trial. Teams that want help getting started can also ask us about a guided pilot.",
        link: { label: "Book a demo", href: "/demo" },
      },
      {
        q: "How many seats and events do I get, and how long is the trial?",
        a: "Seat limits, event limits and trial terms depend on the plan, and are kept up to date on the pricing page.",
        link: { label: "See pricing", href: "/pricing" },
      },
      {
        q: "Which tools does EvenX work with?",
        a: "Today EvenX imports guest lists from CSV, exports budgets to Excel, gives guests calendar files and gives suppliers a calendar feed of their bookings. Integrations with Slack, Google Calendar, Outlook and Microsoft Teams, Xero and QuickBooks, HubSpot and Zapier are planned and not yet available.",
      },
    ],
  },
  {
    heading: "Support and trust",
    faqs: [
      {
        q: "What support do you offer?",
        a: `Email ${SUPPORT_EMAIL}. Our team is available Monday to Friday, 9am to 6pm UK time. EvenX also has guided tours and a setup checklist, and you can report a bug or request a feature from inside the app.`,
        link: { label: `Email ${SUPPORT_EMAIL}`, href: `mailto:${SUPPORT_EMAIL}` },
      },
      {
        q: "Where is our data hosted?",
        a: "Customer data is stored in the United Kingdom, on Supabase in AWS London (eu-west-2). Some subprocessors, such as payments, sign-in and AI, may process data outside the UK under UK or EU transfer safeguards.",
        link: { label: "Read our security overview", href: "/security" },
      },
      {
        q: "Is EvenX registered with the ICO?",
        a: "Yes. EvenX Ltd is registered with the Information Commissioner's Office, number ZC170755, and is a company registered in England and Wales, number 16776145.",
        link: { label: "Read our privacy policy", href: "/privacy" },
      },
    ],
  },
];

/** FAQPage structured data. Use it only on a page that shows the same questions. */
export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
