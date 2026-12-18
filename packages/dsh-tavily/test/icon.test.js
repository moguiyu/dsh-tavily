import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const packageRoot = new URL('../', import.meta.url)
const manifest = JSON.parse(readFileSync(new URL('package.json', packageRoot), 'utf8'))
const iconPath = manifest.icon
const icon = readFileSync(new URL(iconPath, packageRoot), 'utf8')

test('the package exposes and packs the T-Route plugin icon', () => {
  assert.equal(iconPath, './icon.svg')
  assert.equal(manifest.exports['./icon'], iconPath)
  assert.ok(manifest.files.includes('icon.svg'), 'icon.svg must be listed in files')
  assert.ok(Buffer.byteLength(icon) > 0, 'icon.svg must not be empty')
  assert.ok(Buffer.byteLength(icon) <= 256 * 1024, 'icon.svg must respect the 256 KiB limit')
})

test('the plugin icon meets the DSH artwork contract', () => {
  assert.match(icon, /\bwidth="36"/)
  assert.match(icon, /\bheight="36"/)
  assert.match(icon, /\bviewBox="0 0 36 36"/)
  assert.doesNotMatch(icon, /<(?:script|style|image|foreignObject|text|animate|animateTransform|set|filter)\b/i)
  assert.doesNotMatch(icon, /\s(?:href|xlink:href)\s*=/i)
  assert.doesNotMatch(icon, /\son[a-z]+\s*=/i)
})
