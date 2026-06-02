import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // shiki wasm 로더가 Turbopack jest-worker와 충돌하는 문제 방지
  serverExternalPackages: ["shiki"],
  images: {
    remotePatterns: [
      // Notion 첨부 이미지 (S3 서명 URL)
      { protocol: "https", hostname: "prod-files-secure.s3.us-west-2.amazonaws.com" },
      // Notion 외부/임베드 이미지
      { protocol: "https", hostname: "*.notion.so" },
      // Notion 구버전 정적 CDN
      { protocol: "https", hostname: "secure.notion-static.com" },
    ],
  },
};

export default nextConfig;
