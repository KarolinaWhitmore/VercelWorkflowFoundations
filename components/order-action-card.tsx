import type { Order } from "@/lib/pizza";
import { primaryButtonCls } from "@/components/form-controls";

/** Shared Vercel-styled ops row card used by Kitchen and Driver lists. */
export function OrderActionCard({
  order,
  runId,
  subtitle,
  busy,
  actionLabel,
  onAction,
}: {
  order: Order;
  runId: string;
  subtitle: string;
  busy: boolean;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <li className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/25 dark:border-white/15 dark:bg-white/[0.02] dark:hover:border-white/30 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <p className="font-semibold capitalize text-foreground dark:text-white">
            {order.size} {order.pizza}
          </p>
          <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground dark:border-white/15">
            {runId.slice(0, 10)}…
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <button
        onClick={onAction}
        disabled={busy}
        className={`${primaryButtonCls} shrink-0`}
      >
        {busy ? "Sending..." : actionLabel}
      </button>
    </li>
  );
}
