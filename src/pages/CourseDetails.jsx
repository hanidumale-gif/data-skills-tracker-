import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getCourse, getCourses, updateUser } from '../services/api'
import { useAuth } from '../context/AuthContext'
import SkillCard from '../components/SkillCard'
import Footer from '../components/Footer'

const reviews = [
  { name: 'Fatima A.', avatar: 'https://randomuser.me/api/portraits/women/33.jpg', rating: 5, text: 'Absolutely incredible course. Clear explanations, great projects.', date: '2 weeks ago' },
  { name: 'Kwame O.', avatar: 'https://randomuser.me/api/portraits/men/47.jpg', rating: 5, text: 'Best investment I made for my career. Highly recommend!', date: '1 month ago' },
  { name: 'Sara M.', avatar: 'https://randomuser.me/api/portraits/women/61.jpg', rating: 4, text: 'Very well structured. Some sections could be more detailed but overall excellent.', date: '1 month ago' },
]

export default function CourseDetails() {
  const { id } = useParams()
  const { user, updateCurrentUser } = useAuth()
  const navigate = useNavigate()
  const [course, setCourse] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [enrolled, setEnrolled] = useState(false)
  const [enrolling, setEnrolling] = useState(false)

  useEffect(() => {
    setLoading(true)
    getCourse(id)
      .then(async res => {
        setCourse(res.data)
        if (res.data.relatedIds?.length) {
          const all = await getCourses()
          setRelated(all.data.filter(c => res.data.relatedIds.includes(c.id)).slice(0, 3))
        }
        if (user) setEnrolled(user.enrolledCourses?.includes(res.data.id))
      })
      .catch(() => navigate('/skills'))
      .finally(() => setLoading(false))
  }, [id])

  const handleEnroll = async () => {
    if (!user) { navigate('/login'); return }
    setEnrolling(true)
    const updatedCourses = [...(user.enrolledCourses || []), course.id]
    const updatedProgress = { ...(user.progress || {}), [course.id]: 0 }
    const updatedUser = { ...user, enrolledCourses: updatedCourses, progress: updatedProgress }
    try {
      await updateUser(user.id, updatedUser)
      updateCurrentUser(updatedUser)
      setEnrolled(true)
    } finally {
      setEnrolling(false)
    }
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950 pt-16">
      <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!course) return null

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 pt-16">

      {/* Image Hero */}
      <section className="relative h-80 md:h-96 overflow-hidden">
        <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-3">
              <span className={`text-xs font-bold px-3 py-1.5 rounded-full font-mono ${
                course.level === 'FREE' ? 'bg-brand-500 text-white' : 'bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900'
              }`}>{course.level}</span>
              <span className="text-xs bg-white/10 text-white px-3 py-1.5 rounded-full backdrop-blur-sm">{course.category}</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white max-w-3xl">{course.title}</h1>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-10">

          {/* Main content */}
          <div className="lg:col-span-2 space-y-10">

            {/* Stats row */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="flex flex-wrap gap-6 py-4 border-b border-gray-200 dark:border-gray-800">
              {[
                { label: 'Rating', value: `${course.rating} ★` },
                { label: 'Reviews', value: course.reviews },
                { label: 'Students', value: course.students?.toLocaleString() },
                { label: 'Duration', value: course.duration },
              ].map(s => (
                <div key={s.label}>
                  <div className="text-xl font-display font-bold text-brand-500">{s.value}</div>
                  <div className="text-xs text-gray-500">{s.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Description */}
            <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
              <h2 className="font-display text-xl font-semibold text-gray-900 dark:text-white mb-3">About This Course</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{course.description}</p>
            </motion.section>

            {/* Modules */}
            <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <h2 className="font-display text-xl font-semibold text-gray-900 dark:text-white mb-4">Course Modules</h2>
              <div className="space-y-2">
                {course.modules?.map((mod, i) => (
                  <div key={mod} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
                    <div className="w-8 h-8 rounded-lg bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-500 font-mono text-sm font-bold flex-shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <span className="text-gray-800 dark:text-gray-200 text-sm font-medium">{mod}</span>
                    <svg className="w-4 h-4 text-gray-400 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Instructor */}
            <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
              <h2 className="font-display text-xl font-semibold text-gray-900 dark:text-white mb-4">Your Instructor</h2>
              <div className="flex items-center gap-4 p-5 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
                <img src={course.instructorAvatar} alt={course.instructor} className="w-16 h-16 rounded-2xl object-cover" />
                <div>
                  <h3 className="font-display font-semibold text-gray-900 dark:text-white text-lg">{course.instructor}</h3>
                  <p className="text-sm text-gray-500">Senior Data Science Educator</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    <span>⭐ 4.9 rating</span>
                    <span>👥 12,000+ students</span>
                    <span>📚 8 courses</span>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Reviews */}
            <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <h2 className="font-display text-xl font-semibold text-gray-900 dark:text-white mb-4">Student Reviews</h2>
              <div className="space-y-4">
                {reviews.map((r, i) => (
                  <div key={i} className="p-5 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
                    <div className="flex items-start gap-3">
                      <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-gray-900 dark:text-white text-sm">{r.name}</span>
                          <span className="text-xs text-gray-400">{r.date}</span>
                        </div>
                        <div className="flex my-1">
                          {[...Array(r.rating)].map((_, j) => (
                            <svg key={j} className="w-3.5 h-3.5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{r.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-xl"
              >
                <div className="text-center mb-5">
                  <div className="text-3xl font-display font-bold text-gray-900 dark:text-white">
                    {course.level === 'FREE' ? <span className="text-brand-500">FREE</span> : <span>PRO</span>}
                  </div>
                  {course.level === 'PRO' && <p className="text-xs text-gray-400 mt-1">Included in PRO membership</p>}
                </div>

                {enrolled ? (
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 text-brand-500 font-semibold mb-3">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Enrolled!
                    </div>
                    <Link to="/dashboard" className="btn-primary w-full text-center block">
                      Go to Dashboard →
                    </Link>
                  </div>
                ) : (
                  <button onClick={handleEnroll} disabled={enrolling}
                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
                    {enrolling ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Enrolling...</> : 'Enroll Now →'}
                  </button>
                )}

                <ul className="mt-5 space-y-2.5 text-sm text-gray-600 dark:text-gray-400">
                  {[
                    `⏱ ${course.duration} of content`,
                    `📱 Mobile & desktop access`,
                    `🎓 Certificate of completion`,
                    `♾️ Lifetime access`,
                    `💬 Community support`,
                  ].map(item => (
                    <li key={item} className="flex items-center gap-2">{item}</li>
                  ))}
                </ul>

                <div className="mt-5 pt-5 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {course.tags?.map(tag => (
                      <span key={tag} className="text-xs bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Related courses */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">Related Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((c, i) => <SkillCard key={c.id} course={c} index={i} />)}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </div>
  )
}