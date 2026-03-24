import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getCourses } from '../services/api'
import SkillCard from '../components/SkillCard'
import Footer from '../components/Footer'

const categories = ['All', 'SQL', 'Python', 'Power BI', 'SPSS', 'R', 'Visualization', 'Machine Learning', 'Big Data', 'Excel', 'Governance', 'Looker', 'Statistics']

export default function Skills() {
  const [courses, setCourses] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [level, setLevel] = useState('All')
  const [category, setCategory] = useState('All')

  useEffect(() => {
    getCourses()
      .then(res => { setCourses(res.data); setFiltered(res.data) })
      .catch(() => setError('Failed to load courses. Make sure JSON Server is running on port 3001.'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let result = courses
    if (search) result = result.filter(c =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()) ||
      c.tags?.some(t => t.toLowerCase().includes(search.toLowerCase()))
    )
    if (level !== 'All') result = result.filter(c => c.level === level)
    if (category !== 'All') result = result.filter(c => c.category === category)
    setFiltered(result)
  }, [search, level, category, courses])

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 pt-16">

      {/* Hero */}
      <section className="bg-gray-950 py-20">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-brand-500 text-sm font-semibold tracking-widest uppercase">Course Library</span>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
              All Courses
            </h1>
            <p className="text-gray-400 max-w-xl mx-auto">
              {courses.length} professional data courses. Free and PRO options available.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 z-40 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search courses..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-gray-800 border border-transparent focus:border-brand-500 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all dark:text-white"
              />
            </div>

            {/* Level filter */}
            <div className="flex gap-2">
              {['All', 'FREE', 'PRO'].map(l => (
                <button
                  key={l}
                  onClick={() => setLevel(l)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    level === l
                      ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Results count */}
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <span className="font-semibold text-gray-900 dark:text-white">{filtered.length}</span>&nbsp;courses found
            </div>
          </div>

          {/* Category chips */}
          <div className="flex gap-2 mt-3 overflow-x-auto scrollbar-hide pb-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  category === cat
                    ? 'bg-brand-500/15 text-brand-600 dark:text-brand-400 border border-brand-500/40'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && (
            <div className="flex items-center justify-center py-24">
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-gray-500">Loading courses...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 p-6 rounded-2xl text-center">
              <p className="font-semibold mb-1">Connection Error</p>
              <p className="text-sm">{error}</p>
              <code className="text-xs mt-2 block">Run: json-server --watch db.json --port 3001</code>
            </div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="text-center py-24">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-display text-xl font-semibold text-gray-900 dark:text-white mb-2">No courses found</h3>
              <p className="text-gray-500">Try adjusting your search or filters.</p>
              <button onClick={() => { setSearch(''); setLevel('All'); setCategory('All') }} className="btn-primary mt-4">
                Clear Filters
              </button>
            </div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((course, i) => (
                <SkillCard key={course.id} course={course} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
