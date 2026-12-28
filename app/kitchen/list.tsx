"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Order } from "@/lib/pizza";
import { OrderActionCard } from "@/components/order-action-card";

type Item = { order: Order; runId: string; updatedAt: string };

export function KitchenList({ orders }: { orders: Item[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    const id = setInterval(() => router.refresh(), 2000);
    return () => clearInterval(id);
  }, [router]);

  async function markReady(orderId: string) {
    setBusyId(orderId);
    await fetch("/api/kitchen/ready", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId }),
    });
    setBusyId(null);
    router.refresh();
  }

  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border/80 bg-muted/30 p-8 text-center text-sm text-muted-foreground dark:border-white/15 dark:bg-white/[0.01]">
        Waiting for new orders from the workflow queue.
      </div>
    );
  }

  return (
    <ul className="grid gap-3">
      {orders.map(({ order, runId }) => (
        <OrderActionCard
          key={order.id}
          order={order}
          runId={runId}
          subtitle={`${order.customerName} · ${order.crust} crust`}
          busy={busyId === order.id}
          actionLabel="Mark ready"
          onAction={() => markReady(order.id)}
        />
      ))}
    </ul>
  );
}
