import { expect, test } from 'vitest'
import { zoneCount } from './zones'

test('zoneCount returns 14', () => {
  expect(zoneCount()).toBe(14)
})
