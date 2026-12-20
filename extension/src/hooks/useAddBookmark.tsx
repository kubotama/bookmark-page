import { useEffect, useState } from 'react'
import { ZodError } from 'zod'

import { type MessageBarType } from '../../../shared/components/MessageBar'
import { UI_MESSAGES } from '../../../shared/constants/uiMessages'
import { createErrorMessage } from '../../../shared/lib/utils'
import { createClient } from '../lib/hono'

export const useAddBookmark = () => {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')

  // 💡 ポップアップが開いた瞬間にアクティブタブの情報を取得する
  useEffect(() => {
    if (globalThis.chrome?.tabs) {
      globalThis.chrome.tabs.query(
        { active: true, currentWindow: true },
        (tabs) => {
          const activeTab = tabs?.[0]
          if (activeTab) {
            setTitle(activeTab.title || '')
            setUrl(activeTab.url || '')
          }
        },
      )
    }
  }, [])

  const addBookmark = async (apiUrl: string): Promise<MessageBarType> => {
    try {
      const client = createClient({ apiUrl })

      const res = await client.api.bookmarks.$post({
        json: { title, url },
      })

      const data = await res.json()

      if (data.success) {
        return {
          text: UI_MESSAGES.BOOKMARKS.ADDED_BOOKMARK,
          type: 'success',
        }
      } else {
        // バックエンド側で整えたバリデーションエラー等のメッセージを表示
        return createErrorMessage(
          data.error || UI_MESSAGES.API.FAILED_CONNECT_SERVER,
        )
      }
    } catch (error) {
      if (error instanceof ZodError) {
        return createErrorMessage(error.issues[0].message)
      } else if (error instanceof Error) {
        console.error(error.message)
      }
      return createErrorMessage(UI_MESSAGES.API.FAILED_CONNECT_SERVER)
    }
  }

  return { addBookmark, setTitle, setUrl, title, url }
}
