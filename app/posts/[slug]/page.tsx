import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import { getPosts, getPost, getPostBlocks } from "@/lib/notion"
import { NotionBlocks } from "@/components/NotionBlocks"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

export const revalidate = 60

interface Props {
  params: Promise<{ slug: string }>
}

function formatDate(dateStr: string): string {
  if (!dateStr) return ""
  return new Date(dateStr).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  try {
    const post = await getPost(slug)
    return {
      title: post.title,
      description: `${post.category ? `[${post.category}] ` : ""}${post.tags.join(", ")}`,
      openGraph: {
        title: post.title,
        type: "article",
        publishedTime: post.publishedAt,
        tags: post.tags,
      },
    }
  } catch {
    return { title: "글을 찾을 수 없습니다" }
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params

  // slug가 페이지 ID 기반(32자 hex)인지 확인
  let post
  try {
    // slug → pageId 변환 (하이픈 삽입: 8-4-4-4-12)
    const pageId = slug.replace(
      /^([0-9a-f]{8})([0-9a-f]{4})([0-9a-f]{4})([0-9a-f]{4})([0-9a-f]{12})$/,
      "$1-$2-$3-$4-$5"
    )
    post = await getPost(pageId)
  } catch {
    notFound()
  }

  if (post.status !== "published") notFound()

  const blocks = await getPostBlocks(post.id)

  // 이전/다음 글 계산
  const allPosts = await getPosts()
  const currentIdx = allPosts.findIndex((p) => p.id === post.id)
  const prevPost = currentIdx < allPosts.length - 1 ? allPosts[currentIdx + 1] : null
  const nextPost = currentIdx > 0 ? allPosts[currentIdx - 1] : null

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      {/* 글 헤더 */}
      <header className="mb-8">
        {post.category && (
          <Badge variant="secondary" className="mb-4">
            {post.category}
          </Badge>
        )}
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {post.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
          {post.publishedAt && (
            <span className="ml-auto flex items-center gap-1.5 text-sm text-muted-foreground">
              <CalendarIcon className="h-3.5 w-3.5" />
              {formatDate(post.publishedAt)}
            </span>
          )}
        </div>
        <hr className="mt-6 border-border" />
      </header>

      {/* 본문 */}
      {blocks.length > 0 ? (
        <NotionBlocks blocks={blocks} />
      ) : (
        <p className="text-muted-foreground">본문이 없습니다.</p>
      )}

      {/* 이전/다음 네비게이션 */}
      <nav className="mt-12 border-t border-border pt-8">
        <div className="flex items-stretch justify-between gap-4">
          {prevPost ? (
            <Link
              href={`/posts/${prevPost.slug}`}
              className="group flex max-w-[45%] flex-col gap-1 rounded-lg border border-border p-4 transition-colors hover:bg-muted"
            >
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <ChevronLeftIcon className="h-3.5 w-3.5" />
                이전 글
              </span>
              <span className="line-clamp-2 text-sm font-medium group-hover:text-primary">
                {prevPost.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextPost ? (
            <Link
              href={`/posts/${nextPost.slug}`}
              className="group ml-auto flex max-w-[45%] flex-col items-end gap-1 rounded-lg border border-border p-4 transition-colors hover:bg-muted"
            >
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                다음 글
                <ChevronRightIcon className="h-3.5 w-3.5" />
              </span>
              <span className="line-clamp-2 text-right text-sm font-medium group-hover:text-primary">
                {nextPost.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </nav>
    </div>
  )
}
