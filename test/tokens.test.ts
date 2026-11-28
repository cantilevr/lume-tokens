import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

execFileSync('node', ['build.ts'], { stdio: 'ignore' })

type Row = { token: string; variable: string; value: string }

const documented = (): Row[] => {
  const readme = readFileSync('docs/README.md', 'utf8')
  const table = readme.split('## The tokens')[1].split('\n\n').find((part) => part.startsWith('| Token'))!
  const names = (cell: string) => [...cell.matchAll(/`([^`]+)`/g)].map((m) => m[1])
  return table
    .split('\n')
    .slice(2)
    .flatMap((line) => {
      const [token, variable, value] = line.split('|').slice(1, 4)
      const tokens = names(token)
      const variables = names(variable)
      assert.equal(tokens.length, variables.length, line)
      return tokens.map((t, i) => ({ token: t, variable: variables[i], value: names(value)[0] }))
    })
}

const block = (css: string, selector: string) => {
  const start = css.indexOf(`${selector} {`)
  assert.notEqual(start, -1, `no ${selector} block`)
  return css.slice(start, css.indexOf('}', start))
}

test('tokens.css has every documented token under its variable', () => {
  const root = block(readFileSync('dist/tokens.css', 'utf8'), ':root')
  const rows = documented()
  assert.equal(rows.length, 29)
  for (const { variable, value } of rows) assert.ok(root.includes(`  ${variable}: ${value};\n`), `${variable}: ${value}`)
})

test('tokens.css raises the control height to 44px on touch', () => {
  const touch = block(readFileSync('dist/tokens.css', 'utf8'), '[data-pointer="touch"]')
  assert.match(touch, /--control-height: 44px;/)
})

test('the module exports every documented token in camelCase', async () => {
  const tokens: Record<string, Record<string, string>> = await import('../dist/index.js')
  assert.deepEqual(Object.keys(tokens).sort(), ['color', 'font', 'radius', 'size'])
  for (const { token, value } of documented()) {
    const [group, name] = token.split('.')
    const key = name.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())
    assert.equal(tokens[group][key], value, token)
  }
  assert.equal(tokens.color.primaryForeground, '#fafafa')
  assert.equal(tokens.color.sidebarAccentForeground, '#171717')
  assert.equal(tokens.size.control, '36px')
  assert.equal(tokens.size.controlTouch, '44px')
})

test('the build outputs are git-ignored', () => {
  for (const file of ['dist/tokens.css', 'dist/index.js', 'dist/index.d.ts']) {
    execFileSync('git', ['check-ignore', '--quiet', file])
  }
})
