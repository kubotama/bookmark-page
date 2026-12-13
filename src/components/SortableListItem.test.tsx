import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { UI_LABELS } from '../../shared/constants/uiMessages'
import { SortableList } from './SortableList'
import { SortableListItem } from './SortableListItem'

const label = 'タイトル'
const handleName = `${label} ${UI_LABELS.ACTIONS.DRAG}`

const renderItem = (disabled = false) =>
  render(
    <SortableList ids={['a']} onReorder={() => {}}>
      <SortableListItem disabled={disabled} id="a" label={label}>
        {(dragHandle) => <div>{dragHandle}</div>}
      </SortableListItem>
    </SortableList>,
  )

describe('SortableListItem', () => {
  it('ドラッグ用のグリップが表示されること', () => {
    renderItem()

    expect(screen.getByRole('button', { name: handleName })).toBeEnabled()
  })

  it('disabled のとき、グリップが押せないこと', () => {
    renderItem(true)

    expect(screen.getByRole('button', { name: handleName })).toBeDisabled()
  })
})
