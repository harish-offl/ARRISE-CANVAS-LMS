import { ReactNode } from 'react'

export const Card = ({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) => {
  return <div className={className || 'rounded-lg border border-border bg-card p-6'}>{children}</div>
}