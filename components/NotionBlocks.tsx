import Image from "next/image"
import { createHighlighter, createJavaScriptRegexEngine } from "shiki"
import type { Block } from "@/types/notion"
import { cn } from "@/lib/utils"

// JS 정규식 엔진으로 highlighter 생성 — Wasm/jest-worker 의존성 제거
let highlighterPromise: ReturnType<typeof createHighlighter> | null = null

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["github-light", "github-dark"],
      langs: ["javascript", "typescript", "tsx", "jsx", "html", "css", "json", "bash", "shell", "python", "java", "go", "rust", "sql", "yaml", "markdown", "plaintext"],
      engine: createJavaScriptRegexEngine(),
    })
  }
  return highlighterPromise
}

// 코드 블록 — 서버 컴포넌트에서 shiki로 하이라이팅
async function CodeBlock({ content, language }: { content: string; language?: string }) {
  const lang = language ?? "plaintext"

  let html: string
  try {
    const highlighter = await getHighlighter()
    const loadedLangs = highlighter.getLoadedLanguages()
    const safeLang = loadedLangs.includes(lang as never) ? lang : "plaintext"
    html = highlighter.codeToHtml(content, {
      lang: safeLang,
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: false,
    })
  } catch {
    // 하이라이팅 실패 시 plain pre/code로 폴백
    html = `<pre class="shiki shiki-themes"><code>${content.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>`
  }

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-border text-sm">
      {lang !== "plaintext" && (
        <div className="border-b border-border bg-muted px-4 py-1.5 text-xs text-muted-foreground">
          {lang}
        </div>
      )}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  )
}

// 단일 블록 렌더링
async function NotionBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "paragraph":
      return block.content ? (
        <p className="my-4 leading-7 text-foreground">{block.content}</p>
      ) : (
        <br />
      )

    case "heading_1":
      return (
        <h1 className="mt-10 mb-4 text-3xl font-bold tracking-tight text-foreground">
          {block.content}
        </h1>
      )

    case "heading_2":
      return (
        <h2 className="mt-8 mb-3 text-2xl font-semibold tracking-tight text-foreground">
          {block.content}
        </h2>
      )

    case "heading_3":
      return (
        <h3 className="mt-6 mb-2 text-xl font-semibold text-foreground">
          {block.content}
        </h3>
      )

    case "bulleted_list_item":
      return (
        <li className="my-1 ml-6 list-disc leading-7 text-foreground">
          {block.content}
        </li>
      )

    case "numbered_list_item":
      return (
        <li className="my-1 ml-6 list-decimal leading-7 text-foreground">
          {block.content}
        </li>
      )

    case "code":
      return <CodeBlock content={block.content} language={block.language} />

    case "quote":
      return (
        <blockquote className="my-6 border-l-4 border-primary pl-4 italic text-muted-foreground">
          {block.content}
        </blockquote>
      )

    case "divider":
      return <hr className="my-8 border-border" />

    case "image":
      return block.content ? (
        <figure className="my-6">
          <div className="relative overflow-hidden rounded-lg">
            <Image
              src={block.content}
              alt={block.items?.[0] ?? "이미지"}
              width={800}
              height={450}
              className="w-full object-cover"
              unoptimized={block.content.startsWith("https://prod-files-secure")}
            />
          </div>
          {block.items?.[0] && (
            <figcaption className="mt-2 text-center text-sm text-muted-foreground">
              {block.items[0]}
            </figcaption>
          )}
        </figure>
      ) : null

    default:
      return null
  }
}

// 연속된 list_item을 ul/ol로 감싸는 래퍼
function groupBlocks(blocks: Block[]): Array<Block | Block[]> {
  const result: Array<Block | Block[]> = []
  let i = 0

  while (i < blocks.length) {
    const block = blocks[i]

    if (block.type === "bulleted_list_item" || block.type === "numbered_list_item") {
      const group: Block[] = [block]
      while (
        i + 1 < blocks.length &&
        blocks[i + 1].type === block.type
      ) {
        i++
        group.push(blocks[i])
      }
      result.push(group)
    } else {
      result.push(block)
    }
    i++
  }

  return result
}

// 메인 렌더러 컴포넌트
export async function NotionBlocks({
  blocks,
  className,
}: {
  blocks: Block[]
  className?: string
}) {
  const grouped = groupBlocks(blocks)

  return (
    <article className={cn("max-w-none", className)}>
      {await Promise.all(
        grouped.map(async (item, idx) => {
          // 리스트 그룹
          if (Array.isArray(item)) {
            const isBulleted = item[0].type === "bulleted_list_item"
            const Tag = isBulleted ? "ul" : "ol"
            return (
              <Tag key={idx} className="my-4 space-y-1">
                {await Promise.all(
                  item.map(async (block) => (
                    <NotionBlock key={block.id} block={block} />
                  ))
                )}
              </Tag>
            )
          }
          // 단일 블록
          return <NotionBlock key={item.id} block={item} />
        })
      )}
    </article>
  )
}
