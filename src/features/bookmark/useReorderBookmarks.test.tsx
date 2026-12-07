import { renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, it, vi } from 'vitest'

import { TestBookmarks } from '../../../functions/test/fixtures'
import {
  ERROR_MESSAGE,
  UI_MESSAGES,
} from '../../../shared/constants/uiMessages'
import { SCHEMA_MESSAGE } from '../../../shared/constants/validation'
import {
  createTestQueryClient,
  expectMutationError,
  expectMutationSuccess,
} from '../../test/test-utils'
import { useReorderBookmarks } from './useReorderBookmarks'

const { mockPut, mockShowErrorMessage } = vi.hoisted(() => ({
  mockPut: vi.fn(),
  mockShowErrorMessage: vi.fn(),
}))

// Honoクライアントのモック化
vi.mock('hono/client', () => ({
  hc: () => ({
    api: {
      bookmarks: {
        order: {
          $put: mockPut,
        },
      },
    },
  }),
}))

// notification モジュールのモック化
vi.mock('../../lib/notification', () => ({
  showErrorMessage: mockShowErrorMessage,
}))

const renderReorderBookmarks = () => {
  const { mockInvalidateQueries, wrapper } = createTestQueryClient()
  const { result } = renderHook(() => useReorderBookmarks(), { wrapper })
  return { mockInvalidateQueries, result }
}

describe('useReorderBookmarks', () => {
  // 並び全体のID（先頭から順番）。今の並びを逆にしたもの
  const ids = TestBookmarks.map((bookmark) => bookmark.id).reverse()

  beforeEach(() => {
    vi.resetAllMocks()
    vi.spyOn(window, 'alert').mockImplementation(() => {}) // alertのポップアップを抑制
  })

  it('並び替えAPIが204を返したときに一覧が取り直されること', async () => {
    mockPut.mockResolvedValueOnce({ ok: true, status: 204 })

    const { mockInvalidateQueries, result } = renderReorderBookmarks()

    result.current.mutate(ids)

    await waitFor(() => {
      expectMutationSuccess({
        mockInvalidateQueries,
        mockMutation: mockPut,
        mockShowErrorMessage,
        payload: { json: { ids } },
        queryKey: ['bookmarks'],
        result,
      })
    })
  })

  describe('異常系', () => {
    it.each([
      {
        errorName: 'バリデーション',
        errorText: SCHEMA_MESSAGE.INVALID_ID_FORMAT,
        status: 400,
      },
      {
        errorName: '一覧が更新されている',
        errorText: UI_MESSAGES.API.REORDER_MISMATCH,
        status: 409,
      },
      {
        errorName: '一般的な',
        errorText: ERROR_MESSAGE.SERVER_ERROR,
        status: 500,
      },
    ])(
      `APIが$statusで$errorNameエラーを返したときにエラー処理が行われ、一覧が取り直されること`,
      async ({ errorText, status }) => {
        mockPut.mockResolvedValueOnce({
          json: async () => ({
            error: errorText,
            success: false,
          }),
          ok: false,
          status,
        })

        const { mockInvalidateQueries, result } = renderReorderBookmarks()

        result.current.mutate(ids)

        await waitFor(() => {
          expectMutationError({
            errorText,
            expectedQuery: { queryKey: ['bookmarks'] },
            mockInvalidateQueries,
            mockShowErrorMessage,
            result,
          })
        })
      },
    )

    it(`APIが不明なエラーを返したときにエラー処理が行われること`, async () => {
      mockPut.mockResolvedValueOnce({
        json: async () => ({
          success: false,
        }),
        ok: false,
        status: 500,
      })

      const { mockInvalidateQueries, result } = renderReorderBookmarks()

      result.current.mutate(ids)

      await waitFor(() => {
        expectMutationError({
          errorText: ERROR_MESSAGE.FAILED_REORDER_BOOKMARK,
          expectedQuery: { queryKey: ['bookmarks'] },
          mockInvalidateQueries,
          mockShowErrorMessage,
          result,
        })
      })
    })
  })
})
