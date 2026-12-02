import { Activity, Boxes, CloudCog, GitBranch, type LucideIcon } from "lucide-react";

export type IsoLayer = { label: string; detail: string; Icon: LucideIcon };

// Bottom to top: the platform, then what runs on it, then how it ships, then how it is watched.
const DEFAULT_LAYERS: IsoLayer[] = [
  { label: "Cloud", detail: "AWS · DigitalOcean", Icon: CloudCog },
  { label: "Containers", detail: "Docker · Kubernetes", Icon: Boxes },
  { label: "CI/CD", detail: "GitHub Actions · gates", Icon: GitBranch },
  { label: "Monitoring", detail: "Prometheus · Grafana", Icon: Activity },
];

/**
 * A 3D model drawn with CSS 3D transforms: up to four glass platforms in isometric view (listed bottom to top)
 * with a data beam rising through them. Compositor-only motion (transform/opacity), paused under reduced motion.
 * Decorative: the same information is in the text beside it.
 */
export function InfraModel3D({
  layers = DEFAULT_LAYERS,
  compact = false,
  className = "",
}: Readonly<{ layers?: IsoLayer[]; compact?: boolean; className?: string }>) {
  return (
    <div aria-hidden="true" className={`iso-wrap ${compact ? "iso-wrap--compact" : ""} ${className}`}>
      <div className="iso-glow" />
      <div className="iso-scene">
        <div className="iso-base" />
        {layers.slice(0, 4).map(({ label, detail, Icon }, i) => (
          <div key={label} className={`iso-slab layer-${i + 1}`} style={{ ["--i" as string]: i }}>
            <div className="iso-top">
              <span className="iso-icon">
                <Icon strokeWidth={2.2} />
              </span>
              <span className="iso-text">
                <span className="iso-label">{label}</span>
                <span className="iso-detail">{detail}</span>
              </span>
              <span className="iso-led" />
            </div>
            <div className="iso-side iso-side--front" />
            <div className="iso-side iso-side--right" />
          </div>
        ))}
        <div className="iso-beam" />
      </div>
    </div>
  );
}
