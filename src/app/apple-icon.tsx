import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0e1626",
          borderRadius: 40,
          color: "#f4f6f9",
          fontSize: 76,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          position: "relative",
        }}
      >
        TA
        <div
          style={{
            position: "absolute",
            right: 22,
            bottom: 22,
            width: 22,
            height: 22,
            borderRadius: 99,
            background: "#8197ff",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
