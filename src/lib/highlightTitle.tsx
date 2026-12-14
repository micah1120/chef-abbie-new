import { HighlightMark } from '@/components/bon/HighlightMark'

export function highlightTitleWords(title: string, wordCount = 1) {
  const parts = title.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return title
  if (parts.length <= wordCount) {
    return <HighlightMark>{title}</HighlightMark>
  }
  const head = parts.slice(0, -wordCount).join(' ')
  const tail = parts.slice(-wordCount).join(' ')
  return (
    <>
      {head}{' '}
      <HighlightMark variant={1}>{tail}</HighlightMark>
    </>
  )
}
