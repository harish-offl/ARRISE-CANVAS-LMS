import { MainLayout } from 'src/components/layout/MainLayout'
import { StudentDashboard } from 'src/components/dashboard/StudentDashboard'

export default function StudentDashboardPage() {
  return (
    <MainLayout title="Student Dashboard" showSidebar>
      <StudentDashboard />
    </MainLayout>
  )
}