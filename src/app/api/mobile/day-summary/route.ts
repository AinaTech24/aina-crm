import { handleApiError } from "@/lib/api/error-handler";
/**
 * GET /api/mobile/day-summary?date=YYYY-MM-DD
 *
 * The app Home's "My day" card: counts for ONE India day (yesterday, today or
 * tomorrow — any date is accepted), in the viewer's scope (firm for owner /
 * ops / back office, the branch for a branch head, else their own work — the
 * same helpers as /api/dashboard/my-day, so the card agrees with the plan):
 *
 *   tasks.completed     tasks completed that day (completed_at)
 *   tasks.pending       open tasks due that day
 *   tasks.overdue       open tasks due before that day (today only; else null)
 *   meetings.scheduled  meetings set for that day, not cancelled
 *   meetings.completed  of those, completed
 *   meetings.due        of those, still open (not completed / cancelled)
 *   leads.new           leads created that day
 *   leads.followups     open leads whose next follow-up falls that day
 *   calls.logged        calls logged that day
 *
 * The day is the India day, whatever the database's own time zone is.
 */

import { NextRequest, NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { withTenant } from "@/db/client";
import { requireSession } from "@/lib/auth/session";
import { mobileFirmAccess, mobileOwnerScope, mobileTaskScope, mobileMeetingScope, mobileActivityScope } from "@/lib/mobile/access";
import { can } from "@/lib/auth/rbac";
import { worksOnSql } from "@/lib/tasks/collaborators-sql";

export const dynamic = "force-dynamic";

const FIRM_WIDE = ["owner", "back_office", "ops", "compliance", "branch_head"];

function indiaToday(): string {
  return new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 10);
}

export async function GET(req: NextRequest) {
  try {
    const session = await requireSession();
    const roles = session.roles ?? [];
    const uid = session.userId;
    const seesAll = session.mobile ? mobileFirmAccess(session) : roles.some((r) => FIRM_WIDE.includes(r)) || can(roles, "dashboard.view.owner", (session as any).permissions);

    const raw = req.nextUrl.searchParams.get("date");
    const today = indiaToday();
    const date = raw && /^\d{4}-\d{2}-\d{2}$/.test(raw) && !isNaN(new Date(raw).getTime()) ? raw : today;
    const isToday = date === today;

    const data = await withTenant(
      session.tenantId,
      async (tx) => {
        const one = async (q: any): Promise<number | null> => {
          try {
            const r = (await tx.execute(q)).rows as any[];
            const n = Number(r[0]?.n);
            return Number.isFinite(n) ? n : null;
          } catch {
            return null;
          }
        };
        const start = sql`((${date}::date)::timestamp AT TIME ZONE 'Asia/Kolkata')`;
        const end = sql`(((${date}::date + 1))::timestamp AT TIME ZONE 'Asia/Kolkata')`;
        const taskScope = session.mobile ? mobileTaskScope(session, "t") : sql`(${worksOnSql(uid, "t")} OR ${seesAll})`;
        const meetScope = seesAll ? sql`TRUE` : mobileMeetingScope(session, "m");
        const leadScope = session.mobile ? mobileOwnerScope(session, "l.owner_id") : seesAll ? sql`TRUE` : sql`l.owner_id = ${uid}::uuid`;
        const actScope = session.mobile ? mobileActivityScope(session, "a") : seesAll ? sql`TRUE` : sql`a.owner_user_id = ${uid}::uuid`;
        const OPEN_LEAD = sql`l.converted_at IS NULL AND (l.stage IS NULL OR l.stage NOT IN ('lost','not_interested','not_qualified','converted','won','won_lead'))
          AND l.lost_reason IS DISTINCT FROM '__deleted__'`;

        const [tasksCompleted, tasksPending, tasksOverdue, mScheduled, mCompleted, mDue, leadsNew, leadsFollowups, calls] = await Promise.all([
          one(sql`SELECT count(*) AS n FROM tasks t WHERE t.tenant_id = ${session.tenantId}::uuid AND t.deleted_at IS NULL
            AND t.status = 'completed' AND t.completed_at >= ${start} AND t.completed_at < ${end} AND ${taskScope}`),
          one(sql`SELECT count(*) AS n FROM tasks t WHERE t.tenant_id = ${session.tenantId}::uuid AND t.deleted_at IS NULL
            AND t.status IN ('open','in_progress','blocked') AND t.due_at >= ${start} AND t.due_at < ${end} AND ${taskScope}`),
          isToday
            ? one(sql`SELECT count(*) AS n FROM tasks t WHERE t.tenant_id = ${session.tenantId}::uuid AND t.deleted_at IS NULL
                AND t.status IN ('open','in_progress','blocked') AND t.due_at < ${start} AND ${taskScope}`)
            : Promise.resolve(null),
          one(sql`SELECT count(*) AS n FROM review_meetings m WHERE m.tenant_id = ${session.tenantId}::uuid
            AND m.status <> 'cancelled' AND m.meeting_date >= ${start} AND m.meeting_date < ${end} AND ${meetScope}`),
          one(sql`SELECT count(*) AS n FROM review_meetings m WHERE m.tenant_id = ${session.tenantId}::uuid
            AND m.status = 'completed' AND m.meeting_date >= ${start} AND m.meeting_date < ${end} AND ${meetScope}`),
          one(sql`SELECT count(*) AS n FROM review_meetings m WHERE m.tenant_id = ${session.tenantId}::uuid
            AND m.status NOT IN ('completed','cancelled') AND m.meeting_date >= ${start} AND m.meeting_date < ${end} AND ${meetScope}`),
          one(sql`SELECT count(*) AS n FROM leads l WHERE l.tenant_id = ${session.tenantId}::uuid
            AND l.lost_reason IS DISTINCT FROM '__deleted__' AND l.created_at >= ${start} AND l.created_at < ${end} AND ${leadScope}`),
          one(sql`SELECT count(*) AS n FROM leads l WHERE l.tenant_id = ${session.tenantId}::uuid AND ${OPEN_LEAD}
            AND l.next_follow_up_at >= ${start} AND l.next_follow_up_at < ${end} AND ${leadScope}`),
          one(sql`SELECT count(*) AS n FROM activities a WHERE a.tenant_id = ${session.tenantId}::uuid
            AND a.kind = 'call' AND a.occurred_at >= ${start} AND a.occurred_at < ${end} AND ${actScope}`),
        ]);

        return {
          tasks: { completed: tasksCompleted, pending: tasksPending, overdue: tasksOverdue },
          meetings: { scheduled: mScheduled, completed: mCompleted, due: mDue },
          leads: { new: leadsNew, followups: leadsFollowups },
          calls: { logged: calls },
        };
      },
      { userId: session.userId, branchId: session.branchId, roles: session.roles }
    );

    return NextResponse.json({ date, today, scope: seesAll ? "firm" : session.mobile && roles.includes("branch_head") ? "branch" : "me", ...data });
  } catch (err: any) {
    return handleApiError(err);
  }
}
