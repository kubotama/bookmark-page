import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { TestBookmarkWithKeywords } from '../../functions/test/fixtures'
import { ERROR_MESSAGE, UI_LABELS } from '../../shared/constants/uiMessages'
import { routeTree } from '../routeTree.gen'
import { clickButton, expectText, TextTestType } from '../test/test-utils'

window.scrollTo = vi.fn()

// ==========================================
// テスト用レンダリングヘルパー関数
// ==========================================
async function renderBookmarkPage() {
  const memoryHistory = createMemoryHistory({
    initialEntries: [`/bookmark`],
  })

  // 本物の routeTree を渡してルーターを初期化
  const router = createRouter({
    history: memoryHistory,
    routeTree,
  })

  // テストごとにクリーンな QueryClient を作成（キャッシュの混ざりを防ぐ）
  const testQueryClient = new QueryClient({
    defaultOptions: {
      queries: {
        gcTime: 0, // キャッシュの残り火によるテスト汚染を防止
        retry: false, // テストが失敗した時に何度も再試行して遅くなるのを防ぐ
      },
    },
  })

  await router.load()

  return render(
    <QueryClientProvider client={testQueryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  )
}

const mockUseBookmarks = vi.fn()
vi.mock('../features/bookmark/useBookmarks', () => ({
  useBookmarks: () => mockUseBookmarks(),
}))

const mockReorderBookmarks = vi.fn()
const mockUseReorderBookmarks = vi.fn()
vi.mock('../features/bookmark/useReorderBookmarks', () => ({
  useReorderBookmarks: () => mockUseReorderBookmarks(),
}))

describe('Bookmark Page', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // 💡 並び替えのフックは、通信中ではない状態を既定にする
    mockUseReorderBookmarks.mockReturnValue({
      isPending: false,
      mutate: mockReorderBookmarks,
    })
  })

  type TestCase = {
    expectedTexts: TextTestType[]
    mockData: {
      data?: { data: typeof TestBookmarkWithKeywords; success: boolean }
      error?: Error | null
      isLoading?: boolean
    }
    testName: string
  }

  const testTexts = TestBookmarkWithKeywords.map((bookmark) => ({
    link: bookmark.url,
    text: bookmark.title,
  }))

  const testCases: TestCase[] = [
    {
      expectedTexts: [{ text: UI_LABELS.ACTIONS.LOADING }],
      mockData: { isLoading: true },
      testName: 'データ取得中はローディング画面が表示されること',
    },
    {
      expectedTexts: testTexts,
      mockData: { data: { data: TestBookmarkWithKeywords, success: true } },
      testName: 'APIから取得したブックマーク一覧が正常にレンダリングされること',
    },
    {
      expectedTexts: [{ text: UI_LABELS.HEADER.NO_BOOKMARKS }],
      mockData: { data: { data: [], success: true } },
      testName:
        'ブックマークが空の場合に「データなし」のメッセージが表示されること',
    },
    {
      expectedTexts: [{ text: ERROR_MESSAGE.SERVER_ERROR }],
      mockData: { error: new Error(ERROR_MESSAGE.SERVER_ERROR) },
      testName: 'サーバーエラーが発生した際にエラーメッセージが表示されること',
    },
  ]

  it.each(testCases)(`$testName`, async ({ expectedTexts, mockData }) => {
    // 正常系データを返すレスポンスをモック
    mockUseBookmarks.mockReturnValue(mockData)

    await act(async () => {
      await renderBookmarkPage()
    })

    for (const expected of expectedTexts) {
      await expectText(expected)
    }
  })

  describe('並び替えボタン', () => {
    const ids = TestBookmarkWithKeywords.map((bookmark) => bookmark.id)
    const lastIndex = TestBookmarkWithKeywords.length - 1
    const label = (index: number, action: string) =>
      `${TestBookmarkWithKeywords[index].title} ${action}`

    const renderWithBookmarks = async () => {
      mockUseBookmarks.mockReturnValue({
        data: { data: TestBookmarkWithKeywords, success: true },
      })
      await act(async () => {
        await renderBookmarkPage()
      })
    }

    it('「↑」を押すと、1つ上へ動かした並びで並び替えが呼ばれること', async () => {
      const user = userEvent.setup()
      await renderWithBookmarks()

      await clickButton(user, label(1, UI_LABELS.ACTIONS.MOVE_UP))

      expect(mockReorderBookmarks).toHaveBeenCalledWith([
        ids[1],
        ids[0],
        ids[2],
      ])
    })

    it('「↓」を押すと、1つ下へ動かした並びで並び替えが呼ばれること', async () => {
      const user = userEvent.setup()
      await renderWithBookmarks()

      await clickButton(user, label(1, UI_LABELS.ACTIONS.MOVE_DOWN))

      expect(mockReorderBookmarks).toHaveBeenCalledWith([
        ids[0],
        ids[2],
        ids[1],
      ])
    })

    it('先頭の行は「↑」、末尾の行は「↓」が押せないこと', async () => {
      await renderWithBookmarks()

      expect(
        await screen.findByRole('button', {
          name: label(0, UI_LABELS.ACTIONS.MOVE_UP),
        }),
      ).toBeDisabled()
      expect(
        await screen.findByRole('button', {
          name: label(lastIndex, UI_LABELS.ACTIONS.MOVE_DOWN),
        }),
      ).toBeDisabled()
      expect(
        await screen.findByRole('button', {
          name: label(1, UI_LABELS.ACTIONS.MOVE_UP),
        }),
      ).toBeEnabled()
    })

    it('通信中は、すべてのボタンが押せないこと', async () => {
      mockUseReorderBookmarks.mockReturnValue({
        isPending: true,
        mutate: mockReorderBookmarks,
      })
      await renderWithBookmarks()

      expect(
        await screen.findByRole('button', {
          name: label(1, UI_LABELS.ACTIONS.MOVE_UP),
        }),
      ).toBeDisabled()
      expect(
        await screen.findByRole('button', {
          name: label(1, UI_LABELS.ACTIONS.MOVE_DOWN),
        }),
      ).toBeDisabled()
    })
  })
})
