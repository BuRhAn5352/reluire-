import { Minus, Plus } from "lucide-react";

export function QuantitySelector({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  return (
    <div className="inline-flex items-center rounded-full border border-border bg-background" role="group" aria-label={`Quantity for ${label}`}>
      <button type="button" onClick={() => onChange(Math.max(1, value - 1))} className="grid h-10 w-10 place-items-center rounded-full text-primary hover:bg-ice" aria-label="Decrease quantity">
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-8 text-center text-sm font-semibold tabular-nums text-primary" aria-live="polite">{value}</span>
      <button type="button" onClick={() => onChange(Math.min(99, value + 1))} className="grid h-10 w-10 place-items-center rounded-full text-primary hover:bg-ice" aria-label="Increase quantity">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
