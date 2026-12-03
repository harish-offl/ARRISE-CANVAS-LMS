'use client'

import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Card } from '@/components/ui/card'

interface AssignmentFormValues {
  title: string
  instructions: string
  maxMarks: string
  issueDate: string
  deadline: string
  submissionFormat: 'pdf' | 'docx' | 'pptx'
  allowLateSubmissions: boolean
  targetStudents: 'all' | 'individual' | 'groups'
  selectedStudents: string[]
}

const initialDate = new Date()
const initialIssueDate = initialDate.toISOString().split('T')[0]
const initialDeadline = new Date(initialDate.getTime() + 7 * 24 * 60 * 60 * 1000)
  .toISOString()
  .split('T')[0]

function isSubmissionFormat(value: string): value is AssignmentFormValues['submissionFormat'] {
  return value === 'pdf' || value === 'docx' || value === 'pptx'
}

export const AssignmentCreationForm = () => {
  const [form, setForm] = useState<AssignmentFormValues>({
    title: '',
    instructions: '',
    maxMarks: '',
    issueDate: initialIssueDate,
    deadline: initialDeadline,
    submissionFormat: 'pdf',
    allowLateSubmissions: false,
    targetStudents: 'all',
    selectedStudents: [],
  })

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // In a real implementation, this would save the assignment to Supabase
    alert('Assignment created successfully!')
  }

  return (
    <Card className="p-6">
      <h2 className="text-xl font-medium mb-6">Create Assignment</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          placeholder="Assignment title"
          value={form.title}
          onChange={(event: ChangeEvent<HTMLInputElement>) => setForm({ ...form, title: event.target.value })}
          required
        />

        <Input
          placeholder="Assignment instructions"
          value={form.instructions}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setForm({ ...form, instructions: event.target.value })}
          multiline
          rows={4}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            placeholder="Max marks"
            type="number"
            value={form.maxMarks}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setForm({ ...form, maxMarks: event.target.value })}
          />

          <Input
            placeholder="Issue date"
            type="date"
            value={form.issueDate}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setForm({ ...form, issueDate: event.target.value })}
          />

          <Input
            placeholder="Deadline"
            type="date"
            value={form.deadline}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setForm({ ...form, deadline: event.target.value })}
          />
        </div>

        <Select
          value={form.submissionFormat}
          onChange={(event: ChangeEvent<HTMLSelectElement>) => {
            const submissionFormat = event.target.value
            if (isSubmissionFormat(submissionFormat)) {
              setForm({ ...form, submissionFormat })
            }
          }}
          className="w-full"
        >
          <option value="pdf">PDF</option>
          <option value="docx">DOCX</option>
          <option value="pptx">PPTX</option>
        </Select>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.allowLateSubmissions}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setForm({ ...form, allowLateSubmissions: event.target.checked })}
          />
          <span>Allow late submissions</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="targetStudents"
            value="all"
            checked={form.targetStudents === 'all'}
            onChange={() => setForm({ ...form, targetStudents: 'all' })}
          />
          <span>Entire class</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="targetStudents"
            value="individual"
            checked={form.targetStudents === 'individual'}
            onChange={() => setForm({ ...form, targetStudents: 'individual' })}
          />
          <span>Individual students</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="targetStudents"
            value="groups"
            checked={form.targetStudents === 'groups'}
            onChange={() => setForm({ ...form, targetStudents: 'groups' })}
          />
          <span>Groups</span>
        </label>

        <Button type="submit" disabled={!form.title} className="w-full">
          {form.title ? 'Publish Assignment' : 'Sign in to publish'}
        </Button>
      </form>
    </Card>
  )
}