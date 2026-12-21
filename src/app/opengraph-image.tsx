import { ImageResponse } from "next/og";

export const alt = "Resumely — free professional resume builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #f5f3ff 0%, #ede9fe 45%, #ffffff 100%)",
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 600,
            color: "#6d28d9",
            letterSpacing: "-0.02em",
          }}
        >
          Resumely
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 56,
            fontWeight: 700,
            color: "#1c1917",
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            maxWidth: 900,
          }}
        >
          Free resume builder with professional templates
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 26,
            color: "#57534e",
            lineHeight: 1.4,
            maxWidth: 820,
          }}
        >
          Create your resume online — customize designs, preview live, and
          download PDF.
        </div>
      </div>
    ),
    { ...size },
  );
}