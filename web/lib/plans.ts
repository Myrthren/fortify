// Public plan cards, shared by /pricing and /whop. Limits behind these lines
// live in lib/tiers.ts; keep the wording in step with it.
export type PaidKey = "pro" | "elite" | "apex";
export type PlanKey = "free" | PaidKey;

export type Plan = {
  key: PlanKey;
  name: string;
  price: string;
  blurb: string;
  highlight?: boolean;
  highlights: string[];
};

export const PLANS: Plan[] = [
  {
    key: "free",
    name: "Free",
    price: "£0",
    blurb: "See how Fortify works for your business.",
    highlights: [
      "100 starter credits",
      "10 outreach messages a month",
      "5 Trend Radar topics",
      "Forums, member directory and deal board",
    ],
  },
  {
    key: "pro",
    name: "Start",
    price: "£24",
    blurb: "Build your foundation and find your first prospects.",
    highlights: [
      "500 credits a month",
      "Business profile and AI writing in your voice",
      "A growth goal with prospect review and progress",
      "Social prospects, lead scoring and 50 outreach drafts",
      "Research on up to 3 competitors",
    ],
  },
  {
    key: "elite",
    name: "Grow",
    price: "£69",
    blurb: "Find new prospects and run a repeatable outreach routine.",
    highlight: true,
    highlights: [
      "1,500 credits a month",
      "15 new local prospects with draft emails each week",
      "Local prospect search, workflows and competitor alerts",
      "Unlimited outreach drafts, audits and trend topics",
    ],
  },
  {
    key: "apex",
    name: "Scale",
    price: "£149",
    blurb: "More capacity and a clearer view of your next move.",
    highlights: [
      "5,000 credits a month",
      "Monthly growth brief based on your activity",
      "25 weekly prospects and decision planning",
      "Unlimited voices, competitors and workflows",
    ],
  },
];

export const PAID_PLANS = PLANS.filter((p): p is Plan & { key: PaidKey } => p.key !== "free");
