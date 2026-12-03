import { MainLayout } from '@/components/layout/MainLayout'
import { CourseWorkspace } from '@/components/course/CourseWorkspace'

export default function CoursePage() {
  return (
    <MainLayout title="Course Workspace" showSidebar>
      <CourseWorkspace />
    </MainLayout>
  )
}