/** Tasks → "By team member": each person's task count on this tab; a click lists theirs (lib/tasks/team-strip.ts). */

import Link from "next/link";
import { Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { teamChipHref, type TeamChip } from "@/lib/tasks/team-strip";
import { cn } from "@/lib/utils";

export function TeamTaskStrip({
  chips,
  selected,
  params,
}: {
  chips: TeamChip[];
  /** The ids the list is narrowed to (the Assignee filter). */
  selected: string[];
  /** The page's URL params, kept by every button. */
  params: Record<string, string | undefined>;
}) {
  if (!chips.length) return null;
  return (
    <Card className="p-3 sm:p-4">
      <section aria-label="Tasks by team member" className="space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
            <Users className="size-4" aria-hidden /> By team member
          </h2>
          {selected.length > 0 && (
            <Link href={teamChipHref(params, null)} scroll={false} className="inline-flex min-h-6 items-center text-sm font-medium text-primary hover:underline">
              Show everyone
            </Link>
          )}
        </div>
        <ul className="flex flex-wrap gap-2">
          {chips.map((c) => {
            const on = selected.includes(c.id);
            return (
              <li key={c.id}>
                <Link
                  href={teamChipHref(params, c.id)}
                  scroll={false}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "inline-flex min-h-8 items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition-colors",
                    on ? "border-primary bg-primary/10 text-foreground" : "border-border hover:bg-secondary/60",
                    !on && c.count === 0 && "text-muted-foreground",
                  )}
                >
                  <span>{c.name}{c.former ? " (inactive)" : ""}</span>
                  <span className={cn("tabular-nums", c.count > 0 && "font-semibold")}>{c.count.toLocaleString("en-IN")}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </Card>
  );
}
