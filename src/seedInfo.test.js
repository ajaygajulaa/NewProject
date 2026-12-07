import { readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { seedRowCount } from './seedInfo.js'

const seedPath = new URL('../data/seed.sql', import.meta.url)

describe('seedRowCount', () => {
  it('returns 150000', () => {
    expect(seedRowCount()).toBe(150000)
  })

  it('matches the number of rows in data/seed.sql', () => {
    const sql = readFileSync(seedPath, 'utf8')
    const rows = sql.split('\n').filter((l) => l.startsWith('('))
    expect(sql).toContain('INSERT INTO products VALUES')
    expect(rows).toHaveLength(seedRowCount())
  })

  it('has a seed file of roughly 9 MB', () => {
    const mb = statSync(seedPath).size / 1e6
    expect(mb).toBeGreaterThan(7)
    expect(mb).toBeLessThan(11)
  })
})
