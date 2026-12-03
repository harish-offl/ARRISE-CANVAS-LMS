'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import { supabase } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [role, setRole] = useState<'faculty' | 'student'>('student')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleRegister = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setMessage(null)
    setError(null)

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            role,
          },
        },
      })

      if (signUpError) {
        setError(signUpError.message)
      } else if (data.session) {
        router.replace('/')
      } else {
        setMessage('Account created. Check your email to confirm your address before signing in.')
      }
    } catch (registrationError) {
      setError(
        registrationError instanceof Error
          ? registrationError.message
          : 'Unable to create your account.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-8">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg w-full max-w-md p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center">
          Create account
        </h2>

        {error && <p role="alert" className="mb-4 text-sm text-danger">{error}</p>}
        {message && <p role="status" className="mb-4 text-sm text-success">{message}</p>}

        <form onSubmit={handleRegister} className="space-y-4">
          <Input
            placeholder="Full name"
            value={fullName}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setFullName(event.target.value)}
            required
          />

          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)}
            required
          />

          <Input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setPassword(event.target.value)}
            required
          />

          <select
            value={role}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => {
              const nextRole = event.target.value
              if (nextRole === 'faculty' || nextRole === 'student') {
                setRole(nextRole)
              }
            }}
            className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 appearance-none focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
          </select>

          <Button type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </Button>
        </form>

        <div className="text-center mt-6 text-sm">
          <a href="/login" className="text-blue-600 dark:text-blue-400">
            Already have an account? Sign in
          </a>
        </div>
      </div>
    </div>
  )
}