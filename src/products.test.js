import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { countProducts } from './products.js'
import { products } from '../vendor/products-data.js'

describe('countProducts', () => {
  it('returns 0 for an empty list', () => {
    expect(countProducts([])).toBe(0)
  })
  it('returns the number of rows', () => {
    expect(countProducts([{}, {}, {}])).toBe(3)
  })
  it('counts the 500 vendor products', () => {
    expect(countProducts(products)).toBe(500)
  })
  it('counts 2,000 data rows in products.csv under its header', () => {
    const lines = readFileSync('data/products.csv', 'utf8').trim().split('\n')
    expect(lines[0]).toBe('id,name,price')
    expect(countProducts(lines.slice(1))).toBe(2000)
    expect(lines[1]).toMatch(/^1,Product 1,\d+\.\d\d$/)
  })
})
