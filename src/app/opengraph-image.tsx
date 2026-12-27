import { ImageResponse } from "next/og";

export const alt = "TechVenura — Flowing ideas into powerful software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #06283D 0%, #1363DF 65%, #0E4EA2 100%)",
          color: "#F4FAFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <svg width="68" height="68" viewBox="0 0 64 64">
            <path
              d="M32 3C32 3 10 25.5 10 40.5A22 22 0 0 0 54 40.5C54 25.5 32 3 32 3Z"
              fill="#47B5FF"
            />
            <path
              d="M18 31C22.5 31 25 34.5 28.5 40.5C30.2 43.5 31.2 46 32 48.5C32.8 46 33.8 43.5 35.5 40.5C39 34.5 41.5 31 46 31"
              fill="none"
              stroke="#06283D"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20 53C25 50 28 50 32 53C36 56 39 56 44 53"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <span style={{ fontSize: "40px", fontWeight: 800, letterSpacing: "-1px" }}>
            Tech<span style={{ color: "#47B5FF" }}>Venura</span>
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: "70px", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-2px" }}>
            <span>Flowing ideas into</span>
            <span>powerful software.</span>
          </div>
          <div style={{ display: "flex", fontSize: "26px", color: "#CDE8FA" }}>
            Web · Mobile · UI/UX · AI · Cloud
          </div>
        </div>
      </div>
    ),
    size
  );
}
