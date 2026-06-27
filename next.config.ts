import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Phase 0 demo art is hand-built SVG placeholders served from /public.
    // We control these files, so SVG optimization is safe here. Real raster
    // photography added in later phases will not require this flag.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
