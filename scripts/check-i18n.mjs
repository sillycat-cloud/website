// Fails if a translated language file is missing keys (or array items)
// that exist in the English source file, or has a value of a different type.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const dir = join(import.meta.dirname, '..', 'src', 'langs')
const load = (file) => JSON.parse(readFileSync(join(dir, file), 'utf8'))
const source = load('en.json')

function compare(src, other, path, problems) {
  if (Array.isArray(src)) {
    if (!Array.isArray(other)) return problems.push(`${path}: expected an array`)
    if (other.length !== src.length) problems.push(`${path}: ${other.length} items, en has ${src.length}`)
    src.forEach((item, i) => i < other.length && compare(item, other[i], `${path}[${i}]`, problems))
  } else if (src && typeof src === 'object') {
    if (!other || typeof other !== 'object') return problems.push(`${path}: expected an object`)
    for (const key of Object.keys(src)) {
      if (!(key in other)) problems.push(`${path}.${key}: missing`)
      else compare(src[key], other[key], `${path}.${key}`, problems)
    }
  } else if (typeof src !== typeof other) {
    problems.push(`${path}: expected ${typeof src}, got ${typeof other}`)
  }
}

let failed = false
for (const file of readdirSync(dir).filter((f) => f.endsWith('.json') && f !== 'en.json')) {
  const problems = []
  compare(source, load(file), file.replace('.json', ''), problems)
  if (problems.length) {
    failed = true
    console.error(`${file}:\n  ${problems.join('\n  ')}`)
  } else {
    console.log(`${file}: ok`)
  }
}
process.exit(failed ? 1 : 0)
