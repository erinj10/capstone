import FAQAccordion from '../../components/help/FAQAccordion'
import { helpFaqs } from './mockData'

export default function FAQ() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Frequently asked questions</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Get fast answers for common admin and department support scenarios.</p>
      </div>
      <FAQAccordion items={helpFaqs.map((item) => ({ question: item.question, answer: item.answer, topic: item.topic }))} />
    </div>
  )
}
