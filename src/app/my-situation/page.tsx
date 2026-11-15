"use client";

import Link from "next/link";
import { useState } from "react";
import StickyNote from "@/components/ui/StickyNote";
import { decideItrForm } from "../../data/tax-years/2026-27/itr";

const questions = [
    {
        id: "salaried",
        label: "Are you a salaried employee or pensioner?",
        hint: "Salary and pension income, including a previous employer.",
    },
    {
        id: "business",
        label: "Do you earn business or professional income?",
        hint: "Freelancing, consulting, a side business, or professional practice.",
        options: ["none", "normal", "presumptive"] as const,
    },
    {
        id: "sold-investments",
        label: "Did you sell shares, mutual funds or property this year?",
        hint: "Sales create capital gains that need separate reporting.",
    },
    {
        id: "foreign",
        label: "Do you hold foreign assets or earn foreign income?",
    },
    {
        id: "multiple-houses",
        label: "Do you own more than one house property?",
    },
] as const;

type QuestionId = (typeof questions)[number]["id"];

export default function MySituationPage() {
    const [answers, setAnswers] = useState<Record<string, unknown>>({
        salaried: true,
        business: "none",
        "sold-investments": false,
        foreign: false,
        "multiple-houses": false,
    });

    const setAnswer = (id: string, value: unknown) =>
        setAnswers((prev) => ({ ...prev, [id]: value }));

    const toggleBool = (id: string) =>
        setAnswers((prev) => ({ ...prev, [id]: !prev[id] }));

    const decision = decideItrForm(answers);

    return (
        <main className="w-full flex-1 bg-gray-50 text-gray-900">
            <div className="border-b border-gray-200/80 px-4 sm:px-6">
                <div className="mx-auto max-w-3xl py-8 sm:py-12">
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        My Situation
                    </h1>
                    <p className="mt-2 leading-relaxed text-gray-500">
                        A few quick answers to point you to the right form and
                        the most fitting walkthrough.
                    </p>
                </div>
            </div>

            <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
                <ol className="space-y-6">
                    {questions.map((q, i) => (
                        <li
                            key={q.id}
                            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                        >
                            <div className="flex items-center gap-3">
                                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white">
                                    {i + 1}
                                </span>
                                <h2 className="text-base font-bold text-gray-900">
                                    {q.label}
                                </h2>
                            </div>
                            {"hint" in q && q.hint && (
                                <p className="mt-1.5 text-xs text-gray-500">
                                    {q.hint}
                                </p>
                            )}

                            <div className="mt-4">
                                {"options" in q ? (
                                    <div className="flex flex-wrap gap-2">
                                        {q.options.map((opt) => {
                                            const on =
                                                answers[q.id as QuestionId] ===
                                                opt;
                                            return (
                                                <button
                                                    key={opt}
                                                    type="button"
                                                    onClick={() =>
                                                        setAnswer(q.id, opt)
                                                    }
                                                    aria-pressed={on}
                                                    className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                                                        on
                                                            ? "border-blue-600 bg-blue-50 text-blue-700"
                                                            : "border-gray-200 bg-white text-gray-500 hover:border-gray-300"
                                                    }`}
                                                >
                                                    {opt === "none"
                                                        ? "No"
                                                        : opt === "normal"
                                                          ? "Yes, regular"
                                                          : "Yes, presumptive"}
                                                </button>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => toggleBool(q.id)}
                                        aria-pressed={
                                            answers[q.id as QuestionId] === true
                                        }
                                        className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                                            answers[q.id as QuestionId] === true
                                                ? "border-blue-600 bg-blue-50 text-blue-700"
                                                : "border-gray-200 bg-white text-gray-500 hover:border-gray-300"
                                        }`}
                                    >
                                        {answers[q.id as QuestionId] === true
                                            ? "Yes"
                                            : "No"}
                                    </button>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>

                <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                        Based on your answers
                    </p>
                    <p className="mt-2 text-2xl font-extrabold text-gray-900">
                        Likely {decision.formId}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                        This is a starting point, not a guarantee. Confirm the
                        applicable form for your tax year before filing.
                    </p>
                    <StickyNote title="This points, it doesn't pick">
                        One unreported detail - a foreign asset, a capital gain,
                        a side business - can push you off this form entirely.
                        Confirm in the ITR walkthrough below before you file.
                    </StickyNote>

                    {decision.form.exclusions &&
                        decision.form.exclusions.length > 0 && (
                            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
                                <p className="text-sm font-semibold text-amber-900">
                                    You cannot use {decision.formId} if any of
                                    these apply
                                </p>
                                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-800">
                                    {decision.form.exclusions.map((exc) => (
                                        <li key={exc}>{exc}</li>
                                    ))}
                                </ul>
                                <p className="mt-2 text-xs text-amber-700">
                                    If you answered No to the questions above
                                    but any of these applies to you,{" "}
                                    {decision.formId} is not the right form -
                                    use the ITR walkthrough to choose again.
                                </p>
                            </div>
                        )}
                    {decision.form.note && (
                        <p className="mt-4 text-sm leading-relaxed text-gray-600">
                            {decision.form.note}
                        </p>
                    )}
                    <div className="mt-5 flex flex-wrap gap-3">
                        <Link
                            href="/itr"
                            className="inline-flex items-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                        >
                            Confirm form in the ITR walkthrough
                        </Link>
                        <Link
                            href="/regime"
                            className="inline-flex items-center rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition-colors hover:bg-gray-50"
                        >
                            Compare regimes
                        </Link>
                        <Link
                            href="/"
                            className="inline-flex items-center rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition-colors hover:bg-gray-50"
                        >
                            Back to your tax sheet
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
