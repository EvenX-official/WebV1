import { BLOG_POSTS } from "./links";
import type { Faq } from "./faqs";

/**
 * Feature pages (EVE-111). Every statement here describes what the EvenX app
 * does today; anything not built yet is labelled "planned". Check the app
 * before adding a claim.
 */
export type Feature = {
  path: string;
  /** Short name for links and breadcrumbs. */
  name: string;
  /** One line for link cards. */
  summary: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Breadcrumb parent. */
  parent: { name: string; path: string };
  points: { title: string; body: string }[];
  example: {
    title: string;
    setup: string;
    steps: { what: string; owner: string; due: string; told: string }[];
    note?: string;
  };
  faqs: Faq[];
  blog?: { title: string; href: string };
};

const PLATFORM = { name: "Platform", path: "/platform" };

export const FEATURES: Feature[] = [
  {
    path: "/platform/supplier-follow-ups",
    name: "Supplier shortlists and quotes",
    summary: "Find suppliers, request quotes and keep every follow-up owned.",
    title: "Supplier Shortlists and Quote Requests — EvenX",
    description:
      "Shortlist event suppliers, send quote requests, review quotes line by line and give every supplier follow-up an owner and a due date. Booked suppliers hear about date and venue changes automatically.",
    h1: "Supplier shortlists, quote requests and follow-ups with an owner",
    intro:
      "Find suppliers, shortlist them for an event, request quotes and decide on them in one place. Every follow-up is a task with a named owner and a due date, so nothing depends on someone remembering to chase.",
    parent: PLATFORM,
    points: [
      {
        title: "Find and shortlist suppliers",
        body: "Search suppliers listed on EvenX alongside local businesses from Google Places, then add the ones you like to the event's shortlist or your preferred suppliers list.",
      },
      {
        title: "Request quotes",
        body: "Send an enquiry or quote request to each shortlisted supplier. Suppliers reply from their own free EvenX workspace, or from the email link if they don't have an account.",
      },
      {
        title: "Review quotes line by line",
        body: "Each quote shows its line items, currency and the date it is valid until. Accept it, decline it, or ask the supplier a question. Accepting a quote books the supplier.",
      },
      {
        title: "Changes reach booked suppliers",
        body: "When an event's date, venue or status changes, booked suppliers get a notification and an email. If call time or load-in time changes, they are asked to reconfirm.",
      },
    ],
    example: {
      title: "Who owns a supplier follow-up, and how a change reaches everyone",
      setup:
        "A 200-person client summit. The caterer has quoted, but the guest list has just grown to 240 and the venue may change. Here is how the follow-up runs in EvenX.",
      steps: [
        {
          what: "Ask the caterer for a revised quote for 240 guests",
          owner: "Priya, event planner, assigned to the task linked to the caterer",
          due: "Thursday, set on the task",
          told: "Priya gets an in-app notification when she is assigned. The caterer sees the question on their quote.",
        },
        {
          what: "Review the revised quote",
          owner: "Priya",
          due: "Friday, before the quote's valid-until date",
          told: "The quote shows line items and its valid-until date. Accepting it books the caterer.",
        },
        {
          what: "Approve the extra catering spend",
          owner: "Tom, budget approver, named on the approval request",
          due: "Monday",
          told: "Tom sees it under Approvals, Waiting for you. The decision and any reason are recorded.",
        },
        {
          what: "Move the summit to the new venue",
          owner: "Priya updates the event",
          due: "As soon as the venue is confirmed",
          told: "Every booked supplier is notified and emailed about the new venue. A changed load-in time asks them to reconfirm.",
        },
      ],
      note: "If the guest list grows past the venue's capacity, Eva raises an alert on the event so the team can act before suppliers are briefed.",
    },
    faqs: [
      {
        q: "Can suppliers reply without paying for EvenX?",
        a: "Yes. Suppliers have their own free workspace for enquiries, quotes, messages, bookings and invoices. A supplier without an account can still decline or ask for more information from the email link.",
      },
      {
        q: "Can I send one quote request to several suppliers at once?",
        a: "Not yet. Today you send an enquiry to each shortlisted supplier separately, and each reply comes back to the same event.",
      },
      {
        q: "What happens when the event changes after a supplier is booked?",
        a: "Booked suppliers are notified and emailed when the event's date, venue or status changes, and asked to reconfirm if their call or load-in time changes. Headcount changes are not sent automatically: ask the supplier for a revised quote from their quote.",
      },
    ],
    blog: BLOG_POSTS.changes,
  },
  {
    path: "/platform/tasks-and-deadlines",
    name: "Task owners and deadlines",
    summary: "Every task has an owner, a due date and a status.",
    title: "Event Task Management with Owners and Deadlines — EvenX",
    description:
      "Give every event task an owner, a due date, a priority and a status. Link tasks to suppliers and run-of-show items, spot overdue work and keep approvals with the right person.",
    h1: "Event tasks with an owner, a deadline and a status",
    intro:
      "Every task in EvenX belongs to someone, has a due date and moves through a clear status. Overdue work is easy to find and lowers the event's health score, so it gets attention before it becomes a problem.",
    parent: PLATFORM,
    points: [
      {
        title: "Owners and due dates",
        body: "Assign one or more people from the event team, set a due date and a priority from Low to Urgent. People are notified in EvenX when a task is assigned to them.",
      },
      {
        title: "A status everyone understands",
        body: "Tasks move from Backlog to To do, In progress, Waiting for review and Done on the event's board.",
      },
      {
        title: "Linked to the work it affects",
        body: "Link a task to a supplier or to a run-of-show item, so the team can see what depends on it.",
      },
      {
        title: "Overdue work stands out",
        body: "Filter to overdue tasks. Overdue work lowers the event's health score on the home screen, and Eva includes it in her briefing.",
      },
    ],
    example: {
      title: "From brief to owned tasks in one afternoon",
      setup: "A product launch in six weeks. The team turns the plan into tasks and assigns each one.",
      steps: [
        {
          what: "Confirm the venue contract",
          owner: "Sam, event lead",
          due: "Friday this week, priority Urgent",
          told: "Sam is notified in EvenX, then sends the contract to the approver as an approval request.",
        },
        {
          what: "Brief the AV supplier on the stage plan",
          owner: "Leah, production",
          due: "Two weeks before the event, linked to the AV supplier",
          told: "Leah is notified. The task shows on the supplier's card in the event.",
        },
        {
          what: "Check the keynote run of show",
          owner: "Ola, programme",
          due: "Ten days before, linked to the keynote slot",
          told: "The run-of-show item shows the linked task. The slot's owner gets a reminder before it starts.",
        },
      ],
    },
    faqs: [
      {
        q: "Can a task have more than one owner?",
        a: "Yes. You can assign several people from the event team. Each of them is notified in EvenX when they are added.",
      },
      {
        q: "Does EvenX send overdue reminders by email?",
        a: "Not today. Overdue tasks are highlighted in EvenX, lower the event's health score and appear in Eva's briefing. Run-of-show activity owners get a reminder before their activity.",
      },
    ],
    blog: BLOG_POSTS.approvals,
  },
  {
    path: "/platform/multi-event-oversight",
    name: "Oversight across events",
    summary: "See which events are on track and which need you.",
    title: "Multi-Event Oversight for Event Teams — EvenX",
    description:
      "See every live event in one place with a health score, a list of what needs you, approvals waiting and Eva's briefing across all events. Roles and business units control who sees what.",
    h1: "See every event at once, and which ones need you",
    intro:
      "Teams running several events need to know where to look first. EvenX scores each live event and lists what is waiting on you, so a lead can spot trouble across the portfolio in a minute.",
    parent: PLATFORM,
    points: [
      {
        title: "A health score for every event",
        body: "Each live event is On track, Needs attention or At risk, based on overdue tasks, waiting approvals, quotes over budget, unconfirmed venue or catering, and missing budget or contingency.",
      },
      {
        title: "What needs you",
        body: "The home screen lists what is waiting on you. Approvers get their own home with the requests assigned to them.",
      },
      {
        title: "Eva's briefing across events",
        body: "Ask Eva for a briefing and she summarises every event from live workspace data: what changed, what is overdue and what is at risk.",
      },
      {
        title: "Roles and business units",
        body: "Organisation roles are Admin, BU Manager, Planner, Approver and Viewer. Events can be private, shared with a business unit or open to the whole organisation.",
      },
    ],
    example: {
      title: "A Monday check across four events",
      setup: "A head of events runs a conference, two client dinners and a team offsite in the same quarter.",
      steps: [
        {
          what: "Open the home screen",
          owner: "Head of events",
          due: "Monday morning",
          told: "The conference shows At risk: two overdue tasks and catering not confirmed.",
        },
        {
          what: "Reassign the overdue tasks",
          owner: "Conference planner",
          due: "By Tuesday",
          told: "New owners are notified in EvenX when they are added.",
        },
        {
          what: "Approve the offsite venue deposit",
          owner: "Finance approver",
          due: "This week",
          told: "The request is in the approver's Waiting for you list. The decision is recorded.",
        },
      ],
    },
    faqs: [
      {
        q: "Can different teams keep their events separate?",
        a: "Yes. Use business units and event visibility: an event can be private, visible to its business unit, or visible to the whole organisation.",
      },
      {
        q: "Can I belong to more than one organisation?",
        a: "Yes. You can be a member of several organisations and switch between them.",
      },
    ],
  },
  {
    path: "/platform/corporate-event-operations",
    name: "Corporate event operations",
    summary: "Plan, coordinate and deliver corporate events in one workspace.",
    title: "Corporate Event Operations Platform — EvenX",
    description:
      "EvenX brings corporate event operations into one workspace: tasks with owners, supplier quotes, budgets and approvals, guests and public registration, run of show and speakers, with Eva AI.",
    h1: "Corporate event operations, in one workspace",
    intro:
      "Corporate events involve many people, suppliers and sign-offs. EvenX keeps the operational side in one place, from the first brief to the day itself, so the team works from the same facts.",
    parent: PLATFORM,
    points: [
      {
        title: "Plan",
        body: "Start from a brief with Eva or from scratch. Set the budget, timeline and tasks, each task with an owner and a due date.",
      },
      {
        title: "Coordinate suppliers and spend",
        body: "Shortlist suppliers, request and review quotes, and route budget, supplier and contract decisions to a named approver.",
      },
      {
        title: "Manage guests and speakers",
        body: "Import guests from CSV, open a public registration page with an optional capacity limit, and schedule speakers on the run of show.",
      },
      {
        title: "Deliver on the day",
        body: "Run of show with owners for each activity and reminders before it starts. Eva flags clashes, capacity problems and changes that affect other work.",
      },
    ],
    example: {
      title: "A leadership offsite, end to end",
      setup: "A 120-person leadership offsite with a venue, caterer, AV and three external speakers.",
      steps: [
        {
          what: "Draft the plan from the brief",
          owner: "Event manager, with Eva",
          due: "Day 1",
          told: "Eva drafts the plan. The event manager checks it before anything is created.",
        },
        {
          what: "Quote and book the caterer",
          owner: "Planner",
          due: "Week 2",
          told: "The caterer replies in their supplier workspace. The spend goes to the approver.",
        },
        {
          what: "Confirm speakers' slots",
          owner: "Programme lead",
          due: "Week 3",
          told: "If a confirmed speaker's slot moves, they are emailed and asked to confirm the new time.",
        },
      ],
    },
    faqs: [
      {
        q: "Who is EvenX for?",
        a: "In-house corporate event teams and agencies who run events for their organisation or clients and need tasks, suppliers, budgets, approvals and guests in one place.",
      },
      {
        q: "Can guests register for an event publicly?",
        a: "Yes. Turn on a public registration link for the event. Anyone with the link can register and gets a confirmation email. You can set a capacity limit, and the page closes when it is full.",
      },
    ],
  },
  {
    path: "/eva/plan-from-a-brief",
    name: "Planning with Eva",
    summary: "Eva drafts the plan from your brief. Your team checks it.",
    title: "Plan an Event from a Brief with Eva AI — EvenX",
    description:
      "Describe your event and Eva drafts a plan: details, timeline, budget and tasks. Your team checks every part before anything is created, and Eva's later suggestions need a person's approval.",
    h1: "Plan an event from a brief, with Eva drafting and your team deciding",
    intro:
      "Describe the event in plain words. Eva drafts the plan, and your team reviews it before anything is created. After that, Eva watches the event and recommends changes, but nothing changes until a person approves it.",
    parent: { name: "Eva", path: "/eva" },
    points: [
      {
        title: "Describe it to Eva",
        body: "Write the brief as you would to a colleague: the audience, date, place, budget and goals. Eva turns it into a draft plan.",
      },
      {
        title: "Check and create",
        body: "The draft fills in the new-event steps. You go through each one and edit what you need before you create the event.",
      },
      {
        title: "Tasks from the plan",
        body: "Add the plan's tasks in one go, then give each task an owner and a due date.",
      },
      {
        title: "People approve, Eva recommends",
        body: "Eva raises alerts about clashes, speakers and venue capacity, and recommends what to do. Task changes and recommendations take effect only when someone approves them, and Eva doesn't send messages for you.",
      },
    ],
    example: {
      title: "From a five-line brief to a checked plan",
      setup: "\"Client dinner for 60 in Manchester on 12 March, budget £9,000, private room, three-course menu, short welcome speech.\"",
      steps: [
        {
          what: "Eva drafts the plan",
          owner: "Eva",
          due: "In a minute or two",
          told: "The draft appears in the new-event steps for the event manager to check.",
        },
        {
          what: "Check the draft and create the event",
          owner: "Event manager",
          due: "Same day",
          told: "Nothing is created until the event manager chooses to create it.",
        },
        {
          what: "Assign the tasks",
          owner: "Event manager",
          due: "Same day",
          told: "Each owner is notified in EvenX when they are assigned.",
        },
      ],
    },
    faqs: [
      {
        q: "Does Eva make changes on her own?",
        a: "No. Eva drafts and recommends. A person confirms task changes and approves or rejects her recommendations, and she doesn't send messages to guests or suppliers for you.",
      },
      {
        q: "Is Eva an extra cost?",
        a: "Eva is built into EvenX. See pricing for what each plan includes.",
        link: { label: "See pricing", href: "/pricing" },
      },
    ],
    blog: BLOG_POSTS.brief,
  },
];

export const featureByPath = (path: string) => {
  const f = FEATURES.find((x) => x.path === path);
  if (!f) throw new Error(`No feature page for ${path}`);
  return f;
};
