import { Sidebar } from 'src/components/navigation/Sidebar'
import { TopNav } from 'src/components/navigation/TopNav'
import { cn } from 'src/lib/utils'

interface MainLayoutProps {
  children: React.ReactNode
  title?: string
  showSidebar?: boolean
}

export const MainLayout = ({
  children,
  title = 'ARRiSE Canvas',
  showSidebar = true,
}: MainLayoutProps) => {
  return (
    <div className={cn(
      'min-h-screen bg-gray-50 dark:bg-gray-900',
      showSidebar && 'flex',
    )}>
      {showSidebar && <Sidebar />}

      <main
        aria-label={title}
        className={cn(
          'flex-1 w-full px-6 py-8',
          showSidebar && 'w-full',
        )}
      >
        <TopNav />
        <section className="pt-6">
          {children}
        </section>
      </main>
    </div>
  )
}