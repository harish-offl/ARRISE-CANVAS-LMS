import { Card } from '@/components/ui/card'

export const RecentUploads = () => {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-medium mb-4">Recent Uploads</h3>
      <div className="space-y-3 max-h-40 overflow-y-auto">
        <div className="flex items-start">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 1 0 7h5.5m-2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4" />
            </svg>
          </div>
          <div className="ml-3 flex-1">
            <p className="font-medium">Distributed Computing Notes</p>
            <p className="text-xs text-gray-500">2 hours ago</p>
          </div>
        </div>
        <div className="flex items-start">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 1 0 7h5.5m-2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4" />
            </svg>
          </div>
          <div className="ml-3 flex-1">
            <p className="font-medium">Assignment 1 Questions PDF</p>
            <p className="text-xs text-gray-500">Yesterday</p>
          </div>
        </div>
        <div className="flex items-start">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 1 0 7h5.5m-2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4" />
            </svg>
          </div>
          <div className="ml-3 flex-1">
            <p className="font-medium">Week 3 Lecture PPT</p>
            <p className="text-xs text-gray-500">3 days ago</p>
          </div>
        </div>
      </div>
    </Card>
  )
}