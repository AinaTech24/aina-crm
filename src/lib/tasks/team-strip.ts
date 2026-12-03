/**
 * Tasks → "By team member" (2026-12-03, Akshar Invest): a button per team member
 * with how many tasks they have on the tab being shown; a click lists theirs.
 *
 * Two gates, both needed: the firm's `taskTeamStrip` feature flag (Aina Admin →
 * the firm → Feature flags) and the viewer being an Owner / Admin.
 *
 * A count is taken over exactly what the list shows (tab, search and filters),
 * the Assignee filter aside — so a button's number is the number of rows its
 * click lists. Like that filter, it follows the assignee alone, not
 * collaborators (lib/tasks/collaborators.ts).
 */

import { loadTenantLicense } from "@/lib/auth/license";

export const TASK_TEAM_STRIP_FLAG = "taskTeamStrip";

type SessionLike = { tenantId: string; roles: string[] };

export async function teamStripEnabled(session: SessionLike): Promise<boolean> {
  // The Owner / Admin only — not a branch head, nor anyone granted "view all tasks".
  if (!session.roles.includes("owner")) return false;
  const license = await loadTenantLicense(session.tenantId, session.roles);
  return license.featureFlags?.[TASK_TEAM_STRIP_FLAG] === true;
}

export type TeamPerson = { id: string; name: string | null; status: string | null; roles: string[] | null };
export type TeamChip = { id: string; name: string; count: number; former: boolean };

/**
 * One button per active team member, those with nothing included. Someone no
 * longer active appears only while the tab still holds tasks of theirs, so the
 * owner can find them. Most tasks first, then by name.
 */
export function teamChips(people: TeamPerson[], counts: ReadonlyMap<string, number>): TeamChip[] {
  return people
    .filter((p) => !(p.roles?.length === 1 && p.roles[0] === "investor"))
    .map((p) => ({ id: p.id, name: p.name?.trim() || "—", count: counts.get(p.id) ?? 0, former: p.status !== "active" }))
    .filter((c) => !c.former || c.count > 0)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "en-IN"));
}

/**
 * Where a button goes: the same page and filters, listing that person only —
 * or, when they are already the only one listed, everybody again (`id` null
 * does that too). The page number and any "open this task" param are dropped.
 */
export function teamChipHref(params: Record<string, string | undefined>, id: string | null): string {
  const next = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value && !["assignee", "page", "task", "focus"].includes(key)) next.set(key, value);
  }
  if (id && params.assignee !== id) next.set("assignee", id);
  const qs = next.toString();
  return qs ? `/dashboard/tasks?${qs}` : "/dashboard/tasks";
}
