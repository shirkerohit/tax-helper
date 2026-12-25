import Link from "next/link";
import { formatRevisionDate, knowledgeRevisionOn } from "@/lib/site";

export default function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
                <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                    <div className="flex flex-col items-center gap-2 sm:items-start">
                        <Link
                            href="/sources"
                            title="See the government sources these figures and rules draw from, and when they were last checked."
                            className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 transition-colors hover:border-emerald-300 hover:bg-emerald-100"
                        >
                            <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                            />
                            Tax rules last checked on:{" "}
                            <time dateTime={knowledgeRevisionOn}>
                                {formatRevisionDate(knowledgeRevisionOn)}
                            </time>
                        </Link>
                        <p className="text-xs text-gray-400">
                            A free guide to help you understand Indian income
                            tax.
                        </p>
                    </div>
                    <p className="max-w-xl text-center text-xs text-gray-400 sm:text-right">
                        For educational purposes only. Not professional tax
                        advice. Consult a qualified tax professional.
                    </p>
                </div>
            </div>
        </footer>
    );
}
