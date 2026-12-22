// Where the website sends vendors: the vendor workspace on its own address.
// One place to change them if the vendor address moves.
export const VENDOR_SIGN_IN_URL = "https://vendor.evenx.co.uk/login";
export const VENDOR_REGISTER_URL = "https://vendor.evenx.co.uk/signup";

// The blog's permanent home page, so new posts stay one click from every page.
export const BLOG_URL = "https://blog.evenx.co.uk/";

// Blog posts linked from the product sections they explain (EVE-111).
export const BLOG_POSTS = {
  approvals: {
    title: "How to automate event planning tasks while keeping approvals in human hands",
    href: "https://blog.evenx.co.uk/post/how-to-automate-event-planning-tasks-while-keeping-approvals-in-human-hands",
  },
  brief: {
    title: "How to write an event brief with AI, with a prompt you can copy",
    href: "https://blog.evenx.co.uk/post/how-to-write-an-event-brief-with-ai-with-a-prompt-you-can-copy",
  },
  changes: {
    title: "AI event operations assistant for attendee workflows",
    href: "https://blog.evenx.co.uk/post/ai-event-operations-assistant-for-attendee-workflows",
  },
} as const;
