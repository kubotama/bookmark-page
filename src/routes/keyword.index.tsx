import { createFileRoute } from '@tanstack/react-router'

import { UI_LABELS } from '../../shared/constants/uiMessages'
import { ListItem } from '../components/ListItem'
import { ReorderButtons } from '../components/ReorderButtons'
import { SortableList } from '../components/SortableList'
import { SortableListItem } from '../components/SortableListItem'
import { useKeywords } from '../features/keyword/useKeywords'
import { useReorderKeywords } from '../features/keyword/useReorderKeywords'
import { moveItem } from '../lib/order'

export const Route = createFileRoute('/keyword/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: resJson, error, isLoading } = useKeywords() // 💡 呼ぶだけ
  const { isPending, mutate: reorderKeywords } = useReorderKeywords()

  const keywords = resJson?.data ?? []
  const ids = keywords.map((keyword) => keyword.id)

  // 💡 今の並びの index 番目を1つ動かした並びを作り、サーバーへ送る
  const handleMove = (index: number, offset: -1 | 1) => {
    reorderKeywords(moveItem(ids, index, offset))
  }

  return (
    <div>
      {isLoading ? (
        /* 1. 読み込み状態の表示 */
        <div className="p-5">{UI_LABELS.ACTIONS.LOADING}</div>
      ) : error ? (
        /* 2. エラー発生時の表示 */
        <div className="p-5 text-red-700">{error.message}</div>
      ) : keywords.length === 0 ? (
        /* 3. データが空の時の表示 */
        <p>{UI_LABELS.HEADER.NO_KEYWORDS}</p>
      ) : (
        /* 4. 通常のデータ一覧表示 */
        <div className="w-full transition">
          <SortableList ids={ids} onReorder={reorderKeywords}>
            <div className="flex flex-col items-start">
              {keywords.map((keyword, index) => (
                <SortableListItem
                  disabled={isPending}
                  id={keyword.id}
                  key={keyword.id}
                  label={keyword.name}
                >
                  {(dragHandle) => (
                    <ListItem
                      action={
                        <div className="flex gap-2">
                          <ReorderButtons
                            disabled={isPending}
                            isFirst={index === 0}
                            isLast={index === keywords.length - 1}
                            label={keyword.name}
                            onMove={(offset) => handleMove(index, offset)}
                          />
                          {dragHandle}
                        </div>
                      }
                      id={keyword.id}
                      to={`/keyword/${keyword.id}`}
                    >
                      {keyword.name}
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
