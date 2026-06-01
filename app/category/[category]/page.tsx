import { notFound } from "next/navigation"

interface Props {
  params: Promise<{ category: string }>
}

// TODO: Phase 4 — Notion API 연동 후 카테고리별 글 목록 구현
export default async function CategoryPage({ params }: Props) {
  const { category } = await params

  if (!category) {
    notFound()
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight">{category}</h1>
      <p className="mt-4 text-muted-foreground">
        카테고리 페이지 — Notion API 연동 후 글 목록이 표시됩니다.
      </p>
    </div>
  )
}
