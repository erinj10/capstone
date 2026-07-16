import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

interface FaqItem {
  question: string
  answer: string
  topic: string
}

interface FAQAccordionProps {
  items: FaqItem[]
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.question ?? null)

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const open = openId === item.question
        return (
          <div key={item.question} className="rounded-3xl border border-slate-200 bg-white/90 shadow-sm dark:border-slate-700 dark:bg-slate-950/80">
            <button type="button" onClick={() => setOpenId(open ? null : item.question)} className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left">
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-white">{item.question}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{item.topic}</p>
              </div>
              <ChevronDown className={`h-4 w-4 text-slate-500 dark:text-slate-400 transition ${open ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <p className="px-4 pb-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
