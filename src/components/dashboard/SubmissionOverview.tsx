import { Card } from '@/components/ui/card'

export const SubmissionOverview = () => {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-medium mb-4">Submission Overview</h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-medium">Submitted</span>
          <span className="text-primary">24</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-medium">Late</span>
          <span className="text-warning">5</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-medium">Under Review</span>
          <span className="text-warning">3</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-medium">Graded</span>
          <span className="text-success">15</span>
        </div>
      </div>
    </Card>
  )
}