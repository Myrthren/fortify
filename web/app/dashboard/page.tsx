import { redirect } from "next/navigation";
import { dashboardSession as auth } from "@/lib/session-user";
import { db } from "@/lib/db";
import { getWorkspaceSnapshot } from "@/lib/workspace-activity";
import { WorkspaceMemberSync } from "@/components/workspace-member-sync";
import { GrowthDashboard } from "@/components/growth-dashboard";

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  const session = await auth();
  if (!session?.user) redirect("/login");
  const userId = (session.user as any).id as string;
  if (typeof userId !== "string" || !userId) redirect("/login");
  const user = await db.user.findUnique({ where: { id: userId }, include: { _count: { select: { businesses: true } } } });
  if (!user) redirect("/login");
  const days = (await searchParams).range === "7" ? 7 : 30;
  const now = new Date();
  const start = new Date(now);
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - days + 1);
  const snapshot = getWorkspaceSnapshot(userId);
  const chart = db.$queryRaw<{ day: string; count: number }[]>`
    SELECT to_char("createdAt", 'YYYY-MM-DD') AS day, count(*)::int AS count
    FROM "LeadStatus"
    WHERE "userId" = ${userId} AND "createdAt" >= ${start} AND "createdAt" <= ${now}
    GROUP BY 1
  `;
  const stages = db.leadStatus.groupBy({
    by: ["status"],
    where: { userId, status: { in: ["replied", "meeting-booked"] } },
    _count: true,
  });
  return <div className="relative min-h-screen"><WorkspaceMemberSync user={user} active="dashboard"/><GrowthDashboard days={days} start={start} chart={chart} stages={stages} tier={user.tier} snapshot={snapshot} hasBusiness={user._count.businesses > 0}/></div>;
}
