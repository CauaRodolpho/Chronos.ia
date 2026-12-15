import type { InputHTMLAttributes } from 'react'

import { Divider } from './Divider'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  prefix?: string
  suffix?: string
}

export function Input({ prefix, suffix, ...rest }: InputProps) {
  return (
    <div className="bg-input shadow-ds-inset-shadow-1 flex items-center rounded-2xl p-4">
      {prefix && (
        <>
          <span className="text-muted-foreground text-sm font-medium">
            {prefix}
          </span>
          <Divider orientation="vertical" />
        </>
      )}
      <input
        className="text-foreground placeholder:text-muted-foreground w-full bg-transparent text-sm outline-none"
        autoFocus
        {...rest}
      />
      {suffix && (
        <>
          <Divider orientation="vertical" />
          <span className="text-muted-foreground text-sm font-medium">
            {suffix}
          </span>
        </>
      )}
    </div>
  )
}
