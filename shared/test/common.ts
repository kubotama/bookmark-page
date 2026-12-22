export type TestCase = {
  errorName: string
  params?: { bookmark_id: string; keyword_id: string }
  payload?: { error?: string; success: boolean }
  status?: number
}
