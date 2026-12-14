import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import {
  TestBookmarkWithKeywords,
  TestKeywords,
} from '../../../functions/test/fixtures'
import { UI_LABELS } from '../../../shared/constants/uiMessages'
import { BookmarkForm } from './BookmarkForm'

vi.mock('@tanstack/react-router', () => ({
  Link: vi.fn(),
  useRouter: () => ({ history: { back: vi.fn() }, navigate: vi.fn() }),
}))

vi.mock('./useDeleteBookmark', () => ({
  useDeleteBookmark: () => ({ isPending: false, mutate: vi.fn() }),
}))

vi.mock('./useUpdateBookmark', () => ({
  useUpdateBookmark: () => ({ isPending: false, mutate: vi.fn() }),
}))

let mockKeywords: typeof TestKeywords = []
vi.mock('../keyword/useKeywords', () => ({
  useKeywords: () => ({ data: { data: mockKeywords } }),
}))

vi.mock('../keyword/useAddKeyword', () => ({
  useAddKeyword: () => ({ isPending: false, mutate: vi.fn() }),
}))

let mockIsAssignPending = false
const mockAssignRelationMutate = vi.fn()
vi.mock('../relations/useAssignRelation', () => ({
  useAssignRelation: () => ({
    isPending: mockIsAssignPending,
    mutate: mockAssignRelationMutate,
  }),
}))

let mockIsUnassignPending = false
const mockUnassignRelationMutate = vi.fn()
vi.mock('../relations/useUnassignRelation', () => ({
  useUnassignRelation: () => ({
    isPending: mockIsUnassignPending,
    mutate: mockUnassignRelationMutate,
  }),
}))

describe('BookmarkForm', () => {
  // 💡 TestBookmarkWithKeywords[0] は、キーワード1が関連付け済み
  const testBookmark = TestBookmarkWithKeywords[0]
  const assignedKeyword = TestKeywords[0]
  const unassignedKeyword = TestKeywords[1]

  const assignName = `${unassignedKeyword.name} ${UI_LABELS.ACTIONS.ASSIGN}`
  const unassignName = `${assignedKeyword.name} ${UI_LABELS.ACTIONS.UNASSIGN}`

  beforeEach(() => {
    vi.clearAllMocks()
    mockKeywords = TestKeywords
    mockIsAssignPending = false
    mockIsUnassignPending = false
  })

  it('該当するブックマークのurlとタイトルが正しく表示されること', async () => {
    render(<BookmarkForm bookmark={testBookmark} key={testBookmark.id} />)

    const titleElement = await screen.findByRole('textbox', {
      name: UI_LABELS.FIELDS.TITLE,
    })
    expect(titleElement).toHaveValue(testBookmark.title)
    const urlElement = await screen.findByRole('textbox', {
      name: UI_LABELS.FIELDS.URL,
    })
    expect(urlElement).toHaveValue(testBookmark.url)
  })

  describe('キーワードの関連付けと解除', () => {
    it('「追加」を押すと、関連付けが呼ばれること', async () => {
      const user = userEvent.setup()
      render(<BookmarkForm bookmark={testBookmark} />)

      await user.click(screen.getByRole('button', { name: assignName }))

      expect(mockAssignRelationMutate).toHaveBeenCalledWith({
        bookmark_id: testBookmark.id,
        keyword_id: unassignedKeyword.id,
      })
    })

    it('「解除」を押すと、関連付けの解除が呼ばれること', async () => {
      const user = userEvent.setup()
      render(<BookmarkForm bookmark={testBookmark} />)

      await user.click(screen.getByRole('button', { name: unassignName }))

      expect(mockUnassignRelationMutate).toHaveBeenCalledWith({
        bookmark_id: testBookmark.id,
        keyword_id: assignedKeyword.id,
      })
    })

    it('関連付けの処理中は、「追加」が押せないこと', () => {
      mockIsAssignPending = true
      render(<BookmarkForm bookmark={testBookmark} />)

      expect(screen.getByRole('button', { name: assignName })).toBeDisabled()
    })

    it('解除の処理中は、「解除」が押せないこと', () => {
      mockIsUnassignPending = true
      render(<BookmarkForm bookmark={testBookmark} />)

      expect(screen.getByRole('button', { name: unassignName })).toBeDisabled()
    })

    it('関連付け済みのキーワードは、全件の一覧と同じ並び順で表示されること', () => {
      // 💡 サーバーが、全件の一覧とは逆の順で返した場合
      const bookmark = {
        ...testBookmark,
        keywords: [
          { id: TestKeywords[1].id, name: TestKeywords[1].name },
          { id: TestKeywords[0].id, name: TestKeywords[0].name },
        ],
      }
      render(<BookmarkForm bookmark={bookmark} />)

      const labels = screen
        .getAllByRole('button', {
          name: new RegExp(`${UI_LABELS.ACTIONS.UNASSIGN}$`),
        })
        .map((button) => button.getAttribute('aria-label'))

      expect(labels).toEqual([
        `${TestKeywords[0].name} ${UI_LABELS.ACTIONS.UNASSIGN}`,
        `${TestKeywords[1].name} ${UI_LABELS.ACTIONS.UNASSIGN}`,
      ])
    })
  })
})
