import React, { useId } from 'react'

import { Input } from './Input'

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export const FormInput = ({
  className,
  id,
  label,
  type = 'text',
  ...props
}: FormInputProps) => {
  // idが指定されていなければユニークなIDを自動生成して label と input を紐付ける
  const generatedId = useId()
  const inputId = id || generatedId

  return (
    <>
      <label className="text-sm font-medium text-slate-600" htmlFor={inputId}>
        {label}
      </label>
      <Input
        aria-label={label}
        className={className}
        id={inputId}
        type={type}
        {...props}
      />
    </>
  )
}
