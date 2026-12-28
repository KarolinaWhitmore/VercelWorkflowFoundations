import { listOrdersByStatus } from "@/lib/orders-store";
import { KitchenList } from "./list";

export const dynamic = "force-dynamic";

export default function KitchenPage() {
  const waiting = listOrdersByStatus("in-the-kitchen");

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#0d17d5] dark:text-[#3172FF]">
            Ops · Kitchen
          </p>
          <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted-foreground dark:border-white/15">
            {waiting.length} waiting
          </span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground dark:text-white">
          Kitchen ops
        </h1>
        <p className="text-sm text-muted-foreground">
          {waiting.length === 0
            ? "No pizzas in the oven. Sal is taking a nap."
            : `${waiting.length} pizza${waiting.length === 1 ? "" : "s"} in the oven.`}
        </p>
      </header>

      <KitchenList orders={waiting} />
    </div>
  );
}
