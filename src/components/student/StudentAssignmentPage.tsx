'use client'

import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface StudentAssignment {
  id: string
  title: string
  description: string
  deadline: string
  submissionFormat: 'pdf' | 'docx' | 'pptx'
  status: 'submitted' | 'not_submitted' | 'late' | 'under_review' | 'graded'
  finalScore?: number
  feedback?: string
}

export const StudentAssignmentPage = () => {
  const [assignments, setAssignments] = useState<StudentAssignment[]>([
    {
      id: '1',
      title: 'Assignment 1: Distributed Computing',
      description: 'Implement a distributed computing solution using Python',
      deadline: '2026-12-15',
      submissionFormat: 'pdf',
      status: 'not_submitted',
    },
    {
      id: '2',
      title: 'Quiz 1: Chapters 1-3',
      description: 'Multiple choice quiz on distributed systems fundamentals',
      deadline: '2026-12-20',
      submissionFormat: 'pdf',
      status: 'not_submitted',
    },
  ])

  const [selectedAssignment, setSelectedAssignment] = useState<StudentAssignment | null>(null)
  const [submissionFile, setSubmissionFile] = useState<File | null>(null)
  const [submissionComment, setSubmissionComment] = useState('')

  const handleSelectAssignment = (assignment: StudentAssignment) => {
    setSelectedAssignment(assignment)
  }

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSubmissionFile(file)
    }
  }

  const handleSubmit = async () => {
    if (!selectedAssignment || !submissionFile) return

    // In a real implementation, this would upload the submission to Supabase
    // and save the submission record with timestamp
    alert('Submission received! Your work has been submitted successfully.')
    const submittedAssignment = { ...selectedAssignment, status: 'submitted' as const }
    setAssignments((currentAssignments) =>
      currentAssignments.map((assignment) =>
        assignment.id === submittedAssignment.id ? submittedAssignment : assignment,
      ),
    )
    setSelectedAssignment(submittedAssignment)
    setSubmissionFile(null)
    setSubmissionComment('')
  }

  if (!selectedAssignment) {
    return (
      <div className="p-6 text-center">
        <h2>My Assignments</h2>
        <p>Select an assignment to view details and submit.</p>
        <div className="mt-4">
          {assignments.map((assignment) => (
            <div
              key={assignment.id}
              className="border rounded-lg p-4 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition-colors mb-2"
              onClick={() => handleSelectAssignment(assignment)}
            >
              <h3 className="font-medium">{assignment.title}</h3>
              <p className="text-sm text-gray-500">Deadline: {assignment.deadline}</p>
              <p className="text-sm text-gray-400">Status: {assignment.status}</p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <Card className="p-4 mb-6">
        <h3 className="font-medium mb-2">
          {selectedAssignment?.title || 'Assignment Details'}
        </h3>
        <p className="text-sm text-gray-500">Deadline: {selectedAssignment?.deadline}</p>
        <p className="text-sm text-gray-500">Format: {selectedAssignment?.submissionFormat}</p>
        <p className="text-sm text-gray-500">Status: {selectedAssignment?.status}</p>
      </Card>

      {selectedAssignment && (
        <div>
          <h4 className="font-medium mb-3">Instructions</h4>
          <p className="text-sm text-gray-600">{selectedAssignment?.description}</p>

          <div className="mt-4">
            <label className="block mb-2">
              <span className="font-medium">Submit Assignment</span>
              <Input
                type="file"
                accept={selectedAssignment?.submissionFormat === 'pdf' ? '.pdf' : selectedAssignment?.submissionFormat === 'docx' ? '.docx' : '.pptx'}
                onChange={handleFileChange}
              />
              <p className="text-xs text-gray-400">Max {selectedAssignment?.submissionFormat === 'pdf' ? 'PDF' : selectedAssignment?.submissionFormat === 'docx' ? 'DOCX' : 'PPTX'} files</p>
            </label>
            <Input
              placeholder="Optional submission comment"
              value={submissionComment}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setSubmissionComment(event.target.value)}
            />
          </div>

          <Button onClick={handleSubmit} disabled={!submissionFile} className="w-full">
            {submissionFile ? 'Submit Assignment' : 'Select a file first'}
          </Button>
        </div>
      )}
    </div>
  )
}