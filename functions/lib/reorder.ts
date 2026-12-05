import type { D1Database } from '@cloudflare/workers-types'

export type PositionRow = {
  id: string
  position: number
}

type ReorderQueries = {
  SELECT_POSITIONS: string
  UPDATE_POSITION: string
}

/**
 * 💡 今の並び（current）と、望ましい並び（ids）から、更新が必要な行だけを作る純粋な関数。
 * ids は、今ある全件を過不足なく、重複なしで含んでいなければならない。
 * 満たさないときは null を返す（呼び出し側で 409 にする）。
 */
export const buildReorderUpdates = (
  current: PositionRow[],
  ids: string[],
): null | PositionRow[] => {
  if (ids.length !== current.length || new Set(ids).size !== ids.length) {
    return null
  }

  const currentPositions = new Map(current.map((row) => [row.id, row.position]))
  if (!ids.every((id) => currentPositions.has(id))) {
    return null
  }

  // 先頭から 0, 1, 2... に振り直し、値が変わる行だけを返す
  return ids.flatMap((id, index) =>
    currentPositions.get(id) === index ? [] : [{ id, position: index }],
  )
}

export const reorderRows = async (
  db: D1Database,
  queries: ReorderQueries,
  ids: string[],
): Promise<boolean> => {
  const { results } = await db
    .prepare(queries.SELECT_POSITIONS)
    .all<PositionRow>()

  const updates = buildReorderUpdates(results, ids)
  if (updates === null) {
    return false
  }

  if (updates.length > 0) {
    // 💡 batch は、まとめて1つのトランザクションとして実行される
    await db.batch(
      updates.map(({ id, position }) =>
        db.prepare(queries.UPDATE_POSITION).bind(position, id),
      ),
    )
  }

  return true
}
