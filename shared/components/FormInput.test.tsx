import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { FormInput } from './FormInput'

describe('FormInput', () => {
  it('見出しと入力欄が関連付けられていること', () => {
    render(<FormInput label="タイトル" />)

    expect(screen.getByLabelText('タイトル')).toBeInTheDocument()
    expect(
      screen.getByRole('textbox', { name: 'タイトル' }),
    ).toBeInTheDocument()
  })

  it('id を指定すると、その id が入力欄に付くこと', () => {
    render(<FormInput id="title-input" label="タイトル" />)

    expect(screen.getByRole('textbox', { name: 'タイトル' })).toHaveAttribute(
      'id',
      'title-input',
    )
  })

  it('type を指定しないときは、text になること', () => {
    render(<FormInput label="タイトル" />)

    expect(screen.getByRole('textbox', { name: 'タイトル' })).toHaveAttribute(
      'type',
      'text',
    )
  })

  it('入力した内容が、onChange に渡ること', async () => {
    const onChange = vi.fn()
    render(<FormInput label="タイトル" onChange={onChange} />)

    await userEvent.type(screen.getByRole('textbox', { name: 'タイトル' }), 'a')

    expect(onChange).toHaveBeenCalled()
  })

  it('入力欄が、白の背景になっていること', () => {
    render(<FormInput label="タイトル" />)

    expect(screen.getByRole('textbox', { name: 'タイトル' })).toHaveClass(
      'bg-white',
    )
  })

  it('readOnly を指定すると、入力欄が読み取り専用になること', () => {
    render(<FormInput label="リンクテキスト" readOnly />)

    expect(
      screen.getByRole('textbox', { name: 'リンクテキスト' }),
    ).toHaveAttribute('readonly')
  })

  it('id の指定が切り替わっても、生成された ID が変わらないこと', () => {
    const { rerender } = render(<FormInput label="タイトル" />)
    const generatedId = screen.getByRole('textbox', { name: 'タイトル' }).id
    expect(generatedId).not.toBe('')

    // id あり → id なし の順に切り替える
    rerender(<FormInput id="title-input" label="タイトル" />)
    rerender(<FormInput label="タイトル" />)

    expect(screen.getByRole('textbox', { name: 'タイトル' })).toHaveAttribute(
      'id',
      generatedId,
    )
  })
})
