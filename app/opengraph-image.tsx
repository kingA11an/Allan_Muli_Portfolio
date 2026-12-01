import { ImageResponse } from "next/og";

export const alt = "Allan Muli | Developer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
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
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "48px",
          backgroundColor: "#111716",
          backgroundImage:
            "linear-gradient(135deg, #111716 0%, #172A2B 55%, #1E1B24 100%)",
          color: "#F2F5F4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            padding: "8px 20px",
            borderRadius: "999px",
            border: "1px solid #3C6E71",
            backgroundColor: "#162424",
            fontSize: 18,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#52969A",
            marginBottom: 24,
          }}
        >
          Software Engineer
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 18,
          }}
        >
          Allan Muli
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: "#B8C2C0",
            maxWidth: 520,
            lineHeight: 1.4,
          }}
        >
          Clean, fast software &amp; web applications
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
