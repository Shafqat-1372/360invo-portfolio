import { ImageResponse } from "next/og";

export const alt =
  "360.Invo — Engineering Intelligent Solutions for a Connected World";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Default social share card.
 *
 * `twitter.card` was declared as `summary_large_image` with no image supplied,
 * so every link shared to LinkedIn or WhatsApp unfurled blank. Rendered with
 * next/og rather than a static asset so the brand tokens stay in one place.
 */
export default function OpengraphImage() {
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
          background: "#080b12",
          backgroundImage:
            "radial-gradient(circle at 20% 15%, rgba(0,201,141,0.16), transparent 55%), radial-gradient(circle at 85% 90%, rgba(30,58,138,0.28), transparent 55%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            color: "#8b97a8",
            fontSize: 24,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#2be0a6",
            }}
          />
          Technology &amp; Product Engineering
        </div>

        <div
          style={{
            display: "flex",
            color: "#f5f7fa",
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            marginTop: 36,
            maxWidth: 940,
          }}
        >
          Engineering Intelligent Solutions for a Connected World
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginTop: 48,
          }}
        >
          <div style={{ display: "flex", width: 64, height: 3, background: "#00c98d" }} />
          <div style={{ display: "flex", color: "#f5f7fa", fontSize: 40, fontWeight: 600 }}>
            360
            <span style={{ color: "#2be0a6" }}>.</span>
            Invo
          </div>
        </div>

        <div style={{ display: "flex", color: "#b7c1d0", fontSize: 26, marginTop: 18 }}>
          Embedded Systems · IoT · Edge AI · TinyML · Mobile
        </div>
      </div>
    ),
    size,
  );
}
