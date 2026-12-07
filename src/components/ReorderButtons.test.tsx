import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { UI_LABELS } from '../../shared/constants/uiMessages'
import { ReorderButtons } from './ReorderButtons'

const label = 'タイトル'
const upName = `${label} ${UI_LABELS.ACTIONS.MOVE_UP}`
const downName = `${label} ${UI_LABELS.ACTIONS.MOVE_DOWN}`

const renderButtons = (
  props: Partial<React.ComponentProps<typeof ReorderButtons>> = {},
) => {
  const onMove = vi.fn()
  render(
    <ReorderButtons
      isFirst={false}
      isLast={false}
      label={label}
      onMove={onMove}
      {...props}
    />,
  )
  return { onMove }
}

describe('ReorderButtons', () => {
  it('「↑」を押すと -1、「↓」を押すと 1 で onMove が呼ばれる', async () => {
    const { onMove } = renderButtons()

    await userEvent.click(screen.getByRole('button', { name: upName }))
    expect(onMove).toHaveBeenLastCalledWith(-1)

    await userEvent.click(screen.getByRole('button', { name: downName }))
    expect(onMove).toHaveBeenLastCalledWith(1)
  })

  it('先頭の行は「↑」、末尾の行は「↓」が押せない', () => {
    renderButtons({ isFirst: true, isLast: true })

    expect(screen.getByRole('button', { name: upName })).toBeDisabled()
    expect(screen.getByRole('button', { name: downName })).toBeDisabled()
  })

  it('disabled のとき、どちらのボタンも押せない', () => {
    renderButtons({ disabled: true })

    expect(screen.getByRole('button', { name: upName })).toBeDisabled()
    expect(screen.getByRole('button', { name: downName })).toBeDisabled()
  })
})
