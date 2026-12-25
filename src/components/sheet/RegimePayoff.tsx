"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { calculateTax } from "../../lib/tax-engine";
import { activeTaxPeriod } from "../../data/tax-years/2026-27/tax-config";
import StickyNote from "../ui/StickyNote";

function inr(n: number): string {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(Math.round(n));
}

/**
 * Chapter 2 payoff: "old or new - which one is actually mine?"
 * Three plain inputs → existing engine both regimes → likely-lower + why.
 * Guidance copy only ("likely"), full ledger lives on /regime.
 */
export function RegimePayoff() {
    const [income, setIncome] = useState("1200000");
    const [deductions, setDeductions] = useState("150000");
    const [salaried, setSalaried] = useState(true);

    const result = useMemo(() => {
        const gross = Number(income) || 0;
        const ded = Number(deductions) || 0;
        const oldR = calculateTax({
            taxConfig: activeTaxPeriod,
            regime: "old",
            grossIncome: gross,
            salaried,
            deductions: ded,
        });
        const newR = calculateTax({
            taxConfig: activeTaxPeriod,
            regime: "new",
            grossIncome: gross,
            salaried,
            deductions: 0,
        });
        const pickOld = oldR.grossTaxLiability <= newR.grossTaxLiability;
        return { oldR, newR, pickOld, gross, ded };
    }, [income, deductions, salaried]);

    const winner = result.pickOld ? result.oldR : result.newR;
    const loser = result.pickOld ? result.newR : result.oldR;

    return (
        <section
            aria-label="Chapter 2: which regime is mine"
            className="rounded-2xl border border-blue-200 bg-gradient-to-b from-blue-50 to-white p-5 shadow-sm sm:p-6"
        >
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Chapter 2 · the decision everyone dreads
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-gray-900">
                “Old or new - which one is actually mine?”
            </h2>
            <p className="mt-1 text-sm text-gray-500">
                Tell me three things. I’ll run both options through the site’s
                tax engine and show you the likely-lower one - and why.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <label className="block">
                    <span className="text-xs font-semibold text-gray-600">
                        My yearly income (₹)
                    </span>
                    <input
                        inputMode="numeric"
                        value={income}
                        onChange={(e) =>
                            setIncome(e.target.value.replace(/[^0-9]/g, ""))
                        }
                        className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 text-sm font-semibold"
                    />
                </label>
                <label className="block">
                    <span className="text-xs font-semibold text-gray-600">
                        My 80C-type savings (₹, old regime only)
                    </span>
                    <input
                        inputMode="numeric"
                        value={deductions}
                        onChange={(e) =>
                            setDeductions(e.target.value.replace(/[^0-9]/g, ""))
                        }
                        className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 text-sm font-semibold"
                    />
                </label>
                <label className="flex items-end gap-2 pb-2 text-sm font-semibold text-gray-700">
                    <input
                        type="checkbox"
                        checked={salaried}
                        onChange={(e) => setSalaried(e.target.checked)}
                        className="h-4 w-4 accent-blue-600"
                    />
                    I earn a salary
                </label>
            </div>

            <div className="mt-4 rounded-xl bg-white p-4 ring-1 ring-blue-100">
                <p className="text-sm text-gray-500">
                    Likely lower for you:{" "}
                    <strong className="text-gray-900">
                        {result.pickOld ? "Old regime" : "New regime"}
                    </strong>{" "}
                    · {inr(winner.grossTaxLiability)} vs{" "}
                    {inr(loser.grossTaxLiability)}
                </p>
                <p className="mt-1 text-sm text-gray-600">
                    {result.pickOld
                        ? `Your ~${inr(result.ded)} of deductions outweigh the new regime's lower slabs.`
                        : "Your deductions aren’t large enough to beat the new regime’s lower slabs."}{" "}
                    {winner.rebate > 0
                        ? "The 87A rebate did heavy lifting here."
                        : ""}
                </p>
                <Link
                    href="/regime"
                    className="mt-2 inline-block text-sm font-semibold text-blue-700 hover:underline"
                >
                    See exactly why, step by step →
                </Link>
                <p className="mt-3 border-t border-gray-100 pt-2 text-xs text-gray-500">
                    A simplified estimate for the year shown. Rules and eligible
                    deductions can change - confirm for your tax year before
                    filing.
                </p>
            </div>
            <StickyNote title="Two silent defaults at work">
                Unticking “I earn a salary” removes the standard deduction (it
                applies to salary income only) - and leaving the regime unchosen
                anywhere means the <strong>new regime</strong>. Both defaults
                re-apply every year.
            </StickyNote>
        </section>
    );
}
