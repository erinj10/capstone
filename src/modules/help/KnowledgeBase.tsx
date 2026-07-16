import { useMemo, useState } from 'react'
import { Filter, Heart, History } from 'lucide-react'
import CategoryCard from '../../components/help/CategoryCard'
import ArticleCard from '../../components/help/ArticleCard'
import SearchBar from '../../components/help/SearchBar'
import { helpArticles, helpCategories } from './mockData'

export default function KnowledgeBase({ searchTerm, onSearch }: { searchTerm: string; onSearch: (value: string) => void }) {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredArticles = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    return helpArticles.filter((article) => {
      const matchesCategory = activeCategory === 'all' || article.category.toLowerCase() === helpCategories.find((category) => category.id === activeCategory)?.label.toLowerCase()
      const matchesQuery = !query || [article.title, article.summary, article.category].join(' ').toLowerCase().includes(query)
      return matchesCategory && matchesQuery
    })
  }, [activeCategory, searchTerm])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Knowledge Base</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Browse trusted documentation, find step-by-step guides, and save the most helpful resources.</p>
        </div>
        <SearchBar value={searchTerm} onChange={onSearch} placeholder="Search by topic, title, or keyword" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-950/70">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Categories</p>
            <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm text-slate-500 shadow-sm dark:bg-slate-900 dark:text-slate-300">
              <Filter className="h-4 w-4" />
              Filter
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <CategoryCard label="All Articles" count={helpArticles.length} icon="All" active={activeCategory === 'all'} onClick={() => setActiveCategory('all')} />
            {helpCategories.map((category) => (
              <CategoryCard key={category.id} label={category.label} count={category.count} icon={category.icon} active={activeCategory === category.id} onClick={() => setActiveCategory(category.id)} />
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-yellow-600">
            <Heart className="h-4 w-4" />
            Featured picks
          </div>
          <div className="mt-4 space-y-3">
            {helpArticles.filter((article) => article.favorite).slice(0, 3).map((article) => (
              <div key={article.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-950/70">
                <p className="text-sm font-semibold text-slate-800 dark:text-white">{article.title}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{article.summary}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm text-slate-100">
            <History className="h-4 w-4 text-yellow-400" />
            Recently viewed: Getting started, OCR queue overview
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredArticles.length > 0 ? filteredArticles.map((article) => <ArticleCard key={article.id} {...article} />) : <div className="md:col-span-2 xl:col-span-3"><div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50/70 p-8 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300">No articles matched your current filters. Try another keyword or category.</div></div>}
      </div>
    </div>
  )
}
