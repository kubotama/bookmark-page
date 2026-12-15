import { createRouter, RouterProvider } from '@tanstack/react-router'
import { act, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { UI_LABELS } from '../../shared/constants/uiMessages'
import { routeTree } from '../routeTree.gen'

window.scrollTo = vi.fn()

async function renderIndexPage() {
  // 本物の routeTree を渡してルーターを初期化
  const router = createRouter({ routeTree })

  await router.load()

  return render(<RouterProvider router={router} />)
}

describe('Index Page', () => {
  it('ブックマークとキーワードの一覧画面へのリンクが表示されていること', async () => {
    await act(async () => {
      await renderIndexPage()
    })

    // 💡 ヘッダにも同じリンクがあるため、画面の本体（main）の中だけを調べる
    const main = await screen.findByRole('main')

    expect(
      within(main).getByRole('link', { name: UI_LABELS.NAVIGATION.BOOKMARK }),
    ).toHaveAttribute('href', '/bookmark')
    expect(
      within(main).getByRole('link', { name: UI_LABELS.NAVIGATION.KEYWORD }),
    ).toHaveAttribute('href', '/keyword')
  })
})
