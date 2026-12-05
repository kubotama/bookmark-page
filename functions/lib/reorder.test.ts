import { describe, expect, it } from 'vitest'

import { buildReorderUpdates } from './reorder'

const rows = [
  { id: 'a', position: 0 },
  { id: 'b', position: 1 },
  { id: 'c', position: 2 },
]

describe('buildReorderUpdates', () => {
  it('位置が変わった行だけを返す', () => {
    expect(buildReorderUpdates(rows, ['b', 'a', 'c'])).toEqual([
      { id: 'b', position: 0 },
      { id: 'a', position: 1 },
    ])
  })

  it('順番が同じなら、更新はない', () => {
    expect(buildReorderUpdates(rows, ['a', 'b', 'c'])).toEqual([])
  })

  it('値が飛んでいても、0からの連番に振り直す', () => {
    const sparse = [
      { id: 'a', position: -3 },
      { id: 'b', position: 5 },
    ]
    expect(buildReorderUpdates(sparse, ['a', 'b'])).toEqual([
      { id: 'a', position: 0 },
      { id: 'b', position: 1 },
    ])
  })

  it('件数が違うと null', () => {
    expect(buildReorderUpdates(rows, ['a', 'b'])).toBeNull()
  })

  it('存在しない ID があると null', () => {
    expect(buildReorderUpdates(rows, ['a', 'b', 'x'])).toBeNull()
  })

  it('重複した ID があると null', () => {
    expect(buildReorderUpdates(rows, ['a', 'a', 'b'])).toBeNull()
  })
})
