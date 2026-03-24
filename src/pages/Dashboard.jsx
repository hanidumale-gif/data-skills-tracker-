import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RadialBarChart, RadialBar, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from 'recharts'
import { useAuth } from '../context/AuthContext'
import { getCourses } from '../services/api'
import Footer from '../components/Footer'

const progressData = [
  { month: 'Oct', hours: 4 }, { month: 'Nov', hours: 8 }, { month: 'Dec', hours: 5 },
  { month: 'Jan', hours: 12 }, { month: 'Feb', hours: 9 }, { month: 'Mar', hours: 15 },
]

const activityData = [
  { day: 'Mon', lessons: 3 }, { day: 'Tue', lessons: 5 }, { day: 'Wed', lessons: 2 },
  { day: 'Thu', lessons: 7 }, { day: 'Fri', lessons: 4 }, { day: 'Sat', lessons: 6 }, { day: 'Sun', lessons: 1 },
]

export default function Dashboard() {
  const { user } = useAuth()
  const [courses, setCourses] = useState([])
  const [enrolledCourses, setEnrolledCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getCourses().then(res => {
      const all = res.data
      setCourses(all)
      if (user?.enrolledCourses?.length) {
        setEnrolledCourses(all.filter(c => user.enrolledCourses.includes(c.id)))
      }
    }).finally(() => setLoading(false))
  }, [user])

  const avgProgress = user?.progress
    ? Math.round(Object.values(user.progress).reduce((a, b) => a + b, 0) / (Object.keys(user.progress).length || 1))
    : 0

  const stats = [
    { label: 'Enrolled Courses', value: user?.enrolledCourses?.length || 0, icon: '📚', color: 'text-brand-500', bg: 'bg-brand-50 dark:bg-brand-950/30' },
    { label: 'Avg. Progress', value: `${avgProgress}%`, icon: '📊', color: 'text-accent-500', bg: 'bg-sky-50 dark:bg-sky-950/30' },
    { label: 'Completed', value: Object.values(user?.progress || {}).filter(v => v >= 100).length, icon: '🏆', color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-950/30' },
    { label: 'Learning Streak', value: '7 days', icon: '🔥', color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-950/30' },
  ]

  const recentActivity = [
    { action: `Completed Module 3 in ${enrolledCourses[0]?.title || 'SQL Fundamentals'}`, time: '2 hours ago', icon: '✅' },
    { action: 'Earned "Quick Learner" badge', time: '1 day ago', icon: '🏅' },
    { action: `Started ${enrolledCourses[1]?.title || 'a new course'}`, time: '2 days ago', icon: '🚀' },
    { action: 'Completed weekly learning goal', time: '3 days ago', icon: '🎯' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-16">

      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4">
            <img src={user?.avatar} alt={user?.name} className="w-14 h-14 rounded-2xl object-cover border-2 border-brand-500/30" />
            <div>
              <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
                Welcome back, {user?.name?.split(' ')[0]} 👋
              </h1>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Here's your learning overview for today.</p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-200 dark:border-gray-800"
            >
              <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center text-xl mb-3`}>{s.icon}</div>
              <div className={`text-2xl font-display font-bold ${s.color}`}>{s.value}</div>
              <div className="text-xs text-gray-500 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">

          {/* Area Chart - Learning Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800"
          >
            <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">Learning Hours</h3>
            <p className="text-xs text-gray-500 mb-5">Monthly study hours over the last 6 months</p>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={progressData}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16b065" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#16b065" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 12 }} labelStyle={{ color: '#f9fafb' }} />
                <Area type="monotone" dataKey="hours" stroke="#16b065" strokeWidth={2} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Weekly activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800"
          >
            <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">This Week</h3>
            <p className="text-xs text-gray-500 mb-5">Lessons completed per day</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={activityData} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 12 }} labelStyle={{ color: '#f9fafb' }} />
                <Bar dataKey="lessons" fill="#16b065" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* Enrolled courses */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display font-semibold text-gray-900 dark:text-white">My Courses</h3>
              <Link to="/skills" className="text-sm text-brand-500 hover:text-brand-600">+ Add more</Link>
            </div>

            {enrolledCourses.length === 0 ? (
              <div className="text-center py-10">
                <div className="text-4xl mb-3">📚</div>
                <p className="text-gray-500 text-sm mb-3">You haven't enrolled in any courses yet.</p>
                <Link to="/skills" className="btn-primary !py-2 !text-sm">Browse Courses</Link>
              </div>
            ) : (
              <div className="space-y-4">
                {enrolledCourses.map(course => {
                  const progress = user?.progress?.[course.id] || 0
                  return (
                    <Link key={course.id} to={`/courses/${course.id}`}
                      className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all group">
                      <img src={course.image} alt={course.title} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 dark:text-white text-sm truncate group-hover:text-brand-500 transition-colors">
                          {course.title}
                        </div>
                        <div className="text-xs text-gray-500 mb-2">{course.instructor}</div>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                            <div className="h-full bg-brand-500 rounded-full" style={{ width: `${progress}%` }} />
                          </div>
                          <span className="text-xs text-gray-500 font-mono w-8 flex-shrink-0">{progress}%</span>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800"
          >
            <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-5">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center text-sm flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{item.action}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Profile card */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <img src={user?.avatar} alt={user?.name} className="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white text-sm">{user?.name}</div>
                  <div className="text-xs text-gray-500">{user?.email}</div>
                </div>
              </div>
              <Link to="/profile" className="block w-full text-center py-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                Edit Profile
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
