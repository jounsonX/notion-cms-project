import type { Post, Block, BlockType } from "@/types/notion"
import { getNotionApiKey, getNotionDatabaseId } from "@/lib/env"

const NOTION_VERSION = "2022-06-28"

async function notionFetch(path: string, body?: object, fetchOptions?: RequestInit) {
  const res = await fetch(`https://api.notion.com/v1${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${getNotionApiKey()}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    next: { revalidate: 60 },
    ...fetchOptions,
  })

  if (!res.ok) {
    const err = await res.json()
    throw new Error(`Notion API 오류 [${res.status}]: ${err.message}`)
  }

  return res.json()
}

function mapPageToPost(page: any): Post {
  const props = page.properties

  // Notion DB 필드명 오타(Catagory) 양쪽 모두 대응
  const category =
    props?.Category?.select?.name ??
    props?.Catagory?.select?.name ??
    ""

  const status = props?.Status?.select?.name === "발행됨" ? "published" : "draft"

  return {
    id: page.id,
    slug: page.id.replace(/-/g, ""),
    title: props?.Title?.title?.[0]?.plain_text ?? "",
    category,
    tags: props?.Tags?.multi_select?.map((t: any) => t.name) ?? [],
    publishedAt: props?.Published?.date?.start ?? "",
    status,
    notionUrl: `https://notion.so/${page.id.replace(/-/g, "")}`,
  }
}

function mapBlockToBlock(block: any): Block | null {
  const type: BlockType = block.type

  const supportedTypes: BlockType[] = [
    "paragraph",
    "heading_1",
    "heading_2",
    "heading_3",
    "bulleted_list_item",
    "numbered_list_item",
    "code",
    "quote",
    "divider",
    "image",
  ]

  if (!supportedTypes.includes(type)) return null

  const blockData = block[type]

  // 리치 텍스트 → plain text 변환
  const richToText = (richText: any[]): string =>
    richText?.map((t: any) => t.plain_text).join("") ?? ""

  if (type === "divider") {
    return { id: block.id, type, content: "" }
  }

  if (type === "image") {
    const url =
      blockData?.type === "external"
        ? blockData.external?.url
        : blockData?.file?.url ?? ""
    const caption = richToText(blockData?.caption)
    return { id: block.id, type, content: url, items: caption ? [caption] : [] }
  }

  if (type === "code") {
    return {
      id: block.id,
      type,
      content: richToText(blockData?.rich_text),
      language: blockData?.language ?? "plaintext",
    }
  }

  if (type === "heading_1") return { id: block.id, type, content: richToText(blockData?.rich_text), level: 1 }
  if (type === "heading_2") return { id: block.id, type, content: richToText(blockData?.rich_text), level: 2 }
  if (type === "heading_3") return { id: block.id, type, content: richToText(blockData?.rich_text), level: 3 }

  return {
    id: block.id,
    type,
    content: richToText(blockData?.rich_text),
  }
}

// 전체 발행 글 목록 조회 (Status = 발행됨, 발행일 내림차순)
export async function getPosts(): Promise<Post[]> {
  const data = await notionFetch(`/databases/${getNotionDatabaseId()}/query`, {
    filter: {
      property: "Status",
      select: { equals: "발행됨" },
    },
    sorts: [{ property: "Published", direction: "descending" }],
  })

  return data.results.map(mapPageToPost)
}

// 특정 글 메타데이터 조회
export async function getPost(pageId: string): Promise<Post> {
  const page = await notionFetch(`/pages/${pageId}`)
  return mapPageToPost(page)
}

// 특정 글 블록 콘텐츠 조회 (페이지네이션 처리)
export async function getPostBlocks(pageId: string): Promise<Block[]> {
  const blocks: Block[] = []
  let cursor: string | undefined

  do {
    const data = await notionFetch(
      `/blocks/${pageId}/children?page_size=100${cursor ? `&start_cursor=${cursor}` : ""}`
    )

    for (const block of data.results) {
      const mapped = mapBlockToBlock(block)
      if (mapped) blocks.push(mapped)
    }

    cursor = data.has_more ? data.next_cursor : undefined
  } while (cursor)

  return blocks
}

// 카테고리 목록 조회 (중복 제거, 빈 값 제외)
export async function getCategories(): Promise<string[]> {
  const posts = await getPosts()
  const categories = posts.map((p) => p.category).filter(Boolean)
  return [...new Set(categories)]
}

// 전체 글 목록 조회 (초안 포함, 캐시 없음 — 관리자 전용)
export async function getAllPosts(): Promise<Post[]> {
  const data = await notionFetch(
    `/databases/${getNotionDatabaseId()}/query`,
    { sorts: [{ property: "Published", direction: "descending" }] },
    { cache: "no-store" }
  )

  return data.results.map(mapPageToPost)
}

// 카테고리별 글 목록 조회
export async function getPostsByCategory(category: string): Promise<Post[]> {
  const data = await notionFetch(`/databases/${getNotionDatabaseId()}/query`, {
    filter: {
      and: [
        { property: "Status", select: { equals: "발행됨" } },
        { property: "Category", select: { equals: category } },
      ],
    },
    sorts: [{ property: "Published", direction: "descending" }],
  })

  // Catagory 오타 대응 — Category 결과가 없으면 Catagory로 재시도
  if (data.results.length === 0) {
    const fallback = await notionFetch(`/databases/${getNotionDatabaseId()}/query`, {
      filter: {
        and: [
          { property: "Status", select: { equals: "발행됨" } },
          { property: "Catagory", select: { equals: category } },
        ],
      },
      sorts: [{ property: "Published", direction: "descending" }],
    })
    return fallback.results.map(mapPageToPost)
  }

  return data.results.map(mapPageToPost)
}
