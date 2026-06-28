"use client";

import { cn } from "@/lib/utils";
import type { PresenceLocation } from "@/lib/content/home";

type Props = {
  locations: PresenceLocation[];
  path: string;
  /** Synced active city (controlled). */
  activeCity?: string | null;
  /** Called on marker hover/tap; omit for a non-interactive map. */
  onActivate?: (city: string | null) => void;
  className?: string;
};

/** Stylized (not-to-scale) India SVG. Registered office = red pulsing marker;
 *  bases = ink markers. Thin hairline beams draw from HQ to each base on load.
 *  Hovering/tapping a marker (or the synced list) highlights its beam, ring,
 *  and coordinate readout. Reusable across pages. */
export function IndiaMap({ locations, path, activeCity = null, onActivate, className }: Props) {
  const hq = locations.find((l) => l.role === "Registered Office");
  const bases = locations.filter((l) => l.role === "Operational Base");
  const active = locations.find((l) => l.city === activeCity) ?? null;
  const baseNames = bases.map((l) => l.city);
  const label = `Stylized map of India${hq ? ` marking RenovaTerra's registered office in ${hq.city}` : ""}${
    baseNames.length ? ` and operational bases in ${baseNames.join(", ")}` : ""
  }.`;

  return (
    <svg viewBox="0 0 360 440" className={cn("h-auto w-full overflow-visible", className)} role="img" aria-label={label}>
      <path d={path} className="fill-white stroke-steel-strong" strokeWidth={1.5} />

      {/* Connection beams HQ → each base (draw on load; highlight when active). */}
      {hq &&
        bases.map((b, i) => {
          const isActive = activeCity === b.city;
          return (
            <line
              key={b.city}
              x1={hq.x}
              y1={hq.y}
              x2={b.x}
              y2={b.y}
              className={cn("transition-[stroke,opacity,stroke-width] duration-300", isActive ? "stroke-red" : "stroke-steel-strong")}
              style={{
                strokeWidth: isActive ? 1.6 : 1,
                opacity: isActive ? 1 : 0.5,
                strokeDasharray: 320,
                strokeDashoffset: 320,
                animation: `rt-beam-draw 0.9s cubic-bezier(0.22,1,0.36,1) ${0.25 + i * 0.18}s forwards`,
              }}
            />
          );
        })}

      {/* Markers */}
      {locations.map((loc) => {
        const isHQ = loc.role === "Registered Office";
        const isActive = activeCity === loc.city;
        return (
          <g
            key={loc.city}
            className={onActivate ? "cursor-pointer" : undefined}
            onMouseEnter={() => onActivate?.(loc.city)}
            onMouseLeave={() => onActivate?.(null)}
            onClick={() => onActivate?.(isActive ? null : loc.city)}
          >
            {isHQ && (
              <circle
                cx={loc.x}
                cy={loc.y}
                r={5}
                className="fill-red"
                style={{ transformBox: "fill-box", transformOrigin: "center", animation: "rt-marker-pulse 2.4s ease-out infinite" }}
              />
            )}
            {isActive && (
              <circle
                cx={loc.x}
                cy={loc.y}
                r={11}
                strokeWidth={1.25}
                className={isHQ ? "fill-none stroke-red" : "fill-none stroke-ink"}
              />
            )}
            <circle cx={loc.x} cy={loc.y} r={isHQ ? 5 : 4} className={isHQ ? "fill-red" : "fill-ink"} />
            <circle cx={loc.x} cy={loc.y} r={16} fill="transparent" />
          </g>
        );
      })}

      {/* Active coordinate readout — animates in near the live pin. */}
      <text
        x={(active?.x ?? 0) + 12}
        y={(active?.y ?? 0) - 9}
        className="fill-ink-secondary font-mono transition-opacity duration-300"
        style={{ fontSize: "9px", letterSpacing: "0.04em", opacity: active ? 1 : 0 }}
      >
        {active?.coord ?? ""}
      </text>
    </svg>
  );
}
