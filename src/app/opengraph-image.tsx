import { ImageResponse } from "next/og";

export const alt = "Prostuti — Bangladesh Govt Job & Bank Exam Study Archive";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#000000",
          color: "#FAFAFA",
          padding: "64px 72px",
          border: "1px solid #27272A",
        }}
      >
        {/* Top Metadata Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #27272A",
            paddingBottom: "24px",
            fontSize: "18px",
            letterSpacing: "0.14em",
            color: "#A1A1AA",
            textTransform: "uppercase",
          }}
        >
          <span>PROSTUTI · COMPLETE GOVT JOB STUDY ARCHIVE</span>
          <span>ED. 2026</span>
        </div>

        {/* Center Brand Lockup */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            <svg
              width="92"
              height="92"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="0" y="0" width="32" height="32" rx="2.5" fill="#FAFAFA" />
              <path
                d="M8 6H22L24 8V16L22 18H14V14H20V10H12V26H8V6Z"
                fill="#09090B"
              />
              <rect x="20" y="22" width="4" height="4" fill="#09090B" />
            </svg>
            <span
              style={{
                fontSize: "92px",
                fontWeight: 400,
                letterSpacing: "-0.03em",
                lineHeight: 1,
                color: "#FAFAFA",
              }}
            >
              Prostuti
            </span>
          </div>

          <p
            style={{
              fontSize: "28px",
              lineHeight: 1.45,
              color: "#A1A1AA",
              maxWidth: "880px",
              margin: 0,
            }}
          >
            Subject-first Bangladesh government job and bank exam archive with
            previous-year papers, story-first explanations, and 2-day revision
            drills.
          </p>
        </div>

        {/* Bottom Architectural Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272A",
            paddingTop: "24px",
            fontSize: "18px",
            letterSpacing: "0.1em",
            color: "#71717A",
            textTransform: "uppercase",
          }}
        >
          <span>PROSTUTI-BD.VERCEL.APP</span>
          <span>PREVIOUS YEAR PAPERS · CONCEPTS · MISTAKE VAULT</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
