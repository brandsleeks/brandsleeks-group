import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Brandsleeks Group Ltd — Building companies. Solving real problems.";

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
          backgroundColor: "#0B0B0D",
          padding: "96px",
        }}
      >
        <div
          style={{
            width: 3,
            height: 64,
            backgroundColor: "#C9A56B",
            marginBottom: 40,
          }}
        />
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#C9A56B",
            marginBottom: 28,
          }}
        >
          Brandsleeks Group Ltd
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 68,
            lineHeight: 1.15,
            color: "#F5F5F3",
            maxWidth: 920,
          }}
        >
          <span>Building companies.</span>
          <span>Solving real problems.</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
