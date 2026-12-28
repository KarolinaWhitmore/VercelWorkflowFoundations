"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MENU, type PizzaName, type Size, type Crust } from "@/lib/pizza";
import {
  inputCls,
  primaryButtonCls,
  SelectControl,
} from "@/components/form-controls";

export default function OrderPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const body = {
      customerName: String(form.get("customerName") ?? ""),
      email: String(form.get("email") ?? ""),
      pizza: String(form.get("pizza")) as PizzaName,
      size: String(form.get("size")) as Size,
      crust: String(form.get("crust")) as Crust,
      address: String(form.get("address") ?? ""),
      cardLast4: String(form.get("cardLast4") ?? ""),
    };

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      setError("Couldn't place your order. Try again.");
      setSubmitting(false);
      return;
    }

    const { runId } = (await res.json()) as { runId: string };
    router.push(`/orders/${runId}`);
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground dark:text-white">
          Order a pizza
        </h1>
      </header>

      <form
        onSubmit={onSubmit}
        className="grid gap-5 rounded-xl border border-border bg-card p-6 shadow-sm dark:border-white/15 dark:bg-white/[0.02]"
      >
        <Field label="Your name">
          <input
            name="customerName"
            required
            defaultValue="Marge Pepperoni"
            className={inputCls}
          />
        </Field>

        <Field label="Email">
          <input
            name="email"
            type="email"
            required
            placeholder="marge@example.com"
            className={inputCls}
          />
        </Field>

        <Field label="Pizza">
          <SelectControl name="pizza" required defaultValue="Sal's Special">
            {MENU.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name} (${p.price})
              </option>
            ))}
          </SelectControl>
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Size">
            <SelectControl name="size" defaultValue="large">
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </SelectControl>
          </Field>
          <Field label="Crust">
            <SelectControl name="crust" defaultValue="thin">
              <option value="thin">Thin</option>
              <option value="thick">Thick</option>
            </SelectControl>
          </Field>
        </div>

        <Field label="Delivery address">
          <input
            name="address"
            required
            defaultValue="123 Sourdough Lane"
            className={inputCls}
          />
        </Field>

        <Field
          label="Card last 4"
          hint="Use 0000 to simulate a declined card (FatalError)"
        >
          <input
            name="cardLast4"
            required
            defaultValue="4242"
            maxLength={4}
            pattern="[0-9]{4}"
            className={`${inputCls} font-mono`}
          />
        </Field>

        {error && (
          <div className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className={`${primaryButtonCls} mt-1 w-full`}
        >
          {submitting ? "Placing order..." : "Place order"}
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-1.5 text-sm font-medium text-foreground dark:text-white/90">
      <div className="flex items-baseline justify-between gap-2">
        <span>{label}</span>
        {hint && (
          <span className="font-mono text-[11px] font-normal text-muted-foreground">
            {hint}
          </span>
        )}
      </div>
      {children}
    </label>
  );
}
