import { z } from 'zod'

import { UuidSchema } from './common'

// 並び替えで送る、一覧全体のIDの配列（先頭から順番）
export const ReorderSchema = z.object({
  ids: z.array(UuidSchema),
})

export type ReorderPayload = z.infer<typeof ReorderSchema>
