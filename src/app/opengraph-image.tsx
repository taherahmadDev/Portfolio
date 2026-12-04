import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = "Taher Ahmad — Senior Front-End & Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portraitBuffer = await readFile(join(process.cwd(), "public", "images", "taher-ahmad.png"));
  const portraitSrc = `data:image/png;base64,${portraitBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0e15",
          padding: 48,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 48,
            padding: "52px 56px",
            borderRadius: 24,
            border: "1px solid #222b3b",
            background: "#111723",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              flex: 1,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                alignSelf: "flex-start",
                padding: "8px 16px",
                borderRadius: 999,
                border: "1px solid #222b3b",
                background: "#171e2c",
                color: "#8197ff",
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              {site.role} · Mukalla, Yemen
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  display: "flex",
                  fontSize: 64,
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "#e7ebf3",
                  lineHeight: 1.05,
                }}
              >
                {site.name}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 28,
                  color: "#c3cad7",
                  lineHeight: 1.4,
                }}
              >
                React · Next.js · TypeScript · Enterprise ERP &amp; Web Design
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                color: "#8f99ac",
                fontSize: 20,
              }}
            >
              <span>10+ years delivery</span>
              <span>·</span>
              <span>35+ websites</span>
              <span>·</span>
              <span>{site.contactEmail}</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: 12,
              borderRadius: 18,
              border: "2px solid #8197ff",
              background: "#171e2c",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portraitSrc}
              alt={site.portrait.alt}
              width={280}
              height={280}
              style={{ borderRadius: 10, objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
