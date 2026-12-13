import { useMutation, useQueryClient } from '@tanstack/react-query'
import { hc } from 'hono/client'

import { AppType } from '../../../functions/api/[[route]]'
import { ERROR_MESSAGE } from '../../../shared/constants/uiMessages'
import { showErrorMessage } from '../../lib/notification'
import { ListCache, sortByIds } from '../../lib/order'

const client = hc<AppType>('/')
const QUERY_KEY = ['bookmarks']

export const useReorderBookmarks = () => {
  const queryClient = useQueryClient()

  return useMutation({
    // 💡 並び全体のID（先頭から順番）を送る
    mutationFn: async (ids: string[]) => {
      const res = await client.api.bookmarks.order.$put({ json: { ids } })

      if (!res.ok) {
        const json = await res.json()
        throw new Error(json.error || ERROR_MESSAGE.FAILED_REORDER_BOOKMARK)
      }

      // 204 No Content なのでレスポンスボディは読まずに終了
      return
    },
    onError: (error, _ids, previous) => {
      showErrorMessage(error.message)
      // 💡 失敗したので、並べ替える前の一覧に戻す（キャッシュが空なら何もしない）
      queryClient.setQueryData<ListCache>(QUERY_KEY, previous?.list)
      // 💡 サーバーの状態を取り直す（Promise を返して完了を待つ）
      return queryClient.invalidateQueries({ queryKey: QUERY_KEY })
    },
    // 💡 楽観的更新: API の応答を待たず、画面の一覧を先に並べ替える
    onMutate: async (ids: string[]) => {
      // 取得中の通信が、並べ替えた結果を古いデータで上書きしないよう、止める
      await queryClient.cancelQueries({ queryKey: QUERY_KEY })
      const list = queryClient.getQueryData<ListCache>(QUERY_KEY)
      queryClient.setQueryData<ListCache>(QUERY_KEY, (old) =>
        old ? { ...old, data: sortByIds(old.data, ids) } : old,
      )
      // 失敗したときに戻すため、並べ替える前の一覧を返す
      return { list }
    },
    onSuccess: () => {
      // 💡 Promise を返すと、一覧の取得が終わるまで isPending のままになる
      return queryClient.invalidateQueries({ queryKey: QUERY_KEY })
    },
  })
}
