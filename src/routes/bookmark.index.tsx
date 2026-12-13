import { createFileRoute } from '@tanstack/react-router'

import { UI_LABELS } from '../../shared/constants/uiMessages'
import { ListItem } from '../components/ListItem'
import { ReorderButtons } from '../components/ReorderButtons'
import { SortableList } from '../components/SortableList'
import { SortableListItem } from '../components/SortableListItem'
import { useBookmarks } from '../features/bookmark/useBookmarks'
import { useReorderBookmarks } from '../features/bookmark/useReorderBookmarks'
import { moveItem } from '../lib/order'

export const Route = createFileRoute('/bookmark/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: resJson, error, isLoading } = useBookmarks() // 💡 呼ぶだけ
  const { isPending, mutate: reorderBookmarks } = useReorderBookmarks()

  // 💡 早期リターンを廃止し、データを安全に抽出するためのフォールバック
  const bookmarks = resJson?.data ?? []
  const ids = bookmarks.map((bookmark) => bookmark.id)

  // 💡 今の並びの index 番目を1つ動かした並びを作り、サーバーへ送る
  const handleMove = (index: number, offset: -1 | 1) => {
    reorderBookmarks(moveItem(ids, index, offset))
  }

  // 💡 常に同じ構造のJSXを最後まで返し、中身だけを三項演算子等で出し分ける
  return (
    <div>
      {isLoading ? (
        /* 1. 読み込み状態の表示 */
        <div className="p-5">{UI_LABELS.ACTIONS.LOADING}</div>
      ) : error ? (
        /* 2. エラー発生時の表示 */
        <div className="p-5 text-red-700">{error.message}</div>
      ) : bookmarks.length === 0 ? (
        /* 3. データが空の時の表示 */
        <p>{UI_LABELS.HEADER.NO_BOOKMARKS}</p>
      ) : (
        /* 4. 通常のデータ一覧表示 */
        <div className="w-full transition">
          <SortableList ids={ids} onReorder={reorderBookmarks}>
            <div className="flex flex-col items-start">
              {bookmarks.map((bookmark, index) => (
                <SortableListItem
                  disabled={isPending}
                  id={bookmark.id}
                  key={bookmark.id}
                  label={bookmark.title}
                >
                  {(dragHandle) => (
                    <ListItem
                      action={
                        <div className="flex gap-2">
                          <ReorderButtons
                            disabled={isPending}
                            isFirst={index === 0}
                            isLast={index === bookmarks.length - 1}
                            label={bookmark.title}
                            onMove={(offset) => handleMove(index, offset)}
                          />
                          {dragHandle}
                        </div>
                      }
                      id={bookmark.id}
                      openHref={bookmark.url}
                      to={`/bookmark/${bookmark.id}`}
                    >
                      {bookmark.title}
                    </ListItem>
                  )}
                </SortableListItem>
              ))}
            </div>
          </SortableList>
        </div>
      )}
    </div>
  )
  /* v8 ignore start */
}
/* v8 ignore stop */
