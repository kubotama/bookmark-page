import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Input } from './Input'

describe('Input', () => {
  it('渡した属性が、入力欄に反映されること', () => {
    render(<Input aria-label="名前" placeholder="入力" />)

    expect(screen.getByRole('textbox', { name: '名前' })).toHaveAttribute(
      'placeholder',
      '入力',
    )
  })

  it('入力した内容が、onChange に渡ること', async () => {
    const onChange = vi.fn()
    render(<Input aria-label="名前" onChange={onChange} />)

    await userEvent.type(screen.getByRole('textbox', { name: '名前' }), 'a')

    expect(onChange).toHaveBeenCalled()
  })

  it('背景が白で、項目の行と見分けやすい枠の色であること', () => {
    render(<Input aria-label="名前" />)

    const input = screen.getByRole('textbox', { name: '名前' })
    expect(input).toHaveClass('bg-white', 'border-slate-500')
  })

  it('className で、背景の色を上書きできること', () => {
    render(<Input aria-label="名前" className="bg-red-100" />)

    const input = screen.getByRole('textbox', { name: '名前' })
    expect(input).toHaveClass('bg-red-100')
    expect(input).not.toHaveClass('bg-white')
  })

  it('disabled のとき、入力できないこと', () => {
    render(<Input aria-label="名前" disabled />)

    expect(screen.getByRole('textbox', { name: '名前' })).toBeDisabled()
  })

  it('readOnly のとき、読み取り専用の背景色の指定が付くこと', () => {
    render(<Input aria-label="名前" readOnly />)

    expect(screen.getByRole('textbox', { name: '名前' })).toHaveClass(
      'read-only:bg-slate-500',
    )
  })
})
