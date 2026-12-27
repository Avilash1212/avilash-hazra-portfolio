import type { Evaluation } from "@/lib/types";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: Evaluation["status"] }) {
  return <span className={cn("rounded-md px-2 py-0.5 text-[0.8125rem] font-medium", status === "Completed" ? "bg-accent-soft text-accent-strong" : "bg-surface text-ink ring-1 ring-inset ring-line")}>{status}</span>;
}
