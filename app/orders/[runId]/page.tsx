import { getOrderByRunId } from "@/lib/orders-store";
import { STATUS_LABEL, type OrderStatus } from "@/lib/pizza";
import { notFound } from "next/navigation";
import { OrderStatusRefresher } from "./refresher";

const HAPPY_PATH_STEPS: OrderStatus[] = [
  "placed",
  "charged",
  "confirmed",
  "in-the-kitchen",
  "ready-for-pickup",
  "out-for-delivery",
  "delivered",
  "review-sent",
];

function statusBadgeClasses(status: OrderStatus): string {
  if (status === "failed") {
    return "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400";
  }
  if (status === "escalated") {
    return "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400";
  }
  if (status === "delivered" || status === "review-sent") {
    return "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
  }
  return "border-[#0d17d5]/30 bg-[#0d17d5]/10 text-[#0d17d5] dark:border-[#3172FF]/30 dark:bg-[#3172FF]/10 dark:text-[#3172FF]";
}

export default async function OrderStatusPage({
  params,
}: {
  params: Promise<{ runId: string }>;
}) {
  const { runId } = await params;
  const entry = getOrderByRunId(runId);

  if (!entry) {
    notFound();
  }

  const { order, status } = entry;
  const currentIdx = HAPPY_PATH_STEPS.indexOf(status);

  return (
    <div className="space-y-8">
      <OrderStatusRefresher />

      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${statusBadgeClasses(status)}`}
          >
            {STATUS_LABEL[status]}
          </span>
          <span className="rounded-md border border-border bg-muted/40 px-2 py-0.5 font-mono text-xs text-muted-foreground dark:border-white/15 dark:bg-white/[0.03]">
            {runId.slice(0, 14)}…
          </span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-foreground dark:text-white">
          {STATUS_LABEL[status]}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Thanks {order.customerName}. Your {order.size} {order.pizza} (
          {order.crust} crust) is tracked for delivery to {order.address}.
        </p>
      </header>

      {currentIdx >= 0 && (
        <div
          aria-label="Order progress"
          className="flex items-start gap-2.5 overflow-x-auto pb-1"
        >
          {HAPPY_PATH_STEPS.map((step, idx) => {
            const reached = idx <= currentIdx;
            return (
              <div key={step} className="min-w-fit flex-1 space-y-1.5">
                <div
                  className={`h-1.5 rounded-full transition-colors ${
                    reached
                      ? "bg-[#0d17d5] dark:bg-[#3172FF]"
                      : "bg-border dark:bg-white/15"
                  }`}
                />
                <p
                  className={`whitespace-nowrap font-mono text-[10px] ${
                    reached
                      ? "text-foreground dark:text-white/90"
                      : "text-muted-foreground"
                  }`}
                >
                  {step}
                </p>
              </div>
            );
          })}
        </div>
      )}

      <div className="rounded-xl border border-border bg-card dark:border-white/15 dark:bg-white/[0.02]">
        <div className="border-b border-border px-6 py-4 dark:border-white/15">
          <h2 className="text-sm font-semibold tracking-tight text-foreground dark:text-white">
            Order details
          </h2>
        </div>
        <dl className="divide-y divide-border px-6 text-sm dark:divide-white/10">
          <DetailRow label="Pizza" value={order.pizza} />
          <DetailRow label="Size" value={order.size} capitalize />
          <DetailRow label="Crust" value={order.crust} capitalize />
          <DetailRow label="Card" value={`•••• ${order.cardLast4}`} mono />
        </dl>
      </div>

      <p className="font-mono text-xs text-muted-foreground">
        Open the Workflow dashboard to inspect step logs, sleeps, and hooks.
      </p>
    </div>
  );
}

function DetailRow({
  label,
  value,
  capitalize = false,
  mono = false,
}: {
  label: string;
  value: string;
  capitalize?: boolean;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd
        className={`text-foreground dark:text-white ${capitalize ? "capitalize" : ""} ${
          mono ? "font-mono text-xs" : ""
        }`}
      >
        {value}
      </dd>
    </div>
  );
}
