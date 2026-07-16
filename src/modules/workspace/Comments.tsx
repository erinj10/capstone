import { motion } from 'framer-motion'
import { Heart, MessageCircleMore, Paperclip } from 'lucide-react'

const comments = [
  {
    author: 'Alicia Dela Cruz',
    text: 'Please review the updated approval memo before circulation.',
    time: '10:12',
    mentions: '@Miguel @Rhea',
    reactions: '3 reactions',
  },
  {
    author: 'Miguel Santos',
    text: 'The attachment looks good. I added a note for the final sign-off.',
    time: '09:41',
    mentions: '@Jayson',
    reactions: '2 reactions',
  },
]

interface CommentsProps {
  isLoading?: boolean
}

export default function Comments({ isLoading = false }: CommentsProps) {
  return (
    <section className="rounded-[28px] border border-slate-200/80 bg-white/80 p-4 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Document collaboration</h3>
        <p className="text-sm text-slate-600">Comments, mentions, and review notes for active documents.</p>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          <div className="rounded-[20px] border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-500">
            Loading collaboration thread…
          </div>
        ) : (
          comments.map((comment, index) => (
          <motion.article
            key={comment.author}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">{comment.author}</p>
                <p className="mt-1 text-sm text-slate-600">{comment.text}</p>
              </div>
              <span className="text-sm text-slate-500">{comment.time}</span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <span className="rounded-full bg-white px-2.5 py-1">{comment.mentions}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1">
                <Paperclip className="h-4 w-4" />
                1 attachment
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1">
                <Heart className="h-4 w-4" />
                {comment.reactions}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm font-medium text-slate-700">
              <MessageCircleMore className="h-4 w-4 text-yellow-500" />
              Reply · Add reaction · Mention user
            </div>
          </motion.article>
          ))
        )}
      </div>

    </section>
  )
}
