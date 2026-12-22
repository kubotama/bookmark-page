export const API_PATH = {
  ASSIGN_KEYWORD: '/bookmarks/:bookmark_id/keywords',
  DELETE_BOOKMARK: `/bookmarks/:id`,
  DELETE_KEYWORD: '/keywords/:id',
  GET_BOOKMARKS: '/bookmarks',
  GET_KEYWORDS: '/keywords',
  POST_KEYWORD: '/keywords',
  REORDER_BOOKMARKS: '/bookmarks/order',
  REORDER_KEYWORDS: '/keywords/order',
  ROOT: '/api',
  UNASSIGN_RELATION: '/bookmarks/:bookmark_id/keywords/:keyword_id',
  UPDATE_BOOKMARK: `/bookmarks/:id`,
  UPDATE_KEYWORD: '/keywords/:id',
} as const

// フォールバック用のデフォルトURL（未設定時の挙動対策）
export const DEFAULT_API_URL = 'http://localhost:5302'

export const TIMEOUT_MILLISECOND = 5000
