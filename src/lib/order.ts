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
