import { notFound } from "next/navigation"

interface Props {
  params: Promise<{ slug: string }>
}

// TODO: Phase 3 — Notion API 연동 후 실제 글 상세 구현
export default async function PostPage({ params }: Props) {
  const { slug } = await params

  if (!slug) {
    notFound()
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="text-muted-foreground">
        글 상세 페이지 (slug: {slug}) — Notion API 연동 후 구현 예정
      </p>
    </article>
  )
}
