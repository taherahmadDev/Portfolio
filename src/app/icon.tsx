import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 8,
          color: "#f4f6f9",
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          position: "relative",
        }}
      >
        TA
        <div
          style={{
            position: "absolute",
            right: 4,
            bottom: 4,
            width: 5,
            height: 5,
            borderRadius: 99,
            background: "#8197ff",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
