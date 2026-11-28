import type { NextConfig } from "next";

// Exportación 100% estática: la carpeta /out se sube tal cual a public_html en cPanel.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
