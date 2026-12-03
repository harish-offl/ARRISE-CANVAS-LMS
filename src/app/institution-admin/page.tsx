import { MainLayout } from 'src/components/layout/MainLayout'
import { InstitutionAdminDashboard } from 'src/components/dashboard/InstitutionAdminDashboard'

export default function InstitutionAdminDashboardPage() {
  return (
    <MainLayout title="Institution Admin" showSidebar>
      <InstitutionAdminDashboard />
    </MainLayout>
  )
}