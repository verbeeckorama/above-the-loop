import { essaysNewestFirst, foundingEssay, type Essay } from './content/essays.ts'
import { readingTimeMinutes, renderMarkdown } from './markdown.ts'

const SITE_NAME = 'Above the Loop'
const AUTHOR = 'Hans Verbeeck'
const EMAIL = 'hans@abovetheloop.eu'

type PageAssets = {
  root: string
  stylesheets: string[]
  scripts: string[]
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function essayHref(root: string, slug: string): string {
  return `${root}essays/${slug}/`
}

function layout(options: {
  title: string
  description: string
  assets: PageAssets
  body: string
}): string {
  const { title, description, assets, body } = options
  const stylesheetTags = assets.stylesheets
    .map((href) => `<link rel="stylesheet" href="${href}">`)
    .join('\n    ')
  const scriptTags = assets.scripts
    .map((src) => `<script type="module" src="${src}"></script>`)
    .join('\n    ')

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="author" content="${AUTHOR}" />
    <link rel="icon" href="${assets.root}favicon.svg" type="image/svg+xml" />
    ${stylesheetTags}
    ${scriptTags}
  </head>
  <body>
    <a class="skip-link" href="#content">Skip to content</a>
    ${renderHeader(assets.root)}
    ${body}
    ${renderFooter(assets.root)}
  </body>
</html>
`
}

function renderHeader(root: string): string {
  return `<header class="site-header">
      <div class="site-header__inner">
        <a class="wordmark" href="${root}">${SITE_NAME}</a>
        <nav class="site-nav" aria-label="Primary">
          <a href="${root}#essays">Essays</a>
          <a href="${root}#about">About</a>
          <a href="${root}#talk">Let's talk</a>
        </nav>
      </div>
    </header>`
}

function renderFooter(root: string): string {
  return `<footer class="site-footer">
      <div class="site-footer__inner">
        <p>${SITE_NAME} is a personal notebook by ${AUTHOR}.</p>
        <p><a href="mailto:${EMAIL}">${EMAIL}</a></p>
        <p><a href="${root}">Home</a></p>
      </div>
    </footer>`
}

function renderEssayCard(essay: Essay, root: string): string {
  const minutes = readingTimeMinutes(essay.body)
  return `<article class="essay-card">
          <p class="meta">${escapeHtml(essay.tag)} · <time datetime="${escapeHtml(essay.dateIso)}">${escapeHtml(essay.date)}</time> · ${minutes} min read</p>
          <h3><a href="${essayHref(root, essay.slug)}">${escapeHtml(essay.title)}</a></h3>
          <p>${escapeHtml(essay.subtitle)}</p>
          <p><a class="text-link" href="${essayHref(root, essay.slug)}">Read essay</a></p>
        </article>`
}

export function renderHomePage(assets: PageAssets): string {
  const founding = foundingEssay()
  const essayCards = essaysNewestFirst()
    .map((essay) => renderEssayCard(essay, assets.root))
    .join('\n        ')

  const body = `<main id="content">
      <section class="hero">
        <p class="kicker">A personal notebook by ${AUTHOR}</p>
        <h1>We are currently in the loop. Soon we will all be above it.</h1>
        <p class="lede">Above the Loop is Hans Verbeeck's personal notebook on how leadership, organisations, and individual roles evolve as routine execution moves inside automated loops. Twice a week, it examines what changes when the work of execution moves into software and people are asked to design, govern, and take responsibility for the system.</p>
        <p><a class="button" href="${essayHref(assets.root, founding.slug)}">Read the founding essay</a></p>
      </section>

      <section class="section" id="essays">
        <div class="section__heading">
          <h2>Essays</h2>
          <p>Published twice a week.</p>
        </div>
        <div class="essay-list">
        ${essayCards}
        </div>
      </section>

      <section class="section" id="about">
        <div class="section__heading">
          <h2>About</h2>
        </div>
        <div class="prose">
          <p>Hans Verbeeck is based in Belgium. He writes <em>Above the Loop</em> twice a week: a personal notebook on how AI is changing leadership, organisations, and the substance of every individual role as routine execution moves inside automated loops.</p>
          <p>The essays are written in a personal capacity. They are a place to think in public, not a firm, a practice, or a product.</p>
        </div>
      </section>

      <section class="section section--talk" id="talk">
        <div class="section__heading">
          <h2>Let's talk</h2>
        </div>
        <div class="prose">
          <p>If you are a CEO, board member, or practitioner wrestling with these questions, I would welcome hearing what you are seeing and where the friction lies.</p>
          <p>Write to <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
        </div>
      </section>
    </main>`

  return layout({
    title: `${SITE_NAME} — ${AUTHOR}`,
    description:
      "Hans Verbeeck's personal notebook on how leadership, organisations, and individual roles evolve as routine execution moves inside automated loops.",
    assets,
    body,
  })
}

export function renderEssayPage(essay: Essay, assets: PageAssets): string {
  const minutes = readingTimeMinutes(essay.body)
  const others = essaysNewestFirst().filter((item) => item.slug !== essay.slug)
  const more =
    others.length === 0
      ? ''
      : `<aside class="more-essays">
          <h2>More essays</h2>
          <ul>
            ${others
              .map(
                (item) =>
                  `<li><a href="${essayHref(assets.root, item.slug)}">${escapeHtml(item.title)}</a></li>`,
              )
              .join('')}
          </ul>
        </aside>`

  const body = `<main id="content" class="essay-page">
      <article class="essay">
        <p class="meta">${escapeHtml(essay.tag)} · <time datetime="${escapeHtml(essay.dateIso)}">${escapeHtml(essay.date)}</time> · ${minutes} min read</p>
        <h1>${escapeHtml(essay.title)}</h1>
        <p class="essay__subtitle">${escapeHtml(essay.subtitle)}</p>
        <div class="prose essay__body">
          ${renderMarkdown(essay.body)}
        </div>
        <p class="essay__back"><a class="text-link" href="${assets.root}#essays">Back to essays</a></p>
      </article>
      ${more}
    </main>`

  return layout({
    title: essay.title === SITE_NAME ? `${essay.title} — ${AUTHOR}` : `${essay.title} — ${SITE_NAME}`,
    description: essay.subtitle,
    assets,
    body,
  })
}

export function renderNotFoundPage(assets: PageAssets): string {
  const body = `<main id="content" class="essay-page">
      <article class="essay">
        <p class="kicker">Not found</p>
        <h1>This page is not here.</h1>
        <p class="lede">The essay or page you asked for may have moved. Return to the notebook and continue from there.</p>
        <p><a class="button" href="${assets.root}">Back to Above the Loop</a></p>
      </article>
    </main>`

  return layout({
    title: `Page not found — ${SITE_NAME}`,
    description: 'The requested page could not be found.',
    assets,
    body,
  })
}

export function viteDevAssets(root: string): PageAssets {
  return {
    root,
    stylesheets: [],
    scripts: ['/src/main.ts'],
  }
}
