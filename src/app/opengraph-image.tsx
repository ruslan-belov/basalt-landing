import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#08090b",
          color: "#f4f5f7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: "#4c7cf3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 700,
              color: "#08090b",
            }}
          >
            B
          </div>
          <div style={{ fontSize: 28, fontWeight: 600 }}>Basalt</div>
        </div>

        <div
          style={{
            marginTop: 48,
            fontSize: 56,
            fontWeight: 600,
            lineHeight: 1.15,
            maxWidth: 900,
            letterSpacing: -1,
          }}
        >
          The AI agent that actually finishes the ticket.
        </div>

        <div
          style={{
            marginTop: 24,
            fontSize: 26,
            color: "#9a9fa8",
            maxWidth: 780,
          }}
        >
          Resolves what it can. Hands off the rest with full context.
        </div>
      </div>
    ),
    { ...size }
  );
}
