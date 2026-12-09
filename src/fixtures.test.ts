import { expect, test } from 'vitest'
import { fixtureCount } from './fixtures'

test('fixtureCount returns 20000', () => {
  expect(fixtureCount()).toBe(20000)
})
