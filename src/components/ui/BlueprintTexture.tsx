import { cn } from "@/lib/utils";

type Props = {
  variant?: "light" | "dark";
  /** Render coordinate "+" markers at the corners. */
  withMarkers?: boolean;
  className?: string;
};

function Marker({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={cn("absolute h-3 w-3 text-red", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <path d="M8 1v14M1 8h14" />
    </svg>
  );
}

/** Absolutely-positioned blueprint hairline grid (accent texture only).
 *  Place inside a `relative` parent. */
export function BlueprintTexture({ variant = "light", withMarkers = false, className }: Props) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        variant === "dark" ? "blueprint-grid-dark" : "blueprint-grid",
        className,
      )}
    >
      {withMarkers && (
        <>
          <Marker className="left-6 top-6" />
          <Marker className="right-6 top-6" />
          <Marker className="bottom-6 left-6" />
          <Marker className="bottom-6 right-6" />
        </>
      )}
    </div>
  );
}
