import Image from "next/image";
import { site } from "@/data/site";

const props = [
  { key: "name", value: `"${site.name}"` },
  { key: "role", value: `"${site.role}"` },
  { key: "focus", value: `{["React", "Next.js", "TypeScript"]}` },
  { key: "based", value: `"Mukalla, Yemen"` },
];

/**
 * Signature element: the portrait shown as a selected component in a design/devtools inspector.
 * Animations are pure CSS so the portrait (the LCP element) paints before hydration.
 */
export function HeroInspector() {
  return (
    <figure className="inspector" aria-label={`${site.name}, ${site.role}`}>
      <div className="inspector-bar" aria-hidden="true">
        <span className="inspector-tab">&lt;Profile /&gt;</span>
        <span className="inspector-mode"><span className="inspector-dot" /> inspect</span>
      </div>

      <div className="inspector-canvas">
        <div className="selection">
          <Image
            className="portrait"
            src={site.portrait.src}
            alt={site.portrait.alt}
            width={site.portrait.width}
            height={site.portrait.height}
            sizes="(max-width: 640px) 70vw, 300px"
            preload
          />
          <span className="handle handle-tl" aria-hidden="true" />
          <span className="handle handle-tr" aria-hidden="true" />
          <span className="handle handle-bl" aria-hidden="true" />
          <span className="handle handle-br" aria-hidden="true" />
          <span className="selection-size" aria-hidden="true">460 × 460</span>
        </div>
        <span className="name-ar" lang="ar" dir="rtl">{site.nameAr}</span>
      </div>

      <figcaption className="inspector-props">
        <code>
          {props.map((prop, index) => (
            <span className="prop-row" key={prop.key} style={{ "--i": index } as React.CSSProperties}>
              <span className="prop-key">{prop.key}</span>
              <span className="prop-eq">=</span>
              <span className="prop-value">{prop.value}</span>
            </span>
          ))}
        </code>
      </figcaption>
    </figure>
  );
}
