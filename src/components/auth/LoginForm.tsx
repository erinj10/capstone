import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Loader2, Mail } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import AuthFooter from './AuthFooter'
import AuthHeader from './AuthHeader'
import PasswordField from './PasswordField'
import RememberMe from './RememberMe'
import SecurityBadge from './SecurityBadge'

interface LoginFormValues {
  email: string
  password: string
  rememberMe: boolean
}

interface LoginFormProps {
  onSuccess?: (role: string) => void
}

const mockUsers: Array<{ email: string; password: string; role: string; name: string }> = [
  { email: 'superadmin@tip.edu.ph', password: 'admin123', role: 'Super Admin', name: 'Super Admin' },
  { email: 'admin@tip.edu.ph', password: 'admin123', role: 'Admin', name: 'Admin' },
  { email: 'staff@tip.edu.ph', password: 'staff123', role: 'Staff', name: 'Staff' },
]

export default function LoginForm({ onSuccess }: LoginFormProps) {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    clearErrors,
    watch,
    setValue,
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  })

  const rememberMe = watch('rememberMe')

  const onSubmit = async (data: LoginFormValues) => {
    clearErrors()

    const matchedUser = mockUsers.find(
      (user) => user.email.toLowerCase() === data.email.toLowerCase() && user.password === data.password,
    )

    if (!matchedUser) {
      setError('root', { type: 'manual', message: 'The email or password you entered is incorrect.' })
      return
    }

    await new Promise((resolve) => window.setTimeout(resolve, 1200))

    if (onSuccess) {
      onSuccess(matchedUser.role)
    }

    navigate('/dashboard', { replace: true })
  }

  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-[480px] rounded-[32px] border border-slate-200 bg-white/90 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-8">
      <AuthHeader title="Welcome back" subtitle="Sign in to continue to T.I.Pro-File" />

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
            Email address
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
              <Mail className="h-5 w-5" />
            </div>
            <input
              id="email"
              type="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address',
                },
              })}
              className={`w-full rounded-2xl border bg-white px-10 py-3 text-sm text-slate-800 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100 ${errors.email ? 'border-red-400' : 'border-slate-200'}`}
              placeholder="name@tip.edu.ph"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
          </div>
          {errors.email && (
            <p id="email-error" className="mt-2 flex items-center gap-2 text-sm text-red-500">
              <AlertCircle className="h-4 w-4" />
              {errors.email.message}
            </p>
          )}
        </div>

        <PasswordField
          id="password"
          label="Password"
          value={watch('password')}
          onChange={(value) => setValue('password', value, { shouldValidate: true })}
          error={errors.password?.message}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <RememberMe checked={rememberMe} onChange={(value) => setValue('rememberMe', value)} />
          <a href="#" className="text-sm font-medium text-slate-700 transition hover:text-slate-950">
            Forgot password?
          </a>
        </div>

        {errors.root && (
          <div className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-3 py-3 text-sm text-red-600">
            <AlertCircle className="h-4 w-4" />
            {errors.root.message}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-yellow-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing you in...
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Sign in
            </>
          )}
        </button>

        <SecurityBadge />
      </form>

      <AuthFooter />
    </motion.div>
  )
}
