import { describe, expect, it } from 'vitest'

import { moveItem } from './order'

describe('moveItem', () => {
  const items = ['a', 'b', 'c']

  it('1つ下へ動かす', () => {
    expect(moveItem(items, 0, 1)).toEqual(['b', 'a', 'c'])
  })

  it('1つ上へ動かす', () => {
    expect(moveItem(items, 2, -1)).toEqual(['a', 'c', 'b'])
  })

  it('先頭を上へ動かしても、並びは変わらない', () => {
    expect(moveItem(items, 0, -1)).toEqual(['a', 'b', 'c'])
  })

  it('末尾を下へ動かしても、並びは変わらない', () => {
    expect(moveItem(items, 2, 1)).toEqual(['a', 'b', 'c'])
  })

  it('範囲外の index では、並びは変わらない', () => {
    expect(moveItem(items, 5, -1)).toEqual(['a', 'b', 'c'])
    expect(moveItem(items, -1, 1)).toEqual(['a', 'b', 'c'])
  })

  it('元の配列を書き換えない', () => {
    moveItem(items, 0, 1)
    expect(items).toEqual(['a', 'b', 'c'])
  })
})
