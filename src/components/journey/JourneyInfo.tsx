"use client";

import { WarningIcon, LinkIcon } from "./icons";
import StickyNote from "../ui/StickyNote";

interface JourneyInfoProps {
  title: string;
  content: Array<{
    type: "text" | "highlight" | "list" | "note" | "example" | "sticky";
    value: string;
    items?: string[];
    stickyTitle?: string;
  }>;
  source?: {
    organization: string;
    url: string;
    verifiedOn: string;
  };
}

export default function JourneyInfo({
  title,
  content,
  source,
}: JourneyInfoProps) {
  return (
    <div className="space-y-6">
      {title && (
        <h3 className="text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl">
          {title}
        </h3>
      )}

      <div className="space-y-4">
        {content.map((block, index) => {
          switch (block.type) {
            case "text":
              return (
                <p key={index} className="text-base leading-relaxed text-gray-600">
                  {block.value}
                </p>
              );
            case "highlight":
              return (
                <div
                  key={index}
                  className="rounded-xl border-l-4 border-blue-600 bg-blue-50 p-5"
                >
                  <p className="font-medium leading-relaxed text-blue-900">
                    {block.value}
                  </p>
                </div>
              );
            case "note":
              return (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-5"
                >
                  <WarningIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-500" />
                  <p className="text-sm leading-relaxed text-amber-800">
                    {block.value}
                  </p>
                </div>
              );
            case "example":
              return (
                <div
                  key={index}
                  className="rounded-xl border-l-4 border-emerald-500 bg-emerald-50 p-5"
                >
                  <p className="font-medium leading-relaxed text-emerald-900">
                    {block.value}
                  </p>
                </div>
              );
            case "list":
              return (
                <div key={index}>
                  <p className="mb-3 font-medium text-gray-900">{block.value}</p>
                  {block.items && (
                    <ul className="space-y-2.5">
                      {block.items.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-600"
                        >
                          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            case "sticky":
              return (
                <StickyNote
                  key={index}
                  title={block.stickyTitle ?? "Stuck on the desk"}
                >
                  {block.value}
                </StickyNote>
              );
            default:
              return null;
          }
        })}
      </div>

      {source && (
        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
          <div className="flex items-center gap-2">
            <LinkIcon className="h-4 w-4 flex-shrink-0 text-gray-400" />
            <p className="text-xs text-gray-500">
              Source:{" "}
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gray-700 underline underline-offset-2 hover:text-blue-600"
              >
                {source.organization}
              </a>

            </p>
          </div>
        </div>
      )}

    </div>
  );
}
