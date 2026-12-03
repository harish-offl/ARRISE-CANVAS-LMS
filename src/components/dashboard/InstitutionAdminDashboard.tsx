import { Card } from '@/components/ui/card'
import { StatCard } from '@/components/dashboard/StatCard'
import { Users, Layout, Building, Folder, BarChart, Clipboard, Settings, Shield, LogOut } from 'lucide-react'

export const InstitutionAdminDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 mb-6">
        <StatCard
          title="Total Faculty"
          value="45"
          subtitle="Active this year"
          icon={<Users className="w-6 h-6" />}
        />
        <StatCard
          title="Total Students"
          value="520"
          subtitle="Enrolled across all courses"
          icon={<Users className="w-6 h-6" />}
        />
        <StatCard
          title="Total Courses"
          value="38"
          subtitle="Active courses"
          icon={<Layout className="w-6 h-6" />}
        />
        <StatCard
          title="Departments"
          value="12"
          subtitle="Institution departments"
          icon={<Building className="w-6 h-6" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-medium mb-4">Department Performance</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span>Computer Science</span>
              <span>87% completion</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Electrical Engineering</span>
              <span>72% completion</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Mechanical Engineering</span>
              <span>65% completion</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-medium mb-4">Faculty Allocation</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span>Prof. Smith</span>
              <span>5 courses</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Prof. Johnson</span>
              <span>4 courses</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Prof. Williams</span>
              <span>6 courses</span>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-medium mb-4">Student Enrolment</h3>
        <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded-lg">
          {'/* Chart would go here */'}
          <p className="text-center py-12 text-gray-500 dark:text-gray-400">Enrolment chart</p>
        </div>
      </Card>
    </div>
  )
}