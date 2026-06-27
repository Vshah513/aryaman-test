import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

/**
 * SVG duotone filter definitions, rendered once (in the root layout).
 * Maps image luminance onto a two-color ramp so even stock looks art-directed.
 *  - neutral:   shadows → ink (#0A0E17),  highlights → paper (#F6F4F0)
 *  - signature: shadows → ink (#0A0E17),  highlights → red   (#E5342A)
 */
export function DuotoneDefs() {
  return (
    <svg aria-hidden className="absolute h-0 w-0" focusable="false">
      <defs>
        <filter id="rt-duotone-neutral" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0.2126 0.7152 0.0722 0 0
                    0.2126 0.7152 0.0722 0 0
                    0.2126 0.7152 0.0722 0 0
                    0      0      0      1 0"
          />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.039 0.965" />
            <feFuncG type="table" tableValues="0.055 0.957" />
            <feFuncB type="table" tableValues="0.090 0.941" />
          </feComponentTransfer>
        </filter>
        <filter id="rt-duotone-signature" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0.2126 0.7152 0.0722 0 0
                    0.2126 0.7152 0.0722 0 0
                    0.2126 0.7152 0.0722 0 0
                    0      0      0      1 0"
          />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.039 0.898" />
            <feFuncG type="table" tableValues="0.055 0.204" />
            <feFuncB type="table" tableValues="0.090 0.165" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  );
}

type Props = ImageProps & {
  grade?: "neutral" | "signature";
  /** Hairline frame around the image. */
  frame?: boolean;
};

/** next/image wrapped with the duotone grade. */
export function DuotoneImage({ grade = "neutral", frame = false, className, style, ...rest }: Props) {
  return (
    <Image
      className={cn("h-full w-full object-cover", frame && "ring-1 ring-inset ring-steel", className)}
      style={{ filter: `url(#rt-duotone-${grade})`, ...style }}
      {...rest}
    />
  );
}
