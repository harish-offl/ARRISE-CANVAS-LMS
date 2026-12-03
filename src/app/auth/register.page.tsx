// @ts-ignore
import { useState } from 'react'
// @ts-ignore
import { supabase } from '@/lib/supabase/client'
// @ts-ignore
import { Input } from '@/components/ui/input'
// @ts-ignore
import { Button } from '@/components/ui/button'
// @ts-ignore
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [role, setRole] = useState<'faculty' | 'student'>('student')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { error, user } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role,
        },
      },
    })

    if (error) {
      // Show error to user
      alert(error.message)
      setLoading(false)
    } else {
      // Sign in the user automatically after sign up
      await supabase.auth.signInWithPassword({
        email,
        password,
      })
      router.replace('/')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-8">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg w-full max-w-md p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center">
          Create account
        </h2>

        <form onSubmit={handleRegister} className="space-y-4">
          <Input
            placeholder="Full name"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            required
          />

          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <Input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <select
            value={role}
            onChange={e => setRole(e.target.value as 'faculty' | 'student')}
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