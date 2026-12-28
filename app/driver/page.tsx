import { listOrdersByStatus } from "@/lib/orders-store";
import { DriverList } from "./list";

export const dynamic = "force-dynamic";

export default function DriverPage() {
  const awaitingPickup = listOrdersByStatus("ready-for-pickup");
  const inFlight = listOrdersByStatus("out-for-delivery");

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#0d17d5] dark:text-[#3172FF]">
            Ops · Driver
          </p>
          <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted-foreground dark:border-white/15">
            {awaitingPickup.length + inFlight.length} active
          </span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground dark:text-white">
          Driver ops
        </h1>
        <p className="text-sm text-muted-foreground">
          Claim orders from the kitchen rack and confirm handoff at the door.
        </p>
      </header>

      <DriverList
        title="Ready for pickup"
        empty="Nothing to grab yet."
        action="pickup"
        actionLabel="Pick up"
        endpoint="/api/driver/pickup"
        orders={awaitingPickup}
      />

      <DriverList
        title="Out for delivery"
        empty="Nothing in transit."
        action="delivered"
        actionLabel="Mark delivered"
        endpoint="/api/driver/delivered"
        orders={inFlight}
      />
    </div>
  );
}
