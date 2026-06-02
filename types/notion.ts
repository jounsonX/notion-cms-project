// Notion 데이터베이스 기반 블로그 포스트 타입 정의

export interface Post {
  id: string
  title: string
  category: string
  tags: string[]
  publishedAt: string
  status: "draft" | "published"
  slug: string
  notionUrl?: string
}

export interface Block {
  id: string
  type: BlockType
  content: string
  language?: string
  level?: 1 | 2 | 3
  items?: string[]
}

export type BlockType =
  | "paragraph"
  | "heading_1"
  | "heading_2"
  | "heading_3"
  | "bulleted_list_item"
  | "numbered_list_item"
  | "code"
  | "quote"
  | "divider"
  | "image"
