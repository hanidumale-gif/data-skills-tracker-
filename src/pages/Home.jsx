import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { getCourses } from '../services/api'
import SkillCard from '../components/SkillCard'
import Footer from '../components/Footer'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay }
})

const stats = [
  { value: '15,000+', label: 'Active Learners' },
  { value: '50+', label: 'Expert Courses' },
  { value: '95%', label: 'Completion Rate' },
  { value: '4.8★', label: 'Average Rating' },
]

const tools = [
  { name: 'SPSS', icon: '📊', color: 'from-blue-500 to-blue-600', desc: 'Statistical analysis for research and academia' },
  { name: 'SQL', icon: '🗄️', color: 'from-brand-400 to-brand-600', desc: 'Query language for databases at any scale' },
  { name: 'Power BI', icon: '📈', color: 'from-yellow-400 to-orange-500', desc: 'Interactive business intelligence dashboards' },
  { name: 'Python', icon: '🐍', color: 'from-indigo-400 to-purple-500', desc: 'Data science, ML and automation' },
  { name: 'R', icon: '📉', color: 'from-teal-400 to-cyan-500', desc: 'Statistical computing and visualization' },
  { name: 'Tableau', icon: '🎨', color: 'from-orange-400 to-red-500', desc: 'Powerful drag-and-drop analytics' },
]

const features = [
  { icon: '🎯', title: 'Structured Learning Paths', desc: 'Curated tracks from beginner to expert with clear milestones and progress tracking.' },
  { icon: '🏆', title: 'Earn Certificates', desc: 'Get industry-recognized certificates that validate your data skills to employers.' },
  { icon: '⚡', title: 'Project-Based Learning', desc: 'Every course includes real-world projects using actual datasets from industry.' },
  { icon: '🔒', title: 'PRO & Free Tiers', desc: 'Start free with core courses or unlock premium content with a PRO membership.' },
  { icon: '📱', title: 'Learn Anywhere', desc: 'Fully responsive platform works on desktop, tablet, and mobile devices.' },
  { icon: '💬', title: 'Community Support', desc: 'Join a thriving community of data professionals. Ask questions, get answers.' },
]

const testimonials = [
  { name: 'Amara Diallo', role: 'Data Analyst @ Safaricom', avatar: 'https://randomuser.me/api/portraits/women/22.jpg', text: 'DataSkills transformed my career. The SQL and Power BI courses are the most practical I\'ve ever taken. Got promoted within 3 months!' },
  { name: 'Kevin Omondi', role: 'BI Developer @ Equity Bank', avatar: 'https://randomuser.me/api/portraits/men/36.jpg', text: 'The structured curriculum and real-world projects made all the difference. I landed my dream job after completing the Python bootcamp.' },
  { name: 'Zanele Mokoena', role: 'Research Analyst @ UCT', avatar: 'https://randomuser.me/api/portraits/women/54.jpg', text: 'SPSS course was exactly what I needed for my thesis. Prof Hassan explains complex concepts with remarkable clarity.' },
]

export default function Home() {
  const [featuredCourses, setFeaturedCourses] = useState([])

  useEffect(() => {
    getCourses().then(res => setFeaturedCourses(res.data.slice(0, 3))).catch(() => {})
  }, [])

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gray-950 pt-16">
        {/* Grid background */}
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100" />
        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/15 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/30 text-brand-400 text-sm font-medium px-4 py-2 rounded-full mb-6"
            >
              <span className="w-2 h-2 bg-brand-400 rounded-full animate-pulse" />
              #1 Data Skills Platform in Africa
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Master Data Skills{' '}
              <span className="text-gradient">That Get You Hired</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base md:text-lg lg:text-xl text-gray-400 mb-10 max-w-2xl"
            >
              Professional-grade courses in SQL, Python, Power BI, SPSS and more. Track your progress, earn certificates, and land your next data role.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/skills" className="btn-primary text-base">
                Explore Courses →
              </Link>
              <Link to="/signup" className="btn-outline !border-gray-600 !text-gray-300 hover:!border-brand-500 hover:!text-white hover:!bg-brand-500 text-base">
                Start for Free
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-4 mt-10"
            >
              <div className="flex -space-x-2">
                {['women/5','men/15','women/28','men/42','women/56'].map(s => (
                  <img key={s} src={`https://randomuser.me/api/portraits/${s}.jpg`} className="w-8 h-8 rounded-full border-2 border-gray-950 object-cover" alt="" />
                ))}
              </div>
              <p className="text-sm text-gray-400">
                <span className="text-white font-semibold">15,000+</span> learners already enrolled
              </p>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <section className="py-16 bg-brand-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div key={s.label} {...fadeUp(i * 0.1)} className="text-center">
                <div className="font-display text-4xl font-bold text-white mb-1">{s.value}</div>
                <div className="text-brand-100 text-sm">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TOOLS ── */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-16">
            <span className="text-brand-500 text-sm font-semibold tracking-widest uppercase">Tools We Teach</span>
            <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mt-3 mb-4">
              Industry-Standard Data Tools
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              We teach the exact tools data professionals use at top companies worldwide.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {tools.map((tool, i) => (
              <motion.div key={tool.name} {...fadeUp(i * 0.08)}
                className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 card-hover group"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${tool.color} rounded-xl flex items-center justify-center text-2xl mb-4 shadow-lg`}>
                  {tool.icon}
                </div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white text-lg mb-2">{tool.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{tool.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-16">
            <span className="text-brand-500 text-sm font-semibold tracking-widest uppercase">Why DataSkills</span>
            <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mt-3 mb-4">
              Everything You Need to Succeed
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div key={f.title} {...fadeUp(i * 0.08)}
                className="flex gap-4 p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700"
              >
                <div className="text-3xl flex-shrink-0">{f.icon}</div>
                <div>
                  <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED COURSES ── */}
      {featuredCourses.length > 0 && (
        <section className="py-24 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp()} className="flex items-end justify-between mb-12">
              <div>
                <span className="text-brand-500 text-sm font-semibold tracking-widest uppercase">Popular Courses</span>
                <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mt-3">
                  Start Learning Today
                </h2>
              </div>
              <Link to="/skills" className="text-brand-500 hover:text-brand-600 font-medium text-sm flex items-center gap-1">
                View all courses →
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredCourses.map((c, i) => <SkillCard key={c.id} course={c} index={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-16">
            <span className="text-brand-500 text-sm font-semibold tracking-widest uppercase">Testimonials</span>
            <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mt-3">
              Loved by Data Professionals
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} {...fadeUp(i * 0.1)}
                className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 card-hover"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DASHBOARD PREVIEW ── */}
      <section className="py-24 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeUp()}>
              <span className="text-brand-500 text-sm font-semibold tracking-widest uppercase">Dashboard</span>
              <h2 className="font-display text-4xl font-bold text-white mt-3 mb-6">
                Track Every Step of Your Progress
              </h2>
              <p className="text-gray-400 mb-8">
                Your personal learning dashboard shows real-time progress charts, enrolled courses, earned badges, and activity history — all in one clean view.
              </p>
              <ul className="space-y-3 mb-8">
                {['Visual progress charts with Recharts', 'Course completion tracking', 'Skill badges and achievements', 'Recent activity timeline'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-gray-300 text-sm">
                    <span className="w-5 h-5 rounded-full bg-brand-500/20 border border-brand-500/50 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/signup" className="btn-primary">
                Get Your Dashboard →
              </Link>
            </motion.div>

            <motion.div {...fadeUp(0.2)} className="relative">
              <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display font-semibold text-white">My Learning Progress</h3>
                  <span className="text-xs text-brand-400 bg-brand-500/10 px-3 py-1 rounded-full">This Month</span>
                </div>
                <div className="space-y-4">
                  {[
                    { label: 'SQL Fundamentals', pct: 75, color: 'bg-brand-500' },
                    { label: 'Power BI Dashboards', pct: 45, color: 'bg-accent-500' },
                    { label: 'SPSS Research', pct: 90, color: 'bg-yellow-400' },
                    { label: 'Python Bootcamp', pct: 30, color: 'bg-purple-500' },
                  ].map(item => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-gray-300">{item.label}</span>
                        <span className="text-gray-500 font-mono">{item.pct}%</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.3 }}
                          className={`h-full ${item.color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-gray-800 grid grid-cols-3 gap-4 text-center">
                  {[['4', 'Courses'], ['2', 'Badges'], ['60%', 'Avg Progress']].map(([v, l]) => (
                    <div key={l}>
                      <div className="font-display font-bold text-brand-400 text-xl">{v}</div>
                      <div className="text-xs text-gray-500">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-gradient-to-br from-brand-600 to-brand-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div {...fadeUp()}>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Build Your Data Career?
            </h2>
            <p className="text-brand-100 text-lg mb-10">
              Join 15,000+ professionals learning data skills on DataSkills. Start free today.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/signup" className="bg-white text-brand-600 hover:bg-gray-100 font-bold px-8 py-4 rounded-xl transition-all hover:shadow-xl text-base">
                Start Learning Free →
              </Link>
              <Link to="/skills" className="border-2 border-white/50 text-white hover:border-white font-semibold px-8 py-4 rounded-xl transition-all text-base">
                Browse Courses
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
