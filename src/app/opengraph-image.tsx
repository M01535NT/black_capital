import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Black Capital - Inmobiliaria en Tijuana";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#090909",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "IBM Plex Sans, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "0.28em",
              fontSize: "84px",
              fontWeight: 700,
              color: "#F5F5F5",
              letterSpacing: "-0.025em",
              textTransform: "uppercase",
              lineHeight: 0.96,
            }}
          >
            <span>BLACK</span>
            <span style={{ color: "#F0B90B" }}>CAPITAL</span>
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#9E9E9E",
              textAlign: "center",
              fontWeight: 400,
              letterSpacing: "-0.005em",
              lineHeight: 1.45,
              maxWidth: "740px",
            }}
          >
            Residencial, comercial e industrial en Tijuana
          </div>
          <div
            style={{
              display: "flex",
              gap: "16px",
              marginTop: "24px",
            }}
          >
            {["Residencial", "Comercial", "Industrial"].map((segment) => (
              <div
                key={segment}
                style={{
                  padding: "12px 24px",
                  border: "1px solid #2A2A2A",
                  background: "#141414",
                  borderRadius: "9999px",
                  color: "#F5F5F5",
                  fontSize: "18px",
                  fontWeight: 500,
                  lineHeight: 1.2,
                  fontFamily:
                    "IBM Plex Sans, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                }}
              >
                {segment}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
