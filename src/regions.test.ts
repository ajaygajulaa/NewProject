import { describe, expect, it } from 'vitest'
import { regionCount } from './regions'

const modules = import.meta.glob<Record<string, unknown[]>>('./regions/region-*.ts', { eager: true })

describe('regions', () => {
  it('regionCount returns 12', () => {
    expect(regionCount()).toBe(12)
  })

  it('has 12 region files each exporting 1000 locations', () => {
    const entries = Object.entries(modules)
    expect(entries).toHaveLength(12)
    for (const [, mod] of entries) {
      const lists = Object.values(mod).filter(Array.isArray)
      expect(lists).toHaveLength(1)
      expect(lists[0]).toHaveLength(1000)
    }
  })

  it('formats the first and last location of a file', () => {
    const list = modules['./regions/region-03.ts'].region03 as unknown[]
    expect(list[0]).toEqual({ id: 1, code: 'R03-0001', label: 'Region 3 location 1' })
    expect(list[999]).toEqual({ id: 1000, code: 'R03-1000', label: 'Region 3 location 1000' })
  })
})
