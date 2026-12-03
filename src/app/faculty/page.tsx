import { MainLayout } from 'src/components/layout/MainLayout'
import { FacultyDashboard } from 'src/components/dashboard/FacultyDashboard'

export default function FacultyDashboardPage() {
  return (
    <MainLayout title="Faculty Dashboard" showSidebar>
      <FacultyDashboard />
    </MainLayout>
  )
}