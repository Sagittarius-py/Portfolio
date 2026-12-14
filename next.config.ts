import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  // GitHub Pages serves the site from /Portfolio
  basePath: process.env.NODE_ENV === "production" ? "/Portfolio" : "",
};

export default config;
