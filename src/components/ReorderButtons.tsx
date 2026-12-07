import { Button } from '../../shared/components/Button'
import { UI_LABELS } from '../../shared/constants/uiMessages'

type ReorderButtonsProps = {
  disabled?: boolean
  isFirst: boolean
  isLast: boolean
  label: string
  onMove: (offset: -1 | 1) => void
}

export const ReorderButtons = ({
  disabled = false,
  isFirst,
  isLast,
  label,
  onMove,
}: ReorderButtonsProps) => {
  return (
    <div className="flex gap-2">
      <Button
        aria-label={`${label} ${UI_LABELS.ACTIONS.MOVE_UP}`}
        className="px-3 py-0.5 text-sm"
        disabled={disabled || isFirst}
        onClick={() => onMove(-1)}
        type="button"
      >
        ↑
      </Button>
      <Button
        aria-label={`${label} ${UI_LABELS.ACTIONS.MOVE_DOWN}`}
        className="px-3 py-0.5 text-sm"
        disabled={disabled || isLast}
        onClick={() => onMove(1)}
        type="button"
      >
        ↓
      </Button>
    </div>
  )
}
