import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import { essays, getEssay } from './src/content/essays.ts'
import {
  renderEssayPage,
  renderHomePage,
  renderNotFoundPage,
  viteDevAssets,
} from './src/render.ts'

const distDir = path.resolve('dist')

function collectBuiltAssets(html: string, root: string): {
  stylesheets: string[]
  scripts: string[]
} {
  const stylesheets = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]*>/g)].map((match) => {
    const href = match[0].match(/href="([^"]+)"/)?.[1] ?? ''
    return rewriteAssetPath(href, root)
  })
  const scripts = [...html.matchAll(/<script[^>]+type="module"[^>]*><\/script>/g)].map((match) => {
    const src = match[0].match(/src="([^"]+)"/)?.[1] ?? ''
    return rewriteAssetPath(src, root)
  })
  return { stylesheets, scripts }
}

function rewriteAssetPath(assetPath: string, root: string): string {
  if (!assetPath) return assetPath
  if (assetPath.startsWith('http') || assetPath.startsWith('/')) return assetPath
  return `${root}${assetPath.replace(/^\.\//, '')}`
}

function sitePages(): Plugin {
  return {
    name: 'above-the-loop-pages',
    transformIndexHtml: {
      order: 'pre',
      handler() {
        return renderHomePage({
          root: './',
          stylesheets: [],
          scripts: ['./src/main.ts'],
        })
      },
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        void (async () => {
          const url = decodeURIComponent((req.url ?? '/').split('?')[0] ?? '/')
          const match = url.match(/^\/essays\/([^/]+)\/?$/)
          if (!match) {
            next()
            return
          }

          const essay = getEssay(match[1] ?? '')
          if (!essay) {
            next()
            return
          }

          const html = await server.transformIndexHtml(
            url,
            renderEssayPage(essay, viteDevAssets('../../')),
          )
          res.statusCode = 200
          res.setHeader('Content-Type', 'text/html')
          res.end(html)
        })().catch(next)
      })
    },
    closeBundle() {
      const homePath = path.join(distDir, 'index.html')
      if (!fs.existsSync(homePath)) return

      const builtHome = fs.readFileSync(homePath, 'utf8')

      for (const essay of essays) {
        const essayDir = path.join(distDir, 'essays', essay.slug)
        fs.mkdirSync(essayDir, { recursive: true })
        const assets = collectBuiltAssets(builtHome, '../../')
        fs.writeFileSync(
          path.join(essayDir, 'index.html'),
          renderEssayPage(essay, { root: '../../', ...assets }),
        )
      }

      const notFoundAssets = collectBuiltAssets(builtHome, './')
      fs.writeFileSync(
        path.join(distDir, '404.html'),
        renderNotFoundPage({ root: './', ...notFoundAssets }),
      )
    },
  }
}

export default defineConfig({
  base: './',
  appType: 'mpa',
  plugins: [sitePages()],
})
