import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const root = fileURLToPath(new URL('.', import.meta.url))

// 仓库只存 base64 文本，构建和本地预览时还原成 public/templates/inkpai/<id>.webp
function inkpaiThumbs(): Plugin {
  const srcDir = path.join(root, 'assets/inkpai-thumbs')
  const decode = (outDir: string) => {
    const files = readdirSync(srcDir).filter((name) => name.endsWith('.webp.b64'))
    if (files.length !== 95) throw new Error(`assets/inkpai-thumbs 应有 95 张缩略图，实际 ${files.length} 张`)
    mkdirSync(outDir, { recursive: true })
    for (const name of files) {
      const bytes = Buffer.from(readFileSync(path.join(srcDir, name), 'utf8'), 'base64')
      const target = path.join(outDir, name.slice(0, -'.b64'.length))
      if (existsSync(target) && readFileSync(target).equals(bytes)) continue
      writeFileSync(target, bytes)
    }
  }
  const decodePublic = () => decode(path.join(root, 'public/templates/inkpai'))
  let previewDir = path.join(root, 'dist/templates/inkpai')
  return {
    name: 'inkpai-thumbs',
    // dev 服务在 configureServer 之前就记下 public 文件清单，所以要更早还原
    configResolved(config) {
      previewDir = path.resolve(config.root, config.build.outDir, 'templates/inkpai')
      decodePublic()
    },
    buildStart: decodePublic,
    configureServer: decodePublic,
    configurePreviewServer() {
      decodePublic()
      if (existsSync(path.dirname(previewDir))) decode(previewDir)
    },
  }
}

export default defineConfig({
  plugins: [inkpaiThumbs(), react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.join(root, 'src'),
    },
  },
})
