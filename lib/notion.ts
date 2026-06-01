// Notion API 호출 레이어
// 환경 변수: NOTION_API_KEY, NOTION_DATABASE_ID
// Phase 1에서 구현 예정

import type { Post, Block } from "@/types/notion"

// 전체 발행 글 목록 조회 (Status = 발행됨, 발행일 내림차순)
export async function getPosts(): Promise<Post[]> {
  throw new Error("미구현: Notion API 연동 후 구현")
}

// 특정 글 메타데이터 조회
export async function getPost(pageId: string): Promise<Post> {
  throw new Error("미구현: Notion API 연동 후 구현")
}

// 특정 글 블록 콘텐츠 조회
export async function getPostBlocks(pageId: string): Promise<Block[]> {
  throw new Error("미구현: Notion API 연동 후 구현")
}

// 카테고리 목록 조회 (중복 제거)
export async function getCategories(): Promise<string[]> {
  throw new Error("미구현: Notion API 연동 후 구현")
}

// 카테고리별 글 목록 조회
export async function getPostsByCategory(category: string): Promise<Post[]> {
  throw new Error("미구현: Notion API 연동 후 구현")
}
