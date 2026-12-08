import {
  Sparkles, Send, ClipboardCheck, Radar, TrendingUp, Search, Lightbulb, BarChart3,
  ShoppingBag, LineChart, Clapperboard, Dna, MapPin, Eye, Workflow, Zap, Activity,
  Handshake, AtSign, Target, PackageOpen, Layers, FlaskConical, Building2, Globe2, type LucideIcon,
} from "lucide-react";
import type { Tier } from "@prisma/client";

// Single source of truth for the dashboard tool inventory. The nav, the hub
// tab bars and the dashboard home grid all read from here, so a tool's tier,
// label and availability only ever change in one place.

export type MinTier = "PRO" | "ELITE" | "APEX";

export type ActiveKey =
  | "dashboard" | "voice" | "outreach" | "audit" | "trends" | "competitors"
  | "matchmaking" | "inspiration" | "leads" | "ads" | "analytics" | "shopify"
  | "revenue" | "virality" | "dna" | "members" | "deals" | "pods"
  | "forums" | "messages" | "connections" | "notifications" | "profile"
  | "settings" | "support" | "credits" | "recon" | "competitor-watch"
  | "workflows" | "advisor" | "outbound" | "lead-extractor" | "lead-pack" | "pipeline" | "activity" | "plans" | "research-lab" | "story" | "setup" | "missions" | "site-pulse";

export type HubKey = "leads" | "competitors" | "insights";

export type Tool = {
  key: ActiveKey;
  href: string;
  label: string;
  /** Shorter label used inside a hub's tab bar. */
  tabLabel?: string;
  desc: string;
  icon: LucideIcon;
  minTier?: MinTier;
  /** Built but not available yet; shown with a "Soon" marker, never as usable. */
  soon?: boolean;
  hub?: HubKey;
};

// Outbound sends from a mailbox that is not connected yet. Flip this on (build
// time, so server and client agree) once sending is live.
const OUTBOUND_LIVE = process.env.NEXT_PUBLIC_OUTBOUND_ENABLED === "true";

export const TOOLS: Record<Exclude<ActiveKey, "dashboard" | "activity" | "members" | "deals" | "pods" | "forums" | "messages" | "connections" | "notifications" | "profile" | "settings" | "support" | "credits">, Tool> = {
  missions: { key: "missions", href: "/dashboard/missions", label: "Growth Goal", desc: "Set a goal, approve prospects and track outcomes", icon: Target, minTier: "PRO" },
  setup: { key: "setup", href: "/dashboard/setup", label: "Business Profile", desc: "Configure the context, outcome and operating path", icon: Building2, minTier: "PRO" },
  "research-lab": { key: "research-lab", href: "/dashboard/research-lab", label: "Simulation Lab", desc: "Run a small research institute with six autonomous agents", icon: FlaskConical },
  plans: { key: "plans", href: "/dashboard/plans", label: "Plans", desc: "Map future goals, decisions and connected procedures", icon: Layers },
  pipeline: { key: "pipeline", href: "/dashboard/pipeline", label: "Lead Pipeline", desc: "Research, drafts and follow-ups for every prospect", icon: Target, hub: "leads" },
  voice:            { key: "voice", href: "/dashboard/voice", label: "Writing Voice", desc: "Train AI on your tone of voice", icon: Sparkles, minTier: "PRO" },
  inspiration:      { key: "inspiration", href: "/dashboard/content?view=research", label: "Find a content idea", desc: "Signal Atlas: collect evidence and build a brief", icon: Lightbulb, minTier: "PRO" },
  story:            { key: "story", href: "/dashboard/content?view=story", label: "Build a video or post", desc: "Story Forge: write, compare and approve a script", icon: Clapperboard },
  virality:         { key: "virality", href: "/dashboard/content?view=test", label: "Review my content", desc: "Test Track: inspect videos and record real outcomes", icon: Clapperboard, minTier: "ELITE" },

  "lead-extractor": { key: "lead-extractor", href: "/dashboard/lead-extractor", label: "Social Prospects", tabLabel: "Social leads", desc: "Contacts from TikTok and Instagram profiles", icon: AtSign, minTier: "PRO", hub: "leads" },
  "lead-pack":      { key: "lead-pack", href: "/dashboard/lead-pack", label: "Weekly Prospects", tabLabel: "Weekly pack", desc: "New local leads with drafts, every Monday", icon: PackageOpen, minTier: "ELITE", hub: "leads" },
  recon:            { key: "recon", href: "/dashboard/recon", label: "Local Prospects", tabLabel: "Local leads", desc: "Local businesses from Google Maps", icon: MapPin, minTier: "ELITE", hub: "leads" },
  leads:            { key: "leads", href: "/dashboard/leads", label: "Prospect Scoring", tabLabel: "Lead scoring", desc: "Score prospects against your ideal customer", icon: Target, minTier: "PRO", hub: "leads" },
  outreach:         { key: "outreach", href: "/dashboard/outreach", label: "Outreach Drafts", tabLabel: "Outreach", desc: "Messages in your voice that get replies", icon: Send, hub: "leads" },
  outbound:         { key: "outbound", href: "/dashboard/outbound", label: "Outbound Engine", tabLabel: "Autopilot", desc: "Finds, researches and emails leads for you", icon: Zap, minTier: "ELITE", soon: !OUTBOUND_LIVE, hub: "leads" },

  audit:            { key: "audit", href: "/dashboard/audit", label: "Landing Page Review", desc: "Score and fix any landing page", icon: ClipboardCheck, minTier: "PRO" },
  "site-pulse":    { key: "site-pulse", href: "/dashboard/site-pulse", label: "Website Pulse", desc: "Public website, domain and search-readiness checks", icon: Globe2, minTier: "PRO" },
  trends:           { key: "trends", href: "/dashboard/trends", label: "Trend Radar", desc: "Track topics across the web", icon: TrendingUp },
  competitors:      { key: "competitors", href: "/dashboard/competitors", label: "Competitor Research", tabLabel: "Scanner", desc: "Intel reports on rivals", icon: Radar, minTier: "PRO", hub: "competitors" },
  "competitor-watch": { key: "competitor-watch", href: "/dashboard/competitor-tracking", label: "Competitor Alerts", tabLabel: "Watch", desc: "Get alerted when their pages change", icon: Eye, minTier: "ELITE", hub: "competitors" },

  revenue:          { key: "revenue", href: "/dashboard/revenue", label: "Revenue", desc: "MRR, subscriptions and charges", icon: LineChart, minTier: "PRO", hub: "insights" },
  shopify:          { key: "shopify", href: "/dashboard/shopify", label: "Shopify", desc: "Orders, products and stock", icon: ShoppingBag, minTier: "PRO", hub: "insights" },
  ads:              { key: "ads", href: "/dashboard/ads", label: "Meta Ads", desc: "Campaign performance and ad intel", icon: BarChart3, minTier: "PRO", hub: "insights" },
  analytics:        { key: "analytics", href: "/dashboard/analytics", label: "Analytics", desc: "GA4 and Search Console", icon: Activity, minTier: "PRO", soon: true, hub: "insights" },
  dna:              { key: "dna", href: "/dashboard/company-dna", label: "Business Context", desc: "The context every tool works from", icon: Dna, minTier: "PRO" },

  workflows:        { key: "workflows", href: "/dashboard/workflows", label: "Workflows", desc: "Multi-step AI automations", icon: Workflow, minTier: "ELITE" },
  advisor:          { key: "advisor", href: "/dashboard/decisions", label: "Next Move", desc: "Decision Room: compare options and create a plan", icon: Zap, minTier: "APEX" },
  matchmaking:      { key: "matchmaking", href: "/dashboard/matchmaking", label: "AI Matchmaking", desc: "Members worth talking to", icon: Handshake, minTier: "PRO" },
};

export const HUBS: Record<HubKey, { label: string; desc: string; icon: LucideIcon; tabs: ActiveKey[] }> = {
  leads:       { label: "Leads & Outreach", desc: "Find leads, score them, write to them", icon: Search, tabs: ["pipeline", "lead-extractor", "recon", "lead-pack", "leads", "outreach", "outbound"] },
  competitors: { label: "Competitors", desc: "Scan rivals and watch for changes", icon: Radar, tabs: ["competitors", "competitor-watch"] },
  insights:    { label: "Business Insights", desc: "Revenue, Shopify, ads and analytics", icon: LineChart, tabs: ["revenue", "shopify", "ads", "analytics"] },
};

export function tool(key: ActiveKey): Tool | undefined {
  return (TOOLS as Record<string, Tool>)[key];
}

export function workspaceActiveKey(pathname: string, view: string | null): ActiveKey {
  if (pathname === "/dashboard/content") return view === "research" ? "inspiration" : view === "test" ? "virality" : "story";
  if (pathname.startsWith("/dashboard/decisions")) return "advisor";
  const match = Object.values(TOOLS).find(item => pathname === item.href.split("?")[0] || pathname.startsWith(`${item.href.split("?")[0]}/`));
  if (match) return match.key;
  return (pathname.split("/")[2] || "dashboard") as ActiveKey;
}

const RANK: Record<Tier, number> = { FREE: 0, PRO: 1, ELITE: 2, APEX: 3 };

export function isLocked(minTier: MinTier | undefined, tier: Tier): boolean {
  return !!minTier && RANK[tier] < RANK[minTier];
}

/** The lowest tier that opens at least one usable tab in a hub. */
export function hubMinTier(hub: HubKey): MinTier | undefined {
  const tiers = HUBS[hub].tabs.map((k) => tool(k)).filter((t) => t && !t.soon).map((t) => t!.minTier);
  if (tiers.some((t) => !t)) return undefined;
  return tiers.sort((a, b) => RANK[a!] - RANK[b!])[0];
}

/** A hub's entry point: its first tab the user can open, else its first tab. */
export function hubHref(hub: HubKey, tier: Tier): string {
  const tabs = HUBS[hub].tabs.map((k) => tool(k)!);
  return (tabs.find((t) => !t.soon && !isLocked(t.minTier, tier)) ?? tabs[0]).href;
}

// Nav entries: either a single tool or a hub that stands in for several.
export type NavEntry = { kind: "tool"; key: ActiveKey } | { kind: "hub"; hub: HubKey };

export const NAV_GROUPS: { heading: string; entries: NavEntry[] }[] = [
  { heading: "Content",    entries: [{ kind: "tool", key: "inspiration" }, { kind: "tool", key: "story" }, { kind: "tool", key: "virality" }, { kind: "tool", key: "voice" }] },
  { heading: "Growth",     entries: [{ kind: "tool", key: "missions" }, { kind: "hub", hub: "leads" }, { kind: "tool", key: "audit" }, { kind: "tool", key: "site-pulse" }] },
  { heading: "Research",   entries: [{ kind: "tool", key: "research-lab" }, { kind: "tool", key: "trends" }, { kind: "hub", hub: "competitors" }] },
  { heading: "Business",   entries: [{ kind: "tool", key: "setup" }, { kind: "tool", key: "plans" }, { kind: "tool", key: "advisor" }, { kind: "hub", hub: "insights" }, { kind: "tool", key: "dna" }] },
  { heading: "Automation", entries: [{ kind: "tool", key: "workflows" }] },
];

export function entryKeys(e: NavEntry): ActiveKey[] {
  return e.kind === "hub" ? HUBS[e.hub].tabs : [e.key];
}
