import {
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { UI_LABELS } from '../../shared/constants/uiMessages'
import { expectText } from '../test/test-utils'
import { Route as RootRoute } from './__root'

window.scrollTo = vi.fn()

describe('Root Layout', () => {
  it('共通レイアウトの中に子ルート（Outlet）が正常にレンダリングされること', async () => {
    // テスト用のダミー子ルートを作成
    const testChildRoute = createRoute({
      component: () => (
        <div data-testid="child-content">子要素のコンテンツ</div>
      ),
      getParentRoute: () => RootRoute,
      path: '/',
    })

    // __root に子ルートを結合
    const routeTree = RootRoute.addChildren([testChildRoute])
    const router = createRouter({ routeTree })

    render(<RouterProvider router={router} />)

    // 全体の背景色などのクラスを持つmainタグ（レイアウト）が存在するか
    const mainElement = await screen.findByRole('main')
    expect(mainElement).toHaveClass('w-full xl:w-1/2')

    // Outletを通じて子要素の内容が表示されているか
    expect(screen.getByTestId('child-content')).toBeInTheDocument()

    // ヘッダが表示されているか
    await expectText({ link: '/', text: UI_LABELS.HEADER.PAGE_HEADER })

    // ヘッダが表示されているか
    await expectText({ link: '/', text: UI_LABELS.HEADER.PAGE_HEADER })

    // ブックマークとキーワードの一覧画面へのリンクが、ヘッダに表示されているか
    await expectText({ link: '/bookmark', text: UI_LABELS.NAVIGATION.BOOKMARK })
    await expectText({ link: '/keyword', text: UI_LABELS.NAVIGATION.KEYWORD })
  })
})
