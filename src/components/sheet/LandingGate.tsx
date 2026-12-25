"use client";

import Link from "next/link";

export function LandingGate({
    onBegin,
    onBrowse,
}: {
    onBegin: (anchor?: string) => void;
    onBrowse: () => void;
}) {
    return (
        <main className="flex flex-1 items-center justify-center bg-gray-50 px-4 py-12 text-gray-900 sm:py-16">
            <div className="w-full max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                    A short story about your tax year
                </p>
                <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
                    The tax guide you wish you had earlier. Let&apos;s understand
                    your money.
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-500">
                    Not a manual, not a calculator dump. Four short chapters
                    built around common confusions first-time filers report -
                    each ends with one clear next step. Key rules link to the
                    government source they draw from.
                </p>
                <div className="mt-8 space-y-3">
                    {[
                        {
                            n: "Chapter 1",
                            t: "“My offer said one number, my bank shows another.”",
                            s: "CTC → in-hand → TDS, in plain words.",
                            href: "/?begin=1#your-money",
                        },
                        {
                            n: "Chapter 2",
                            t: "“Old or new regime - which one is actually mine?”",
                            s: "Answer 3 questions, see the likely-lower one and why.",
                            href: "/?begin=1#reduce-your-tax",
                        },
                        {
                            n: "Chapter 3",
                            t: "“Which papers do I need, and do my numbers match?”",
                            s: "Form 16 → AIS → reconcile, as one story.",
                            href: "/?begin=1#your-papers",
                        },
                        {
                            n: "Chapter 4",
                            t: "“Am I ready to file?”",
                            s: "A calm checklist that remembers where you stopped.",
                            href: "/prepare",
                        },
                    ].map((c) => (
                        <Link
                            key={c.t}
                            href={c.href}
                            onClick={(e) => {
                                if (c.href.startsWith("/?begin=1")) {
                                    e.preventDefault();
                                    const anchor = c.href.split("#")[1];
                                    onBegin(anchor);
                                }
                            }}
                            className="group flex items-baseline gap-4 rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-px hover:border-blue-300 hover:shadow-md"
                        >
                            <span className="shrink-0 text-[11px] font-bold uppercase tracking-wide text-blue-700">
                                {c.n}
                            </span>
                            <span>
                                <span className="block text-base font-bold group-hover:text-blue-800">
                                    {c.t}
                                </span>
                                <span className="mt-0.5 block text-sm text-gray-500">
                                    {c.s}
                                </span>
                            </span>
                        </Link>
                    ))}
                </div>
                <button
                    type="button"
                    onClick={onBrowse}
                    className="mt-6 text-sm font-semibold text-gray-500 underline-offset-4 hover:text-gray-800 hover:underline"
                >
                    Just looking something up? Browse everything →
                </button>
                <div className="mt-10">
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                        Or jump straight to a topic
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {[
                            { href: "/understand", label: "Understand Tax" },
                            { href: "/regime", label: "Compare Regimes" },
                            { href: "/documents", label: "Tax Documents" },
                            { href: "/prepare", label: "Prepare to File" },
                            {
                                href: "/reconcile",
                                label: "Reconcile Documents",
                            },
                            { href: "/itr", label: "Your ITR" },
                            { href: "/rules", label: "Tax Rules" },
                        ].map((j) => (
                            <Link
                                key={j.href}
                                href={j.href}
                                className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-gray-700 shadow-sm transition-colors hover:border-blue-300 hover:text-blue-700"
                            >
                                {j.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
