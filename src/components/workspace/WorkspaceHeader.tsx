import { motion } from 'framer-motion'

interface WorkspaceHeaderProps {
  isLoading?: boolean
}

export default function WorkspaceHeader({ isLoading: _isLoading = false }: WorkspaceHeaderProps) {
  return (
    <motion.section
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      className="rounded-[28px] border border-slate-200/80 bg-white/80 p-5 shadow-[0_20px_80px_-30px_rgba(15,23,42,0.36)]"
    />
  )
}
