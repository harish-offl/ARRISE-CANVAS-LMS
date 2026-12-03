import { ReactNode } from 'react'
import { Card } from '@/components/ui/card'

export interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: ReactNode
  bgColor?: string
}

export const StatCard = ({
  title,
  value,
  subtitle,
  icon,
  bgColor = 'primary',
}: StatCardProps) => (
  <Card className="p-6">
    <div className="flex items-start">
      <div className={`w-12 h-12 rounded-lg ${bgColor} flex items-center justify-center flex-shrink-0`}>
        {icon}
      </div>
      <div className="ml-4">
        <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{value}</p>
        {subtitle && <p className="text-sm text-gray-400 dark:text-gray-500">{subtitle}</p>}
      </div>
    </div>
  </Card>
)