'use client'

import { useState, type ReactNode } from 'react'
import {
  BarChart3,
  BookOpen,
  FileText,
  Folder,
  Grid3X3,
  LayoutDashboard,
  MessageCircle,
  MessageSquare,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { Card } from 'src/components/ui/card'

type CourseModule =
  | 'home'
  | 'assignments'
  | 'activity'
  | 'quizzes'
  | 'grades'
  | 'people'
  | 'announcements'
  | 'discussions'
  | 'files'
  | 'syllabus'
  | 'rubrics'

const COURSE_NAVIGATION: { key: CourseModule; label: string; icon: LucideIcon }[] = [
  { key: 'home', label: 'Home', icon: LayoutDashboard },
  { key: 'assignments', label: 'Assignments', icon: FileText },
  { key: 'activity', label: 'Activity', icon: MessageSquare },
  { key: 'quizzes', label: 'Quizzes', icon: Zap },
  { key: 'grades', label: 'Grades', icon: BarChart3 },
  { key: 'people', label: 'People', icon: Users },
  { key: 'announcements', label: 'Announcements', icon: MessageCircle },
  { key: 'discussions', label: 'Discussions', icon: MessageSquare },
  { key: 'files', label: 'Files', icon: Folder },
  { key: 'syllabus', label: 'Syllabus', icon: BookOpen },
  { key: 'rubrics', label: 'Rubrics', icon: Grid3X3 },
]

// Course module content
const COURSE_MODULES: Record<CourseModule, ReactNode> = {
  home: (
    <div className="p-6">
      <h2 className="text-xl font-medium mb-4">Course Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <h3 className="font-bold">Distributed Computing</h3>
          <p className="text-gray-600 dark:text-gray-300">Course Code: CS 451</p>
          <p className="text-gray-600 dark:text-gray-300">Semester: Fall 2026</p>
          <p className="text-gray-600 dark:text-gray-300">Faculty: Prof. Johnson</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <h3 className="font-bold">Upcoming Deadlines</h3>
          <ul className="list-disc pl-5 text-gray-600 dark:text-gray-300">
            <li>Assignment 1: Due Dec 15</li>
            <li>Quiz 1: Due Dec 20</li>
            <li>Midterm: Due Jan 5</li>
          </ul>
        </div>
      </div>
    </div>
  ),
  assignments: (
    <div className="p-6">
      <h2 className="text-xl font-medium mb-4">Assignments</h2>
      <Card className="p-4 mb-4">
        <h3 className="font-semibold mb-2">Create New Assignment</h3>
        <p className="text-sm text-gray-500">Upload assignment PDF, set instructions and marks, select students, publish.</p>
      </Card>
      <Card className="p-4">
        <h3 className="font-semibold mb-2">My Submissions</h3>
        <p className="text-sm text-gray-500">View submission status, grades, and feedback.</p>
      </Card>
    </div>
  ),
  activity: (
    <div className="p-6">
      <h2 className="text-xl font-medium mb-4">Course Activity</h2>
      <Card className="mb-4 max-h-[400px] overflow-y-auto p-4">
        <div className="space-y-3">
          <div className="flex items-start">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" /><circle cx="12" cy="12" r="10" /><path d="m16 16-4-4 4-4" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="font-medium">New assignment posted</p>
              <p className="text-xs text-gray-500">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="font-medium">Assignment returned</p>
              <p className="text-xs text-gray-500">Yesterday</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  ),
  quizzes: (
    <div className="p-6">
      <h2 className="text-xl font-medium mb-4">Quizzes</h2>
      <Card className="p-4">
        <h3 className="font-semibold mb-2">Create Quiz</h3>
        <p className="text-sm text-gray-500">Add multiple choice, true/false, and short answer questions.</p>
      </Card>
      <Card className="p-4">
        <h3 className="font-semibold mb-2">Take Quiz</h3>
        <p className="text-sm text-gray-500">Start quiz, track time limit, view results.</p>
      </Card>
    </div>
  ),
  grades: (
    <div className="p-6">
      <h2 className="text-xl font-medium mb-4">Grades</h2>
      <Card className="p-4">
        <h3 className="font-medium mb-2">Course Grades</h3>
        <p className="text-sm text-gray-500">View marks, feedback, and performance trends.</p>
      </Card>
      <Card className="p-4">
        <h3 className="font-medium mb-2">Assignment Marks</h3>
        <p className="text-sm text-gray-500">See detailed marks and feedback for each assignment.</p>
      </Card>
    </div>
  ),
  people: (
    <div className="p-6">
      <h2 className="text-xl font-medium mb-4">People</h2>
      <Card className="p-4">
        <h3 className="font-medium mb-2">Course Faculty</h3>
        <p className="text-sm text-gray-500">Prof. Johnson - Course Instructor</p>
      </Card>
      <Card className="p-4">
        <h3 className="font-medium mb-2">Enrolled Students</h3>
        <p className="text-sm text-gray-500">28 students enrolled</p>
      </Card>
    </div>
  ),
  announcements: (
    <div className="p-6">
      <h2 className="text-xl font-medium mb-4">Announcements</h2>
      <Card className="p-4">
        <h3 className="font-medium mb-2">Recent Announcements</h3>
        <p className="text-sm text-gray-500">No announcements yet.</p>
      </Card>
    </div>
  ),
  discussions: (
    <div className="p-6">
      <h2 className="text-xl font-medium mb-4">Discussions</h2>
      <Card className="p-4">
        <h3 className="font-medium mb-2">Course Discussions</h3>
        <p className="text-sm text-gray-500">Start or reply to discussions about the course material.</p>
      </Card>
    </div>
  ),
  files: (
    <div className="p-6">
      <h2 className="text-xl font-medium mb-4">Files</h2>
      <Card className="p-4">
        <h3 className="font-medium mb-2">Course Materials</h3>
        <p className="text-sm text-gray-500">Upload and organize files by unit.</p>
      </Card>
    </div>
  ),
  syllabus: (
    <div className="p-6">
      <h2 className="text-xl font-medium mb-4">Syllabus</h2>
      <Card className="p-4">
        <h3 className="font-medium mb-2">Course Objectives</h3>
        <p className="text-sm text-gray-500">Learn distributed systems fundamentals, algorithms, and implementations.</p>
      </Card>
      <Card className="p-4">
        <h3 className="font-medium mb-2">Unit-wise Content</h3>
        <p className="text-sm text-gray-500">Unit 1: Introduction, Unit 2: Algorithms, Unit 3: Implementations</p>
      </Card>
    </div>
  ),
  rubrics: (
    <div className="p-6">
      <h2 className="text-xl font-medium mb-4">Rubrics</h2>
      <Card className="p-4">
        <h3 className="font-medium mb-2">Grading Criteria</h3>
        <p className="text-sm text-gray-500">Introduction: 5 marks, Technical: 10 marks, Implementation: 10 marks</p>
      </Card>
    </div>
  ),
}

export const CourseWorkspace = () => {
  const [currentModule, setCurrentModule] = useState<CourseModule>('home')

  return (
    <div className="min-w-0">
      <nav aria-label="Course navigation" className="mb-6 border-b border-border">
        <div className="flex flex-wrap gap-2 p-3">
          {COURSE_NAVIGATION.map(({ key, label, icon: Icon }) => {
            const isActive = key === currentModule
            return (
              <button
                key={key}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setCurrentModule(key)}
                className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-secondary-text hover:bg-surface-hover hover:text-foreground'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
              </button>
            )
          })}
        </div>
      </nav>
      {COURSE_MODULES[currentModule]}
    </div>
  )
}