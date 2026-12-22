export const LENGTH_LIMITATION = {
  KEYWORD: { MAX: 255, MIN: 1 },
  TITLE: { MAX: 255, MIN: 1 },
  URL: { MAX: 2048 },
} as const

export const SCHEMA_MESSAGE = {
  INVALID_BOOKMARK_IDS: 'bookmark_idsは不正なJSON形式を含んでいます',
  INVALID_ID_FORMAT: '無効なID形式です',
  INVALID_KEYWORDS: 'keywordsは不正なJSON形式を含んでいます',
  INVALID_URL: '不正なURL形式です',
  KEYWORD_REQUIRED: 'キーワードは名前が必須です',
  MAX_LENGTH_KEYWORD: `キーワードは${LENGTH_LIMITATION.KEYWORD.MAX}文字以内で入力してください`,
  MAX_LENGTH_TITLE: `タイトルは${LENGTH_LIMITATION.TITLE.MAX}文字以内で入力してください`,
  MAX_LENGTH_URL: `URLは${LENGTH_LIMITATION.URL.MAX}文字以内で入力してください`,
  MIN_LENGTH_KEYWORD: `キーワードは${LENGTH_LIMITATION.KEYWORD.MIN}文字以上で入力してください`,
  MIN_LENGTH_TITLE: `タイトルは${LENGTH_LIMITATION.TITLE.MIN}文字以上で入力してください`,
  PROTOCOL_CONSTRAINT: 'http または https で始まるURLを入力してください',
  TITLE_REQUIRED: 'タイトルは必須です',
  URL_REQUIRED: 'URLは必須です',
} as const
