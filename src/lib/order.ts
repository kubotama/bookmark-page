/**
 * 💡 items の index 番目を、offset（-1: 上へ、1: 下へ）だけ動かした、新しい配列を返す。
 * 動かせない（範囲外になる）ときは、並びを変えずに、同じ内容の配列を返す。
 * 元の配列は書き換えない。
 */
export const moveItem = <T>(
  items: readonly T[],
  index: number,
  offset: -1 | 1,
): T[] => {
  const target = index + offset
  const result = [...items]

  if (
    index < 0 ||
    index >= items.length ||
    target < 0 ||
    target >= items.length
  ) {
    return result
  }

  const [moved] = result.splice(index, 1)
  result.splice(target, 0, moved)
  return result
}

/**
 * 💡 ドラッグ＆ドロップで、activeId の項目を overId の項目の位置へ動かした、
 * 新しい ID の並びを返す。
 * 動かせない（同じ項目、または見つからない）ときは null を返す。
 * 元の配列は書き換えない。
 */
export const reorderIds = (
  ids: readonly string[],
  activeId: string,
  overId: string,
): null | string[] => {
  const from = ids.indexOf(activeId)
  const to = ids.indexOf(overId)

  if (from === -1 || to === -1 || from === to) {
    return null
  }

  const result = [...ids]
  const [moved] = result.splice(from, 1)
  result.splice(to, 0, moved)
  return result
}

/**
 * 💡 一覧のデータ（{ data: [...] } の形）を、画面のキャッシュに入れるための型。
 * 並べ替えに必要な id だけを書いている（他の項目は、そのまま保たれる）。
 */
export type ListCache = { data: { id: string }[] }

/**
 * 💡 items を ids の並びに並べ替えた、新しい配列を返す。
 * ids に含まれない項目は、元の順のまま、末尾に残す。
 * 元の配列は書き換えない。
 */
export const sortByIds = <T extends { id: string }>(
  items: readonly T[],
  ids: readonly string[],
): T[] => {
  const order = new Map(ids.map((id, index) => [id, index]))
  return [...items].sort(
    (a, b) => (order.get(a.id) ?? ids.length) - (order.get(b.id) ?? ids.length),
  )
}
