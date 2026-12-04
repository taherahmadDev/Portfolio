import { ImageResponse } from "next/og";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const alt = "Case study by Taher Ahmad";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  const title = project ? project.name : site.name;
  const category = project ? project.category : site.role;
  const summary = project ? project.summary : site.description;
  const roleLabel = project ? (project.roleDetail ?? project.role) : site.role;
  const stack = project ? project.stack.slice(0, 5) : ["React", "Next.js", "TypeScript"];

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
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 56px",
            borderRadius: 24,
            border: "1px solid #222b3b",
            background: "#111723",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", fontSize: 18, fontWeight: 600, color: "#8f99ac", letterSpacing: "0.08em" }}>
              TAHER AHMAD · CASE STUDY
            </div>
            <div
              style={{
                display: "flex",
                padding: "8px 16px",
                borderRadius: 999,
                background: "#182143",
                color: "#8197ff",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              {roleLabel}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", fontSize: 22, fontWeight: 600, color: "#8197ff" }}>{category}</div>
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
              {title}
            </div>
            <div style={{ display: "flex", fontSize: 25, color: "#c3cad7", lineHeight: 1.4 }}>{summary}</div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {stack.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  padding: "8px 14px",
                  borderRadius: 8,
                  border: "1px solid #222b3b",
                  background: "#171e2c",
                  color: "#e7ebf3",
                  fontSize: 18,
                  fontWeight: 500,
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
