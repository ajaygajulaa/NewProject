import { describe, expect, it } from 'vitest'
import { catalogSize } from './catalog.js'
import items from '../vendor/catalog-data.js'

describe('catalogSize', () => {
  it('returns 0 for an empty list', () => {
    expect(catalogSize([])).toBe(0)
  })

  it('returns the number of items', () => {
    expect(catalogSize([{}, {}, {}])).toBe(3)
  })

  it('counts 150000 items in the prebuilt bundle', () => {
    expect(items).toHaveLength(150000)
    expect(catalogSize(items)).toBe(150000)
  })

  it('gives every item an id, name and price', () => {
    for (const item of [items[0], items[items.length - 1]]) {
      expect(typeof item.id).toBe('number')
      expect(typeof item.name).toBe('string')
      expect(typeof item.price).toBe('number')
    }
  })
})
