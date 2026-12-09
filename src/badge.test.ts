import { describe, expect, it } from 'vitest'
import { badgeLabel } from './badge'

describe('badgeLabel', () => {
  it('returns "3 new" for 3', () => {
    expect(badgeLabel(3)).toBe('3 new')
  })
})
