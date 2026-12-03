// @ts-ignore
import { Card } from '@/components/ui/card'
// @ts-ignore
import { StatCard } from '@/components/dashboard/StatCard'
// @ts-ignore
import { UpcomingAssignments } from '@/components/dashboard/UpcomingAssignments'
// @ts-ignore
import { SubmissionOverview } from '@/components/dashboard/SubmissionOverview'
// @ts-ignore
import { RecentUploads } from '@/components/dashboard/RecentUploads'

export const FacultyDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 mb-6">
        <StatCard
          title="Assigned Courses"
          value="4"
          subtitle="Current semester"
          icon={<svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2V6l7 7L21 6z" /></svg>}
        />
        <StatCard
          title="Active Assignments"
          value="12"
          subtitle="Pending evaluation"
          icon={<svg className="w-6 h-6 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
        />
        <StatCard
          title="Students"
          value="28"
          subtitle="Enrolled this semester"
          icon={<svg className="w-6 h-6 text-info" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>}
        />
        <StatCard
          title="Pending Evaluations"
          value="5"
          subtitle="Awaiting grading"
          icon={<svg className="w-6 h-6 text-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="10" /></svg>}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UpcomingAssignments />
        <SubmissionOverview />
      </div>

      <RecentUploads />
    </div>
  )
}