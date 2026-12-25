import { ImageResponse } from "next/og";
import { formatRevisionDate, knowledgeRevisionOn } from "@/lib/site";

export const dynamic = "force-static";

export const alt =
  "Tax Helper - a free, source-backed guide to Indian income tax";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const chips = [
  "Understand your situation",
  "Compare regimes",
  "Get document-ready",
  "File with confidence",
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f8fafc",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -140,
            width: 520,
            height: 520,
            borderRadius: 520,
            background: "#dbeafe",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -220,
            left: -120,
            width: 440,
            height: 440,
            borderRadius: 440,
            background: "#e0e7ff",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: "#2563eb",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
              }}
            >
              TH
            </div>
            <div style={{ display: "flex", fontSize: 30, color: "#0f172a" }}>
              Tax Helper
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              color: "#64748b",
              whiteSpace: "nowrap",
            }}
          >
            Knowledge checked {formatRevisionDate(knowledgeRevisionOn)}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 68,
              lineHeight: 1.1,
              color: "#0f172a",
              maxWidth: 900,
            }}
          >
            Indian income tax, explained the way you&apos;d explain it.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.4,
              color: "#475569",
              maxWidth: 820,
            }}
          >
            A free, source-backed guide to regimes, deductions, documents and
            filing. No jargon, no sign-up.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", gap: 10 }}>
            {chips.map((chip) => (
              <div
                key={chip}
                style={{
                  display: "flex",
                  padding: "8px 14px",
                  borderRadius: 999,
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  color: "#334155",
                  fontSize: 18,
                }}
              >
                {chip}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
