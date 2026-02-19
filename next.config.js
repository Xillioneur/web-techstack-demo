/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";
import withSerwist from "@serwist/next";

/** @type {import("next").NextConfig} */
const nextConfig = {
  // Silence the Turbopack vs Webpack config error in Next.js 16
  turbopack: {},
};

const serwistConfig = withSerwist({
  cacheOnNavigation: true,
  swSrc: "src/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV === "development",
});

export default serwistConfig(nextConfig);
