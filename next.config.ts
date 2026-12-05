import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/langgraph",
  trailingSlash: true,
};

export default nextConfig;
