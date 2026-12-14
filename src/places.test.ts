import { expect, test } from 'vitest'
import { cities, placeCount } from './places'

test('placeCount returns 11000', () => {
  expect(placeCount()).toBe(11000)
})

test('each city has 1100 places with the expected first and last entries', () => {
  expect(cities).toHaveLength(10)
  cities.forEach((places, i) => {
    const cc = String(i + 1).padStart(2, '0')
    expect(places).toHaveLength(1100)
    expect(places[0]).toEqual({ id: 1, code: `C${cc}-0001`, name: `City ${i + 1} place 1`, population: 10 })
    expect(places[1099]).toEqual({ id: 1100, code: `C${cc}-1100`, name: `City ${i + 1} place 1100`, population: 11000 })
  })
})
