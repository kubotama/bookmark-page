import { createRootRoute, Link, Outlet } from '@tanstack/react-router'

import { UI_LABELS } from '../../shared/constants/uiMessages'

const navLinkClassName =
  'hover:underline focus-visible:outline-2 focus-visible:outline-offset-2'

export const Route = createRootRoute({
  component: () => (
    <div className="min-h-screen px-2 bg-slate-50 text-slate-900">
      <header className="text-slate-200 bg-slate-700 w-full xl:w-1/2 mx-auto p-2 mb-2 mt-2">
        {/* 💡 幅が足りないときは、リンクが下の行に折り返す */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
          {/* タイトル（トップ画面へのリンク） */}
          <Link className="font-bold text-xl" to="/">
            {UI_LABELS.HEADER.PAGE_HEADER}
          </Link>
          {/* 一覧画面へのリンク（どの画面からでも、一回で移動できる） */}
          <nav aria-label={UI_LABELS.NAVIGATION.MAIN} className="flex gap-4">
            <Link
              activeProps={{ className: 'font-bold underline' }}
              className={navLinkClassName}
              to="/bookmark"
            >
              {UI_LABELS.NAVIGATION.BOOKMARK}
            </Link>
            <Link
              activeProps={{ className: 'font-bold underline' }}
              className={navLinkClassName}
              to="/keyword"
            >
              {UI_LABELS.NAVIGATION.KEYWORD}
            </Link>
          </nav>
        </div>
      </header>
      <main className="w-full xl:w-1/2 mx-auto">
        <Outlet />
      </main>
    </div>
  ),
  /* v8 ignore start */
})
/* v8 ignore stop */
