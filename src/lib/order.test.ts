import { describe, expect, it } from 'vitest'

import { moveItem, reorderIds, sortByIds } from './order'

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

describe('reorderIds', () => {
  const ids = ['a', 'b', 'c']

  it('下へ動かすと、動かし先の後ろに入る', () => {
    expect(reorderIds(ids, 'a', 'c')).toEqual(['b', 'c', 'a'])
  })

  it('上へ動かすと、動かし先の前に入る', () => {
    expect(reorderIds(ids, 'c', 'a')).toEqual(['c', 'a', 'b'])
  })

  it('隣と入れ替える', () => {
    expect(reorderIds(ids, 'a', 'b')).toEqual(['b', 'a', 'c'])
  })

  it('同じ項目なら null', () => {
    expect(reorderIds(ids, 'b', 'b')).toBeNull()
  })

  it('存在しない ID があると null', () => {
    expect(reorderIds(ids, 'x', 'a')).toBeNull()
    expect(reorderIds(ids, 'a', 'x')).toBeNull()
  })

  it('元の配列を書き換えない', () => {
    reorderIds(ids, 'a', 'c')
    expect(ids).toEqual(['a', 'b', 'c'])
  })
})

describe('sortByIds', () => {
  const items = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]

  it('ids の並びに並べ替える', () => {
    expect(sortByIds(items, ['c', 'a', 'b'])).toEqual([
      { id: 'c' },
      { id: 'a' },
      { id: 'b' },
    ])
  })

  it('ids にない項目は、元の順のまま、末尾に残す', () => {
    expect(sortByIds(items, ['c'])).toEqual([
      { id: 'c' },
      { id: 'a' },
      { id: 'b' },
    ])
  })

  it('元の配列を書き換えない', () => {
    sortByIds(items, ['c', 'b', 'a'])
    expect(items).toEqual([{ id: 'a' }, { id: 'b' }, { id: 'c' }])
  })
})
