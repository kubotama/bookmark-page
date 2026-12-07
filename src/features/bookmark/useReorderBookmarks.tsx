import { useMutation, useQueryClient } from '@tanstack/react-query'
import { hc } from 'hono/client'

import { AppType } from '../../../functions/api/[[route]]'
import { ERROR_MESSAGE } from '../../../shared/constants/uiMessages'
import { showErrorMessage } from '../../lib/notification'

const client = hc<AppType>('/')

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
    onError: (error) => {
      showErrorMessage(error.message)
      // 💡 画面の並びが古い可能性があるので取り直す（Promise を返して完了を待つ）
      return queryClient.invalidateQueries({ queryKey: ['bookmarks'] })
    },
    onSuccess: () => {
      // 💡 Promise を返すと、一覧の取得が終わるまで isPending のままになる
      return queryClient.invalidateQueries({ queryKey: ['bookmarks'] })
    },
  })
}
