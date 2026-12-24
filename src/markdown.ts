function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function renderInline(value: string): string {
  let html = escapeHtml(value)
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>')
  return html
}

function isUnorderedItem(line: string): boolean {
  return /^[-*] /.test(line)
}

function isOrderedItem(line: string): boolean {
  return /^\d+\. /.test(line)
}

export function renderMarkdown(markdown: string): string {
  const lines = markdown.replaceAll('\r\n', '\n').split('\n')
  const blocks: string[] = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index] ?? ''

    if (line.trim() === '') {
      index += 1
      continue
    }

    if (line.startsWith('### ')) {
      blocks.push(`<h2>${renderInline(line.slice(4).trim())}</h2>`)
      index += 1
      continue
    }

    if (isUnorderedItem(line)) {
      const items: string[] = []
      while (index < lines.length && isUnorderedItem(lines[index] ?? '')) {
        items.push(`<li>${renderInline((lines[index] ?? '').replace(/^[-*] /, ''))}</li>`)
        index += 1
      }
      blocks.push(`<ul>${items.join('')}</ul>`)
      continue
    }

    if (isOrderedItem(line)) {
      const items: string[] = []
      while (index < lines.length && isOrderedItem(lines[index] ?? '')) {
        items.push(`<li>${renderInline((lines[index] ?? '').replace(/^\d+\. /, ''))}</li>`)
        index += 1
      }
      blocks.push(`<ol>${items.join('')}</ol>`)
      continue
    }

    const paragraph: string[] = [line]
    index += 1
    while (
      index < lines.length &&
      (lines[index] ?? '').trim() !== '' &&
      !(lines[index] ?? '').startsWith('### ') &&
      !isUnorderedItem(lines[index] ?? '') &&
      !isOrderedItem(lines[index] ?? '')
    ) {
      paragraph.push(lines[index] ?? '')
      index += 1
    }
    blocks.push(`<p>${renderInline(paragraph.join(' '))}</p>`)
  }

  return blocks.join('\n')
}

export function readingTimeMinutes(markdown: string): number {
  const words = markdown
    .replace(/[#*_`]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
