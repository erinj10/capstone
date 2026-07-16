import { motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import LoginForm from '../../components/auth/LoginForm'
import LoginIllustration from '../../components/auth/LoginIllustration'
import logo from '../../assets/logos/logo.png'

export default function Login() {
  const navigate = useNavigate()
  const [status, setStatus] = useState<'idle' | 'success'>('idle')

  const handleSuccess = () => {
    setStatus('success')
    window.setTimeout(() => navigate('/dashboard', { replace: true }), 800)
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(250,204,21,0.24),_transparent_30%),linear-gradient(135deg,_#ffffff_0%,_#fffef7_100%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col overflow-hidden rounded-[36px] border border-slate-200 bg-white/70 shadow-[0_30px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:flex-row">
        <motion.section initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55 }} className="relative flex flex-1 flex-col justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-6 py-10 text-white sm:px-8 lg:px-10 lg:py-12">
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="absolute -left-10 top-10 h-32 w-32 rounded-full bg-yellow-400/20 blur-3xl" />
          <div className="absolute bottom-12 right-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <img src={logo} alt="T.I.Pro-File logo" className="h-12 w-12 rounded-2xl object-contain bg-white/90 p-1" />
              <div>
                <p className="text-xl font-semibold">T.I.Pro-File</p>
                <p className="text-sm text-slate-300">Institutional document intelligence</p>
              </div>
            </div>

            <h2 className="mt-8 max-w-xl text-3xl font-semibold leading-tight sm:text-4xl">
              Securely manage institutional documents with OCR-powered processing and AI-assisted approvals.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Designed for TIP Quezon City, the platform streamlines document handling, approval routing, memorandum drafting, and audit-friendly records management.
            </p>

            <div className="mt-8">
              <LoginIllustration />
            </div>
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55 }} className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
          <div className="w-full max-w-[520px]">
            <LoginForm onSuccess={handleSuccess} />
            {status === 'success' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                Authentication successful. Preparing your workspace...
              </motion.div>
            )}
          </div>
        </motion.section>
      </div>
    </div>
  )
}
