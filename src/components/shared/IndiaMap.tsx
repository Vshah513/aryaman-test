import { cn } from "@/lib/utils";
import type { PresenceLocation } from "@/lib/content/home";

type Props = {
  locations: PresenceLocation[];
  path: string;
  className?: string;
};

/** Presentational stylized (not-to-scale) India SVG with coordinate pins.
 *  Registered office = red dot with ring; operational bases = ink dots. */
export function IndiaMap({ locations, path, className }: Props) {
  const hq = locations.find((l) => l.role === "Registered Office");
  const bases = locations.filter((l) => l.role === "Operational Base").map((l) => l.city);
  const label = `Stylized map of India${hq ? ` marking RenovaTerra's registered office in ${hq.city}` : ""}${
    bases.length ? ` and operational bases in ${bases.join(", ")}` : ""
  }.`;

  return (
    <svg viewBox="0 0 360 440" className={cn("h-auto w-full", className)} role="img" aria-label={label}>
      <path d={path} className="fill-white stroke-steel-strong" strokeWidth={1.5} />
      {locations.map((loc) => {
        const isHQ = loc.role === "Registered Office";
        return (
          <g key={loc.city}>
            {isHQ && (
              <circle cx={loc.x} cy={loc.y} r={11} className="fill-none stroke-red" strokeWidth={1.25} />
            )}
            <circle cx={loc.x} cy={loc.y} r={isHQ ? 5 : 4} className={isHQ ? "fill-red" : "fill-ink"} />
          </g>
        );
      })}
    </svg>
  );
}
