import {
  closestCenter,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { ReactNode } from 'react'

import { reorderIds } from '../lib/order'

type SortableListProps = {
  children: ReactNode
  ids: string[]
  onReorder: (ids: string[]) => void
}

/**
 * 💡 ドラッグ＆ドロップで並べ替えられる一覧の入れ物。
 * ドラッグが終わったら、新しい ID の並びを onReorder に渡す。
 */
export const SortableList = ({
  children,
  ids,
  onReorder,
}: SortableListProps) => {
  const sensors = useSensors(
    // マウスとタッチ。少し動かしてから、ドラッグを始める（誤操作の防止）
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    // キーボード（グリップにフォーカスして、Space で持ち上げ、矢印キーで移動）
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over) {
      return
    }

    const reordered = reorderIds(ids, String(active.id), String(over.id))
    if (reordered) {
      onReorder(reordered)
    }
  }

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      sensors={sensors}
    >
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        {children}
      </SortableContext>
    </DndContext>
  )
}
