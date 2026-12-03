import { MainLayout } from '@/components/layout/MainLayout'
import { AssignmentCreationForm } from '@/components/faculty/AssignmentCreationForm'

export default function FacultyAssignmentsPage() {
  return (
    <MainLayout title="Assignments" showSidebar>
      <AssignmentCreationForm />
    </MainLayout>
  )
}