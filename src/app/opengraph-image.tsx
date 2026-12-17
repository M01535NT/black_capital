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
                    background: "linear-gradient(135deg, #0B0E11 0%, #1E2329 100%)",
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
                            fontSize: "clamp(2.75rem, 6vw, 5.75rem)",
                            fontWeight: "bold",
                            color: "#FAFAFA",
                            letterSpacing: "-0.02em",
                            textTransform: "uppercase",
                            lineHeight: "0.94",
                        }}
                    >
                        <span>BLACK</span>
                        <span style={{ color: "#F0B90B" }}>CAPITAL</span>
                    </div>
                    <div
                        style={{
                            fontSize: "clamp(1.05rem, 1.6vw, 1.375rem)",
                            color: "#A1A1AA",
                            textAlign: "center",
                            fontWeight: 500,
                            letterSpacing: "-0.005em",
                            lineHeight: "1.45",
                            maxWidth: "62ch",
                        }}
                    >
                        Residencial, comercial e industrial en Tijuana
                    </div>
                    <div
                        style={{
                            display: "flex",
                            gap: "32px",
                            marginTop: "32px",
                        }}
                    >
                        {["Luxury", "Business", "Industrial"].map((brand) => (
                            <div
                                key={brand}
                                style={{
                                    padding: "12px 24px",
                                    border: "1px solid #F0B90B",
                                    borderRadius: "8px",
                                    color: "#F0B90B",
                                    fontSize: "0.95rem",
                                    fontWeight: "500",
                                    letterSpacing: "0.02em",
                                    lineHeight: "1.5",
                                    fontFamily:
                                        "IBM Plex Sans, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                                }}
                            >
                                {brand}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        ),
        { ...size }
    );
}
