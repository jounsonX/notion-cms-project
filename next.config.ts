import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Notion 첨부 이미지
      { protocol: "https", hostname: "prod-files-secure.s3.us-west-2.amazonaws.com" },
      // Notion 외부 이미지 (External URL)
      { protocol: "https", hostname: "*.notion.so" },
      { protocol: "https", hostname: "www.notion.so" },
    ],
  },
};

export default nextConfig;
