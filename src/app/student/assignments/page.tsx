import { MainLayout } from '@/components/layout/MainLayout'
import { StudentAssignmentPage } from '@/components/student/StudentAssignmentPage'

export default function StudentAssignmentsPage() {
  return (
    <MainLayout title="Assignments" showSidebar>
      <StudentAssignmentPage />
    </MainLayout>
  )
}