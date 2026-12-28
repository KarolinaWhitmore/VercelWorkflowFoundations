"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Order } from "@/lib/pizza";
import { OrderActionCard } from "@/components/order-action-card";

type Item = { order: Order; runId: string; updatedAt: string };

export function DriverList({
  title,
  empty,
  action,
  actionLabel,
  endpoint,
  orders,
}: {
  title: string;
  empty: string;
  action: string;
  actionLabel: string;
  endpoint: string;
  orders: Item[];
}) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    const id = setInterval(() => router.refresh(), 2000);
    return () => clearInterval(id);
  }, [router]);

  async function trigger(orderId: string) {
    setBusyId(orderId);
    await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId }),
    });
    setBusyId(null);
    router.refresh();
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-tight text-foreground dark:text-white">
          {title}
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          {orders.length}
        </span>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border/80 bg-muted/30 px-4 py-6 text-center text-sm text-muted-foreground dark:border-white/15 dark:bg-white/[0.01]">
          {empty}
        </div>
      ) : (
        <ul className="grid gap-3">
          {orders.map(({ order, runId }) => (
            <OrderActionCard
              key={`${action}-${order.id}`}
              order={order}
              runId={runId}
              subtitle={`${order.customerName} · ${order.address}`}
              busy={busyId === order.id}
              actionLabel={actionLabel}
              onAction={() => trigger(order.id)}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
