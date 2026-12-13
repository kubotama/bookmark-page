import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { ReactNode } from 'react'

import { UI_LABELS } from '../../shared/constants/uiMessages'
import { cn } from '../../shared/lib/utils'

type SortableListItemProps = {
  children: (dragHandle: ReactNode) => ReactNode
  disabled?: boolean
  id: string
  label: string
}

/**
 * 💡 並べ替えできる1行分の部品。ドラッグの開始点になる「グリップ」を作り、
 * children に渡す（ListItem の action の中に置く）。
 */
export const SortableListItem = ({
  children,
  disabled = false,
  id,
  label,
}: SortableListItemProps) => {
  const {
    attributes,
    isDragging,
    listeners,
    setActivatorNodeRef,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ disabled, id })

  const dragHandle = (
    <button
      aria-label={`${label} ${UI_LABELS.ACTIONS.DRAG}`}
      className="cursor-grab touch-none px-2 text-slate-500 hover:text-slate-800 disabled:cursor-not-allowed disabled:text-slate-300"
      disabled={disabled}
      ref={setActivatorNodeRef}
      type="button"
      {...attributes}
      {...listeners}
    >
      ⋮⋮
    </button>
  )

  return (
    <div
      className={cn(
        'relative w-full',
        isDragging && 'z-20 opacity-80 shadow-md',
      )}
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      {children(dragHandle)}
    </div>
  )
}
