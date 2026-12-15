import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { Activity, ArrowRight, CalendarDays, Clock3, FileText, Radar, Users, Workflow } from "lucide-react";
import type { Tier } from "@prisma/client";
import type { WorkspaceSnapshot } from "@/lib/workspace-activity";
import { dashboardPriority } from "@/lib/dashboard-priority";
import { DashboardDirectory } from "./dashboard-directory";
import { GoalOnboarding } from "./goal-onboarding";
import { GettingStarted } from "./getting-started";

type ViewProps = {
  days: 7 | 30;
  start: Date;
  chart: Promise<{ day: string; count: number }[]>;
  stages: Promise<{ status: string; _count: number }[]>;
  snapshot: Promise<WorkspaceSnapshot>;
  tier: Tier;
  hasBusiness: boolean;
};
const date = new Intl.DateTimeFormat("en-GB", { month: "short", day: "numeric", timeZone: "UTC" });
const eventDate = new Intl.DateTimeFormat("en-GB", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" });
const format = new Intl.NumberFormat("en-GB");
const eventIcons = { lead: Users, workflow: Workflow, research: Radar, creation: FileText };

function PipelineChart({ days, start, rows }: { days: number; start: Date; rows: { day: string; count: number }[] }) {
  const counts = new Map(rows.map(row => [row.day, row.count]));
  let total = 0;
  const series = Array.from({ length: days }, (_, i) => {
    const day = new Date(start.getTime() + i * 86400000);
    total += counts.get(day.toISOString().slice(0, 10)) ?? 0;
    return { day, value: total };
  });
  const step = Math.max(1, Math.ceil(total / 4));
  const coordinates = series.map(({ value }, i) => `${1000 * i / (days - 1)},${200 - value / (step * 4) * 200}`).join(" ");
  return <figure className="growth-chart">
    <figcaption>Leads added <strong>{format.format(total)}</strong></figcaption>
    <div className="growth-chart-frame" role="img" aria-label={`Cumulative leads added over the last ${days} days: ${total}.`}>
      <div className="growth-axis" aria-hidden="true">{[4, 3, 2, 1, 0].map(i => <span key={i}>{format.format(i * step)}</span>)}</div>
      <div className="growth-plot">
        {total > 0 ? <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="growth-chart-shade" x2="0%" y2="100%"><stop stopColor="currentColor" stopOpacity=".19"/><stop offset="1" stopColor="currentColor" stopOpacity=".01"/></linearGradient></defs>
          <polygon points={`0,200 ${coordinates} 1000,200`} fill="url(#growth-chart-shade)"/>
          <polyline points={coordinates} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
        </svg> : <span>No leads added in this period.</span>}
      </div>
      <div className="growth-dates" aria-hidden="true">{[0, Math.floor(days / 2), days - 1].map(i => <time key={i} dateTime={series[i].day.toISOString()}>{date.format(series[i].day)}</time>)}</div>
    </div>
  </figure>;
}

async function DashboardPanels({ days, start, chart, stages, snapshot, tier }: ViewProps) {
  const [data, rows, pipelineStages] = await Promise.all([snapshot, chart, stages]);
  const { metrics } = data;
  const priority = dashboardPriority(data, tier);
  const actions = [
    ...data.attention.map(item => ({ ...item, icon: item.warning ? Workflow : Clock3 })),
    { id: "pipeline", title: "Review your pipeline", detail: `${metrics.openLeads} open prospects`, href: "/dashboard/pipeline?view=open", icon: Users },
    { id: "followups", title: "Follow up with prospects", detail: `${metrics.dueFollowUps} due today or overdue`, href: "/dashboard/pipeline?view=due", icon: Clock3 },
    { id: "competitors", title: "Check competitor changes", detail: `${metrics.competitorChanges} in the last 7 days`, href: "/dashboard/competitor-tracking", icon: Radar },
  ].slice(0, 3);
  const stageCount = (status: string) => pipelineStages.find(stage => stage.status === status)?._count ?? 0;
  return <>
    <div className="growth-panels">
      <section className="growth-panel growth-pipeline" aria-labelledby="growth-pipeline-title">
        <header><h2 id="growth-pipeline-title">Pipeline</h2>
          <dl aria-label="Current pipeline stages" className="growth-metrics">
            <div><dt>Open leads</dt><dd>{format.format(metrics.openLeads)}</dd></div>
            <div><dt>Replied</dt><dd>{format.format(stageCount("replied"))}</dd></div>
            <div><dt>Calls booked</dt><dd>{format.format(stageCount("meeting-booked"))}</dd></div>
          </dl>
        </header>
        <PipelineChart days={days} start={start} rows={rows}/>
      </section>
      <section className="growth-panel"><h2>Next actions</h2><ul>{actions.map(({ id, title, detail, href, icon: Icon }) => <li key={id}>
        <Link className="growth-row" href={href}><span className="growth-icon"><Icon size={19} aria-hidden="true"/></span><span className="growth-copy"><strong>{title}</strong><small>{detail}</small></span><span className="growth-arrow"><ArrowRight size={16} aria-hidden="true"/></span></Link>
      </li>)}</ul></section>
      <section className="growth-panel growth-activity"><header><h2>Recent activity</h2><Link href="/dashboard/activity">View all <ArrowRight size={14} aria-hidden="true"/></Link></header>
        {data.activity.length ? <ol>{data.activity.slice(0, 3).map(item => {
          const Icon = eventIcons[item.kind];
          return <li key={item.id}><Link className="growth-row" href={item.href}><span className="growth-icon"><Icon size={19} aria-hidden="true"/></span><span className="growth-copy"><strong>{item.title}</strong><small>{item.detail} · <time dateTime={item.at}>{eventDate.format(new Date(item.at))}</time></small></span><span className="growth-arrow"><ArrowRight size={16} aria-hidden="true"/></span></Link></li>;
        })}</ol> : <div className="growth-empty"><Activity size={21} aria-hidden="true"/><p>Saved leads and workspace activity will appear here.</p><Link href="#toolkit">Explore tools <ArrowRight size={14} aria-hidden="true"/></Link></div>}
      </section>
      <aside className="growth-panel growth-halo"><header><Image src="/halo-icon.png" alt="" width={26} height={26}/><h2>Halo</h2></header>
        <div className="growth-brief"><span>Workspace brief</span><h3>{priority.title}</h3><p>{priority.description}</p></div>
        <Link className="growth-brief-link" href={priority.href}>{priority.action}<ArrowRight size={17} aria-hidden="true"/></Link>
      </aside>
    </div>
    <details id="workspace-focus" className="home-goal-disclosure"><summary><span>Workspace focus</span></summary><GoalOnboarding initialGoal={data.goal} initialDismissed={data.dismissed} signals={data.signals} tier={tier}/></details>
    <div id="hook-generator" className="home-legacy-anchor"/>
    <DashboardDirectory tier={tier}/>
  </>;
}

export function GrowthDashboard(props: ViewProps) {
  return <main id="workspace-main" className="dashboard-home growth-dashboard">
    <header className="growth-heading"><h1>Overview</h1><nav aria-label="Pipeline date range"><CalendarDays size={17} aria-hidden="true"/><Link href="/dashboard?range=7" aria-current={props.days === 7 ? "true" : undefined} scroll={false}>Last 7 days</Link><Link href="/dashboard" aria-current={props.days === 30 ? "true" : undefined} scroll={false}>Last 30 days</Link></nav></header>
    {!props.hasBusiness && <section className="growth-setup"><span>Add your business to personalise your workspace.</span><Link href="/dashboard/setup">Set up a business <ArrowRight size={15} aria-hidden="true"/></Link></section>}
    <Suspense fallback={<div className="workspace-snapshot-loading" role="status"><p>Loading your workspace…</p><div className="workspace-skeleton workspace-skeleton-content" aria-hidden="true"/></div>}>
      <DashboardPanels {...props}/>
    </Suspense>
    <details className="home-account-help"><summary>Account setup &amp; Discord</summary><GettingStarted tier={props.tier}/></details>
  </main>;
}
