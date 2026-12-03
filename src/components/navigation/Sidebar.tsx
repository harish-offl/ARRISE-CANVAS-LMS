"use client"

import Link from 'next/link'
import { Users, Layout, Settings, LogOut } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from 'src/lib/utils'
import AppearanceSettings from '../../../app/appearance-settings'

// Role-specific navigation items
type SidebarItem = {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  current?: boolean
  items?: SidebarItem[]
}

type SidebarItemsByRole = {
  [key in 'super_admin' | 'institution_admin' | 'faculty' | 'student']: SidebarItem[]
}

const SIDEBAR_ITEMS: SidebarItemsByRole = {
  super_admin: [
    { href: '/super-admin', label: 'Dashboard', icon: Layout, current: true },
    { href: '/super-admin/institutions', label: 'Institutions', icon: Users },
    { href: '/super-admin/departments', label: 'Departments', icon: Users },
    { href: '/super-admin/courses', label: 'Courses', icon: Layout },
    { href: '/super-admin/users', label: 'Users', icon: Users },
    { href: '/super-admin/analytics', label: 'Platform Analytics', icon: Settings },
  ],
  institution_admin: [
    { href: '/institution-admin', label: 'Dashboard', icon: Layout, current: true },
    { href: '/institution-admin/departments', label: 'Departments', icon: Users },
    { href: '/institution-admin/courses', label: 'Courses', icon: Layout },
    { href: '/institution-admin/users', label: 'Users', icon: Users },
    { href: '/institution-admin/reports', label: 'Reports', icon: Settings },
  ],
  faculty: [
    { href: '/faculty', label: 'Dashboard', icon: Layout, current: true },
    { href: '/faculty/courses', label: 'My Courses', icon: Layout },
    { href: '/faculty/assignments', label: 'Assignments', icon: Layout },
    { href: '/faculty/submissions', label: 'Submissions', icon: Layout },
    { href: '/faculty/grades', label: 'Grades', icon: Layout },
    { href: '/faculty/announcements', label: 'Announcements', icon: Layout },
    { href: '/faculty/calendar', label: 'Calendar', icon: Layout },
    { href: '/faculty/settings', label: 'Settings', icon: Layout },
  ],
  student: [
    { href: '/student', label: 'Dashboard', icon: Layout, current: true },
    { href: '/student/courses', label: 'My Courses', icon: Layout },
    { href: '/student/assignments', label: 'Assignments', icon: Layout },
    { href: '/student/grades', label: 'Grades', icon: Layout },
    { href: '/student/calendar', label: 'Calendar', icon: Layout },
    { href: '/student/inbox', label: 'Inbox', icon: Layout },
    { href: '/student/notes', label: 'Study Notes', icon: Layout },
    { href: '/student/settings', label: 'Settings', icon: Layout },
  ],
}

export const Sidebar = () => {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const path = pathname.split('/')[1] || 'student'
  const roleMap: Record<string, 'super_admin' | 'institution_admin' | 'faculty' | 'student'> = {
    super_admin: 'super_admin',
    institution_admin: 'institution_admin',
    faculty: 'faculty',
    student: 'student',
  }
  const role = roleMap[path] || 'student'

  return (
    <aside
      className={cn(
        'w-64 h-screen bg-gray-800 dark:bg-gray-900 flex-shrink-0 transition-colors duration-300 flex flex-col',
        collapsed ? 'w-20' : 'w-64',
        'shadow-2xl',
      )}
    >
      <div className="flex items-center justify-between padding-y-2 border-b border-gray-700 dark:border-gray-600">
        <div className="flex items-center gap-3">
          <Link href="/" className="font-bold text-xl tracking-wider">
            ARRiSE Canvas
          </Link>
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-md hover:bg-gray-600 dark:hover:bg-gray-500 transition-colors"
          aria-label="Toggle sidebar"
        >
          {collapsed ? (
            <Users className="w-5 h-5" />
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6L3 6l6 6M9 6l6 6M12 12l4 4M6 9l-6 6m6-6l6 6" />
            </svg>
          )}
        </button>
      </div>

      <nav className={cn(
        'flex flex-col flex-1 min-h-0 p-2 pt-6',
        collapsed ? 'p-1' : 'p-2',
      )}>
        <ul className="flex-space space-y-1">
          {SIDEBAR_ITEMS[role]?.map((item, index) => {
            const isCurrent = item.href === pathname || item.current
            const hasSubmenu = item.items && item.items.length > 0

            return (
              <li key={index} className="group">
                <button
                  onClick={() => {}}
                  className={cn(
                    'flex items-center rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-600 dark:hover:bg-gray-500 transition-colors',
                    isCurrent ? 'bg-primary text-primary-foreground' : 'bg-transparent',
                    'group-hover:text-gray-200 dark:group-hover:text-gray-400'
                  )}
                >
                  {item.icon && <item.icon className="w-4 h-4 mr-3" />}
                  <span>{item.label}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>

                {hasSubmenu && (
                  <ul
                    className={cn(
                      'mt-2 bg-gray-700 dark:bg-gray-600 rounded-md overflow-hidden',
                      collapsed ? 'hidden' : 'block',
                    )}
                  >
                    {item.items?.map((subitem, si) => {
                      const isSubCurrent = subitem.href === pathname
                      return (
                        <li key={si}>
                          <a
                            href={subitem.href}
                            className={cn(
                              'flex items-center px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-600 transition-colors',
                              isSubCurrent ? 'bg-primary text-primary-foreground' : 'hover:bg-gray-600'
                            )}
                          >
                            {subitem.icon && <subitem.icon className="w-4 h-4 mr-3" />}
                            {subitem.label}
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </nav>

      <AppearanceSettings variant="sidebar" collapsed={collapsed} />

      <div className="border-t border-gray-700 dark:border-gray-600">
        <button
          onClick={() => {
            // Logout
          }}
          className="w-full px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-red-600 dark:hover:bg-red-500 transition-colors"
        >
          <LogOut className="w-4 h-4 mr-2" /> Sign Out
        </button>
      </div>
    </aside>
  )
}