import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { emi } from "@/lib/assistant";
import { openEnquiry } from "@/lib/events";
import { btn } from "@/components/site/kit";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

function Range({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
  display: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <span className="flex items-baseline justify-between">
        <span className="text-sm font-semibold text-muted-foreground">{label}</span>
        <span className="font-display text-lg font-semibold text-foreground">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-muted accent-[#0052d9]"
        style={{ background: `linear-gradient(to right, #0052d9 ${pct}%, #eef2f8 ${pct}%)` }}
      />
    </label>
  );
}

/** EMI calculator. `priceLakh` pre-fills the vehicle price on vehicle pages. */
export function EmiCalculator({
  priceLakh,
  vehicle,
  className,
}: {
  priceLakh?: number | null;
  vehicle?: string;
  className?: string;
}) {
  const [price, setPrice] = useState(Math.round((priceLakh ?? 12) * 100000));
  const [downPct, setDownPct] = useState(15);
  const [rate, setRate] = useState(11);
  const [months, setMonths] = useState(60);
  const loan = price * (1 - downPct / 100);
  const monthly = useMemo(() => emi(loan, rate, months), [loan, rate, months]);
  const total = monthly * months;
  const interest = total - loan;
  const interestPct = total > 0 ? (interest / total) * 100 : 0;

  return (
    <div
      className={cn(
        "grid overflow-hidden rounded-[2rem] border border-border bg-white shadow-soft lg:grid-cols-[1.2fr_1fr]",
        className,
      )}
    >
      <div className="space-y-7 p-7 md:p-10">
        <Range
          label="Vehicle price (ex-showroom)"
          value={price}
          min={500000}
          max={8000000}
          step={10000}
          onChange={setPrice}
          display={inr(price)}
        />
        <Range
          label="Down payment"
          value={downPct}
          min={5}
          max={60}
          step={1}
          onChange={setDownPct}
          display={`${downPct}% · ${inr(price * (downPct / 100))}`}
        />
        <Range
          label="Interest rate (p.a.)"
          value={rate}
          min={7}
          max={20}
          step={0.25}
          onChange={setRate}
          display={`${rate}%`}
        />
        <Range
          label="Tenure"
          value={months}
          min={12}
          max={84}
          step={6}
          onChange={setMonths}
          display={`${months} months`}
        />
      </div>
      <div className="relative flex flex-col justify-between overflow-hidden bg-navy p-7 text-white md:p-10">
        <div className="bg-grid-dark absolute inset-0 opacity-50" />
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/50 blur-3xl" />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-sky">
            Your estimated EMI
          </p>
          <p className="mt-3 font-display text-5xl font-semibold tabular-nums">{inr(monthly)}</p>
          <p className="mt-1 text-sm text-white/60">per month for {months} months</p>
          <div className="mt-8 h-3 overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-sky"
              style={{ width: `${100 - interestPct}%` }}
            />
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="flex items-center gap-2 text-white/60">
                <span className="h-2 w-2 rounded-full bg-sky" /> Loan amount
              </dt>
              <dd className="mt-1 font-semibold">{inr(loan)}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-white/60">
                <span className="h-2 w-2 rounded-full bg-white/30" /> Total interest
              </dt>
              <dd className="mt-1 font-semibold">{inr(interest)}</dd>
            </div>
          </dl>
        </div>
        <div className="relative mt-10">
          <button
            onClick={() => openEnquiry({ kind: "Finance enquiry", vehicle })}
            className={cn(btn.white, "w-full")}
          >
            Get a finance quote
          </button>
          <p className="mt-3 text-center text-[11px] text-white/50">
            Indicative only. Actual EMI depends on the lender, your profile and the on-road price.
          </p>
        </div>
      </div>
    </div>
  );
}
