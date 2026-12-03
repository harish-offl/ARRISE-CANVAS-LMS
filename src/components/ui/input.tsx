import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  multiline?: false
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  multiline: true
}

export type InputProps = TextInputProps | TextareaProps

const inputClasses =
  'w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-50'

export function Input(props: InputProps) {
  if (props.multiline) {
    const { className, multiline, ...textareaProps } = props
    return (
      <textarea
        className={`${inputClasses} min-h-24 resize-y ${className ?? ''}`}
        aria-multiline={multiline}
        {...textareaProps}
      />
    )
  }

  const { className, ...inputProps } = props
  return <input className={`${inputClasses} ${className ?? ''}`} {...inputProps} />
}
