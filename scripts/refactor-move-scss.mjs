import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const SRC_DIR = path.join(ROOT, 'src')
const ASSETS_DIR = path.join(SRC_DIR, 'assets')

function walk(dir) {
  const out = []
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name)
    if (ent.isDirectory()) out.push(...walk(p))
    else out.push(p)
  }
  return out
}

function toKebabCase(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase()
}

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true })
}

function relFromSrc(abs) {
  return path.relative(SRC_DIR, abs).replaceAll('\\', '/')
}

function pickAssetsPath(vueAbsPath) {
  const rel = relFromSrc(vueAbsPath)
  const baseName = path.basename(rel, '.vue')
  const kebab = toKebabCase(baseName)

  // src/modules/{module}/...
  const m = rel.match(/^modules\/([^/]+)\//)
  if (m) {
    const moduleName = m[1]
    return `@/assets/${moduleName}/${kebab}.scss`
  }

  // src/common/...
  if (rel.startsWith('common/')) {
    return `@/assets/common/${kebab}.scss`
  }

  // fallback
  return `@/assets/common/${kebab}.scss`
}

function vueHasStyleScss(content) {
  return /<style\b[^>]*\blang=["']scss["'][^>]*>/i.test(content)
}

function isOnlyUseAssets(styleContent) {
  const stripped = styleContent
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
  if (stripped.length === 0) return true
  if (stripped.length === 1 && /^@use\s+['"]@\/assets\/.+['"]\s*;?$/.test(stripped[0])) return true
  return false
}

function updateVueFile(vueAbsPath) {
  const raw = fs.readFileSync(vueAbsPath, 'utf8')
  if (!vueHasStyleScss(raw)) return { changed: false }

  const styleRe = /<style\b([^>]*)\blang=["']scss["']([^>]*)>([\s\S]*?)<\/style>/gi
  let match
  let changed = false
  let next = raw

  // Only handle first scss style block (project convention)
  match = styleRe.exec(raw)
  if (!match) return { changed: false }

  const before = match[0]
  const attrs1 = match[1] ?? ''
  const attrs2 = match[2] ?? ''
  const styleContent = match[3] ?? ''

  if (isOnlyUseAssets(styleContent)) return { changed: false }

  const assetsImport = pickAssetsPath(vueAbsPath)
  const assetsAbs = path.join(SRC_DIR, assetsImport.replace('@/','').replaceAll('/', path.sep))
  ensureDir(path.dirname(assetsAbs))

  const banner = `// AUTO-GENERATED from ${relFromSrc(vueAbsPath)} - moved from <style scoped lang="scss">\n`
  const fileExists = fs.existsSync(assetsAbs)
  if (fileExists) {
    // append to avoid clobbering existing styles
    fs.appendFileSync(assetsAbs, `\n\n${banner}${styleContent.trim()}\n`)
  } else {
    fs.writeFileSync(assetsAbs, `${banner}${styleContent.trim()}\n`, 'utf8')
  }

  const scopedAttr = /scoped/i.test(`${attrs1} ${attrs2}`) ? ' scoped' : ''
  const replacement = `<style${scopedAttr} lang="scss">\n@use '${assetsImport}';\n</style>`
  next = raw.replace(before, replacement)
  changed = next !== raw
  if (changed) fs.writeFileSync(vueAbsPath, next, 'utf8')

  return { changed, assetsImport }
}

const vueFiles = walk(SRC_DIR).filter((p) => p.endsWith('.vue'))
let changedCount = 0
const touched = []

for (const f of vueFiles) {
  const res = updateVueFile(f)
  if (res.changed) {
    changedCount++
    touched.push({ file: relFromSrc(f), assets: res.assetsImport })
  }
}

console.log(`Moved inline SCSS for ${changedCount} Vue files.`)
for (const t of touched) console.log(`- ${t.file} -> ${t.assets}`)

