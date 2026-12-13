import type { D1Database } from '@cloudflare/workers-types'

import { describe, expect, it, vi } from 'vitest'

import { buildReorderUpdates, PositionRow, reorderRows } from './reorder'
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

describe('reorderRows', () => {
  const queries = {
    SELECT_POSITIONS: 'SELECT_POSITIONS',
    UPDATE_POSITIONS: 'UPDATE_POSITIONS',
  }

  // 💡 D1 のうち、必要な部分だけを真似た、テスト用のデータベース
  const createMockDb = (currentRows: PositionRow[]) => {
    const run = vi.fn().mockResolvedValue({ success: true })
    const bind = vi.fn().mockReturnValue({ run })
    const all = vi.fn().mockResolvedValue({ results: currentRows })
    const prepare = vi.fn((sql: string) =>
      sql === queries.SELECT_POSITIONS ? { all } : { bind },
    )
    return { bind, db: { prepare } as unknown as D1Database, run }
  }

  it('位置が変わる行を1つの JSON にして、1回の UPDATE で更新する', async () => {
    const { bind, db, run } = createMockDb(rows)

    const result = await reorderRows(db, queries, ['b', 'a', 'c'])

    const json = JSON.stringify([
      { id: 'b', position: 0 },
      { id: 'a', position: 1 },
    ])
    expect(result).toBe(true)
    expect(bind).toHaveBeenCalledTimes(1)
    expect(bind).toHaveBeenCalledWith(json, json)
    expect(run).toHaveBeenCalledTimes(1)
  })

  it('並びが変わらないときは、UPDATE を実行しない', async () => {
    const { db, run } = createMockDb(rows)

    const result = await reorderRows(db, queries, ['a', 'b', 'c'])

    expect(result).toBe(true)
    expect(run).not.toHaveBeenCalled()
  })

  it('今ある全件と一致しないときは、false を返し、UPDATE を実行しない', async () => {
    const { db, run } = createMockDb(rows)

    const result = await reorderRows(db, queries, ['a', 'b'])

    expect(result).toBe(false)
    expect(run).not.toHaveBeenCalled()
  })
})
