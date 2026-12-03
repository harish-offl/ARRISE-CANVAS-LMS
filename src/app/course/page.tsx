// @ts-ignore
import { MainLayout } from '@/components/layout/MainLayout'
// @ts-ignore
import { CourseWorkspace } from '@/components/course/CourseWorkspace'

export default function CoursePage() {
  return (
    <MainLayout title="Course Workspace" showSidebar>
      <CourseWorkspace />
    </MainLayout>
  )
}