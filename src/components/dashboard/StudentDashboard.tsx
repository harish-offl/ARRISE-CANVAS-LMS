import { Card } from '@/components/ui/card'
import { StatCard } from '@/components/dashboard/StatCard'
import { UpcomingDeadlines } from '@/components/dashboard/UpcomingDeadlines'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import { CalendarWidget } from '@/components/dashboard/CalendarWidget'

export const StudentDashboard = () => {
  return (
    <div className="space-y-6">
      <StatCards />

      <UpcomingDeadlines />

      <RecentActivity />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CalendarWidget />
        <RecentActivity />
      </div>
    </div>
  )
}

const StatCards = () => (
  <div className="grid grid-cols-2 gap-4 mb-6">
    <Card className="p-6">
      <div className="flex items-start">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 1 0 7h5.5m-2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4" />
          </svg>
        </div>
        <div className="ml-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">My Courses</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">8</p>
        </div>
      </div>
    </Card>

    <Card className="p-6">
      <div className="flex items-start">
        <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div className="ml-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Pending Assignments</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">3</p>
        </div>
      </div>
    </Card>

    <Card className="p-6">
      <div className="flex items-start">
        <div className="w-12 h-12 rounded-lg bg-info/10 flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6 text-info" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </div>
        <div className="ml-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Completed</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">12</p>
        </div>
      </div>
    </Card>

    <Card className="p-6">
      <div className="flex items-start">
        <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6 text-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="10" />
          </svg>
        </div>
        <div className="ml-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Average Grade</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">B+</p>
        </div>
      </div>
    </Card>
  </div>
)

const UpcomingDeadlines = () => (
  <Card className="p-6">
    <h3 className="text-lg font-medium mb-4">Upcoming Deadlines</h3>
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-medium">Assignment 1: Distributed Computing</span>
        <span className="text-sm text-gray-500">Due: Dec 15</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-medium">Quiz 1: Chapters 1-3</span>
        <span className="text-sm text-gray-500">Due: Dec 20</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-medium">Midterm Exam</span>
        <span className="text-sm text-gray-500">Due: Jan 5</span>
      </div>
    </div>
  </Card>
)

const RecentActivity = () => (
  <Card className="p-6">
    <h3 className="text-lg font-medium mb-4">Recent Activity</h3>
    <div className="space-y-3 max-h-40 overflow-y-auto">
      <div className="flex items-start">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="1" x2="12" y2="23" /><circle cx="12" cy="12" r="10" /><path d="m16 16-4-4 4-4" />
          </svg>
        </div>
        <div className="ml-3 flex-1">
          <p className="font-medium">New assignment posted</p>
          <p className="text-xs text-gray-500">2 hours ago</p>
        </div>
      </div>
      <div className="flex items-start">
        <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div className="ml-3 flex-1">
          <p className="font-medium">Assignment returned</p>
          <p className="text-xs text-gray-500">Yesterday</p>
        </div>
      </div>
    </div>
  </Card>
)

const CalendarWidget = () => (
  <Card className="p-6">
    <h3 className="text-lg font-medium mb-4">Academic Calendar</h3>
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span>Dec 10</span>
        <span className="text-primary">Assignment Due</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span>Dec 12</span>
        <span className="text-success">Quiz</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span>Dec 15</span>
        <span className="text-warning">Midterm</span>
      </div>
    </div>
  </Card>
)