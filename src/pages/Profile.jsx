import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useAuth } from '../context/AuthContext'
import { updateUser, getCourses } from '../services/api'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

const progressHistory = [
  { week: 'W1', progress: 10 }, { week: 'W2', progress: 25 }, { week: 'W3', progress: 38 },
  { week: 'W4', progress: 52 }, { week: 'W5', progress: 61 }, { week: 'W6', progress: 75 },
]

export default function Profile() {
  const { user, updateCurrentUser } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: '', bio: '' })
  const [saving, setSaving] = useState(false)
  const [enrolledCourses, setEnrolledCourses] = useState([])
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (user) {
      setForm({ name: user.name, bio: user.bio || '' })
      getCourses().then(res => {
        setEnrolledCourses(res.data.filter(c => user.enrolledCourses?.includes(c.id)))
      })
    }
  }, [user])

  const handleSave = async () => {
    setSaving(true)
    try {
      const updated = { ...user, name: form.name, bio: form.bio }
      await updateUser(user.id, updated)
      updateCurrentUser(updated)
      setEditing(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } finally { setSaving(false) }
  }

  const avgProgress = user?.progress
    ? Math.round(Object.values(user.progress).reduce((a, b) => a + b, 0) / (Object.keys(user.progress).length || 1))
    : 0

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-16">

      {/* Header Banner */}
      <div className="h-36 bg-gradient-to-r from-brand-600 to-brand-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Profile Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 -mt-12 mb-6 p-6 shadow-lg"
        >
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
            <div className="relative">
              <img src={user?.avatar} alt={user?.name}
                className="w-24 h-24 rounded-2xl object-cover border-4 border-white dark:border-gray-900 shadow-lg" />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-brand-500 rounded-full border-2 border-white dark:border-gray-900" />
            </div>

            <div className="flex-1">
              {editing ? (
                <div className="space-y-3">
                  <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-brand-500 font-display font-bold text-xl" />
                  <textarea rows={2} value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                    placeholder="Tell us about yourself..."
                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-brand-500 resize-none" />
                </div>
              ) : (
                <>
                  <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">{user?.name}</h1>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{user?.bio || 'No bio added yet.'}</p>
                  <p className="text-xs text-gray-400 mt-1 font-mono">{user?.email} · Joined {user?.joinDate}</p>
                </>
              )}
            </div>

            <div className="flex gap-2 flex-shrink-0">
              {editing ? (
                <>
                  <button onClick={() => setEditing(false)} className="px-4 py-2 text-sm rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800">
                    Cancel
                  </button>
                  <button onClick={handleSave} disabled={saving} className="btn-primary !py-2 flex items-center gap-1.5 disabled:opacity-60">
                    {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : null}
                    Save
                  </button>
                </>
              ) : (
                <button onClick={() => setEditing(true)} className="btn-outline !py-2 flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit Profile
                </button>
              )}
            </div>
          </div>

          {saved && (
            <div className="mt-4 flex items-center gap-2 text-brand-600 text-sm bg-brand-50 dark:bg-brand-950/30 px-4 py-2.5 rounded-xl">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Profile updated successfully!
            </div>
          )}
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Enrolled', value: enrolledCourses.length },
            { label: 'Avg Progress', value: `${avgProgress}%` },
            { label: 'Completed', value: Object.values(user?.progress || {}).filter(v => v >= 100).length },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-200 dark:border-gray-800 text-center">
              <div className="text-2xl font-display font-bold text-brand-500">{s.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Progress Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 mb-6">
          <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-5">Learning Progress Over Time</h3>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={progressHistory}>
              <defs>
                <linearGradient id="colorProg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16b065" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#16b065" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 12 }} labelStyle={{ color: '#f9fafb' }} formatter={(v) => [`${v}%`, 'Progress']} />
              <Area type="monotone" dataKey="progress" stroke="#16b065" strokeWidth={2} fill="url(#colorProg)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Enrolled courses */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 mb-8">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-semibold text-gray-900 dark:text-white">My Courses</h3>
            <Link to="/skills" className="text-sm text-brand-500 hover:underline">Browse more</Link>
          </div>

          {enrolledCourses.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 text-sm mb-3">No courses enrolled yet.</p>
              <Link to="/skills" className="btn-primary !py-2 !text-sm">Explore Courses</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {enrolledCourses.map(course => {
                const progress = user?.progress?.[course.id] || 0
                return (
                  <Link key={course.id} to={`/courses/${course.id}`}
                    className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all group">
                    <img src={course.image} alt={course.title} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-gray-900 dark:text-white truncate group-hover:text-brand-500 transition-colors">
                        {course.title}
                      </div>
                      <div className="flex items-center gap-2 mt-1.5">
                        <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full">
                          <div className="h-full bg-brand-500 rounded-full" style={{ width: `${progress}%` }} />
                        </div>
                        <span className="text-xs text-gray-400 font-mono">{progress}%</span>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${
                      course.level === 'FREE' ? 'bg-brand-50 text-brand-600 dark:bg-brand-950/30 dark:text-brand-400' : 'bg-yellow-50 text-yellow-700'
                    }`}>{course.level}</span>
                  </Link>
                )
              })}
            </div>
          )}
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
