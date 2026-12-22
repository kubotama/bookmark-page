export const ERROR_MESSAGE = {
  AUTH_ERROR: '認証エラー',
  DB_BINDING_ERROR: (binding: string) =>
    `データベース ${binding} のバインディングが設定されていません`,
  FAILED_ADD_KEYWORD: 'キーワードの登録に失敗しました',
  FAILED_ASSIGN_RELATION: 'ブックマークとキーワードの関連付けに失敗しました',
  FAILED_DELETE_BOOKMARK: 'ブックマークの削除に失敗しました',
  FAILED_DELETE_KEYWORD: 'キーワードの削除に失敗しました',
  FAILED_REORDER_BOOKMARK: 'ブックマークの並び替えに失敗しました',
  FAILED_REORDER_KEYWORD: 'キーワードの並び替えに失敗しました',
  FAILED_UNASSIGN_RELATION: 'ブックマークとキーワードの関連解除に失敗しました',
  FAILED_UPDATE_BOOKMARK: 'ブックマークの更新に失敗しました',
  FAILED_UPDATE_KEYWORD: 'キーワードの更新に失敗しました',
  INSERT_BKRELATION_ERROR: 'ブックマークとキーワードの関連付けに失敗しました',
  INSERT_BOOKMARK_ERROR: 'ブックマークの追加に失敗しました',
  INSERT_KEYWORD_ERROR: 'キーワードの追加に失敗しました',
  INVALID_JSON_FORMAT: 'JSON形式が正しくありません',
  SERVER_ERROR: 'サーバーエラーが発生しました',
  STATUS_CODE: (code: number) => `ステータスコード: ${code}`,
} as const

export const UI_LABELS = {
  ACTIONS: {
    ADD_BOOKMARK: 'ブックマークを追加',
    ADD_KEYWORD: '登録',
    ADDING_BOOKMARK: 'ブックマークを追加中...',
    ASSIGN: '追加',
    BACK: '戻る',
    DELETE: '削除',
    DETAIL: '詳細',
    DRAG: 'ドラッグで並び替え',
    KEYWORD_REGISTERED: '登録済',
    LOADING: '読み込み中...',
    MOVE_DOWN: '下へ',
    MOVE_UP: '上へ',
    OPEN: '開く',
    SAVE_API_URL: 'APIのURLを保存',
    UNASSIGN: '解除',
    UPDATE: '更新',
    VERIFY_API_URL: 'APIのURLを検証',
  },
  FIELDS: {
    ADD_KEYWORD: '登録するキーワード',
    API_URL: 'APIのURL',
    ASSIGNED_BOOKMARK: '関連付けられているブックマーク',
    ASSIGNED_KEYWORD: '関連付けられているキーワード',
    KEYWORD_NAME: 'キーワード名',
    LINK_TEXT: 'リンク',
    TITLE: 'タイトル',
    UNASSIGNED_BOOKMARK: '関連付けられていないブックマーク',
    UNASSIGNED_KEYWORD: '関連付けられていないキーワード',
    URL: 'URL',
  },
  HEADER: {
    ADD_BOOKMARK: 'ブックマークの追加',
    NO_BOOKMARKS: 'ブックマークがありません。',
    NO_KEYWORDS: 'キーワードがありません。',
    PAGE_HEADER: 'Bookmark Page',
  },
  NAVIGATION: {
    BOOKMARK: 'ブックマーク',
    KEYWORD: 'キーワード',
    MAIN: 'メインメニュー',
  },
} as const

export const UI_MESSAGES = {
  API: {
    DB_ERROR: 'データベースにエラーが発生しました',
    DUPLICATE_BKRELATION:
      'このブックマークとキーワードは既に関連付けられています。',
    DUPLICATE_KEYWORD: 'このキーワードは既に登録されています。',
    DUPLICATE_URL: 'このURLは既に登録されています。',
    FAILED_CONNECT_SERVER:
      '接続に失敗しました。URLまたはサーバーの状態を確認してください。',
    FAILED_SAVE_API_URL: 'APIのURLの保存に失敗しました。',
    NOT_FOUND_BOOKMARK: '指定されたブックマークが見つかりません。',
    NOT_FOUND_KEYWORD: '指定されたキーワードが見つかりません。',
    REORDER_MISMATCH:
      '一覧が更新されています。画面を更新して、もう一度並び替えてください',
    SAVED_API_URL: 'APIのURLを保存しました。',
    TIMEOUT_CONNECT_SERVER:
      '接続がタイムアウトしました。URLが正しいか確認してください。',
  },
  AUTH: {
    INVALID_RESPONSE:
      'APIから不正な応答（HTML）が返されました。Zero Trustのバイパス設定を確認してください。',
    ZERO_TRUST_AUTH_ERROR:
      'Zero Trust のログインセッションが見つかりません。先にブラウザでWEB画面を開いてログインしてください。',
  },
  BOOKMARKS: {
    ADDED_BOOKMARK: 'ブックマークを追加しました！',
    CONFIRM_DELETE: (title: string) =>
      `ブックマーク「${title}」を削除してもよろしいですか？`,
    REGISTERED_BOOKMARKS: (count: number) =>
      `${count}件のブックマークが登録されています。`,
  },
  KEYWORDS: {
    CONFIRM_DELETE: (title: string) =>
      `キーワード「${title}」を削除してもよろしいですか？`,
  },
  OTHER: {
    UNEXPECTED_ERROR: '予期せぬエラーが発生しました。',
  },
} as const
