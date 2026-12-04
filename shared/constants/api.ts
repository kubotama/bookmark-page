export const API_PATH = {
  ROOT: '/api',
  GET_BOOKMARKS: '/bookmarks',
  DELETE_BOOKMARK: `/bookmarks/:id`,
  DELETE_KEYWORD: '/keywords/:id',
  UPDATE_BOOKMARK: `/bookmarks/:id`,
  GET_KEYWORDS: '/keywords',
  POST_KEYWORD: '/keywords',
  UPDATE_KEYWORD: '/keywords/:id',
  ASSIGN_KEYWORD: '/bookmarks/:bookmark_id/keywords',
  UNASSIGN_RELATION: '/bookmarks/:bookmark_id/keywords/:keyword_id',
  REORDER_BOOKMARKS: '/bookmarks/order',
  REORDER_KEYWORDS: '/keywords/order',
} as const

// フォールバック用のデフォルトURL（未設定時の挙動対策）
export const DEFAULT_API_URL = 'http://localhost:8788'

export const TIMEOUT_MILLISECOND = 5000
