import TutorialCard from '../../components/help/TutorialCard'
import { tutorials } from './mockData'

export default function Tutorials() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Tutorials</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Short walkthroughs for onboarding, OCR tasks, and advanced search strategies.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {tutorials.map((tutorial) => <TutorialCard key={tutorial.id} {...tutorial} />)}
      </div>
    </div>
  )
}
