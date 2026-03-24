import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts'
import {
  getCourses, createCourse, updateCourse, deleteCourse,
  getUsers, deleteUser, getContacts, deleteContact
} from '../services/api'
import Modal from '../components/Modal'

const COLORS = ['#16b065', '#0ea5e9', '#f59e0b', '#8b5cf6', '#ef4444']

const defaultCourse = {
  title: '', image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80',
  level: 'FREE', category: 'SQL', description: '', instructor: '',
  instructorAvatar: 'https://randomuser.me/api/portraits/men/1.jpg',
  duration: '8 hours', students: 0, rating: 4.5, reviews: 0, tags: [], modules: [], relatedIds: []
}

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview')
  const [courses, setCourses] = useState([])
  const [users, setUsers] = useState([])
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)

  // Course modal
  const [courseModal, setCourseModal] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)
  const [courseForm, setCourseForm] = useState(defaultCourse)
  const [saving, setSaving] = useState(false)

  // Delete modal
  const [deleteModal, setDeleteModal] = useState({ open: false, type: '', id: null, name: '' })

  // Message modal
  const [messageModal, setMessageModal] = useState(false)
  const [selectedMessage, setSelectedMessage] = useState(null)

  // Search
  const [searchCourse, setSearchCourse] = useState('')
  const [searchUser, setSearchUser] = useState('')
  const [searchMessage, setSearchMessage] = useState('')

  // ── Fetch all data ───────────────────────────────────────────
  const loadAll = async () => {
    try {
      const [c, u] = await Promise.all([getCourses(), getUsers()])
      setCourses(c.data)
      setUsers(u.data)
      try {
        const m = await getContacts()
        setMessages(m.data)
      } catch {
        setMessages([])
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadAll() }, [])

  // ── Course CRUD ──────────────────────────────────────────────
  const openAddCourse = () => { setEditingCourse(null); setCourseForm(defaultCourse); setCourseModal(true) }
  const openEditCourse = (c) => { setEditingCourse(c); setCourseForm({ ...c }); setCourseModal(true) }
  const handleSaveCourse = async () => {
    setSaving(true)
    try {
      if (editingCourse) await updateCourse(editingCourse.id, courseForm)
      else await createCourse({ ...courseForm, id: Date.now() })
      await loadAll()
      setCourseModal(false)
    } finally { setSaving(false) }
  }

  // ── Delete ───────────────────────────────────────────────────
  const handleDeleteConfirm = async () => {
    try {
      if (deleteModal.type === 'course') await deleteCourse(deleteModal.id)
      else if (deleteModal.type === 'message') await deleteContact(deleteModal.id)
      else await deleteUser(deleteModal.id)
      await loadAll()
    } finally {
      setDeleteModal({ open: false, type: '', id: null, name: '' })
    }
  }

  // ── Open message detail ──────────────────────────────────────
  const openMessage = (msg) => {
    setSelectedMessage(msg)
    setMessageModal(true)
  }

  // ── Derived ──────────────────────────────────────────────────
  const categoryData = courses.reduce((acc, c) => {
    const ex = acc.find(a => a.name === c.category)
    if (ex) ex.value++
    else acc.push({ name: c.category, value: 1 })
    return acc
  }, []).sort((a, b) => b.value - a.value).slice(0, 5)

  const levelData = [
    { name: 'FREE', value: courses.filter(c => c.level === 'FREE').length },
    { name: 'PRO',  value: courses.filter(c => c.level === 'PRO').length },
  ]

  const filteredCourses  = courses.filter(c =>
    c.title.toLowerCase().includes(searchCourse.toLowerCase()) ||
    c.category.toLowerCase().includes(searchCourse.toLowerCase())
  )
  const filteredUsers    = users.filter(u =>
    u.name.toLowerCase().includes(searchUser.toLowerCase()) ||
    u.email.toLowerCase().includes(searchUser.toLowerCase())
  )
  const filteredMessages = messages.filter(m =>
    (m.name    || '').toLowerCase().includes(searchMessage.toLowerCase()) ||
    (m.email   || '').toLowerCase().includes(searchMessage.toLowerCase()) ||
    (m.subject || '').toLowerCase().includes(searchMessage.toLowerCase())
  )

  const stats = [
    { label: 'Total Courses', value: courses.length,  icon: '📚', color: 'text-brand-500',  bg: 'bg-brand-50 dark:bg-brand-950/30',   tabKey: 'courses' },
    { label: 'Total Users',   value: users.length,    icon: '👥', color: 'text-accent-500', bg: 'bg-sky-50 dark:bg-sky-950/30',        tabKey: 'users' },
    { label: 'FREE Courses',  value: courses.filter(c => c.level === 'FREE').length, icon: '🆓', color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-950/30', tabKey: 'courses' },
    { label: 'Messages',      value: messages.length, icon: '✉️', color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-950/30', tabKey: 'messages' },
  ]

  const tabList = [
    { key: 'overview',  label: 'Overview' },
    { key: 'courses',   label: `Courses (${courses.length})` },
    { key: 'users',     label: `Users (${users.length})` },
    { key: 'messages',  label: `Messages (${messages.length})` },
  ]

  // ── Render ───────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-16">

      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
              <p className="text-sm text-gray-500">Manage your platform content and users.</p>
            </div>
            <div className="flex items-center gap-2 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 text-yellow-700 dark:text-yellow-400 text-xs px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 bg-yellow-400 rounded-full" />
              Admin Access
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-0 overflow-x-auto scrollbar-hide">
            {tabList.map(t => (
              <button key={t.key} onClick={() => setTab(t.key)}
                className={`px-6 py-3 text-sm font-medium whitespace-nowrap transition-all border-b-2 ${
                  tab === t.key
                    ? 'border-brand-500 text-brand-500'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* ══ OVERVIEW ══ */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <motion.button
                  key={s.label}
                  onClick={() => setTab(s.tabKey)}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-200 dark:border-gray-800 text-left hover:shadow-lg hover:border-brand-300 dark:hover:border-brand-700 transition-all cursor-pointer group w-full">
                  <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center text-xl mb-3`}>{s.icon}</div>
                  <div className={`text-2xl font-display font-bold ${s.color}`}>{s.value}</div>
                  <div className="text-xs text-gray-500 mt-1 flex items-center justify-between">
                    <span>{s.label}</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-500">→</span>
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-5">Courses by Category</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={categoryData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#374151" opacity={0.3} />
                    <XAxis type="number" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={80} />
                    <Tooltip contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 12 }} />
                    <Bar dataKey="value" fill="#16b065" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-5">Course Level Distribution</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={levelData} cx="50%" cy="50%" innerRadius={60} outerRadius={90}
                      paddingAngle={4} dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      labelLine={false}>
                      {levelData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                    </Pie>
                    <Legend iconType="circle" />
                    <Tooltip contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold text-gray-900 dark:text-white">Recent Courses</h3>
                  <button onClick={() => setTab('courses')} className="text-xs text-brand-500 hover:underline">View all</button>
                </div>
                <div className="space-y-3">
                  {courses.slice(-4).reverse().map(c => (
                    <div key={c.id} className="flex items-center gap-3">
                      <img src={c.image} alt={c.title} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">{c.title}</div>
                        <div className="text-xs text-gray-400">{c.category} · {c.level}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold text-gray-900 dark:text-white">Latest Messages</h3>
                  <button onClick={() => setTab('messages')} className="text-xs text-brand-500 hover:underline">View all</button>
                </div>
                {messages.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-6">No messages yet</p>
                ) : (
                  <div className="space-y-3">
                    {messages.slice(-4).reverse().map(m => (
                      <div key={m.id}
                        onClick={() => openMessage(m)}
                        className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 p-2 rounded-xl transition-all">
                        <div className="w-9 h-9 rounded-full bg-purple-100 dark:bg-purple-950/30 flex items-center justify-center text-purple-600 font-bold text-sm flex-shrink-0">
                          {(m.name || '?').charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-800 dark:text-gray-200">{m.name}</div>
                          <div className="text-xs text-gray-400 truncate">{m.subject || 'General Inquiry'}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ══ COURSES ══ */}
        {tab === 'courses' && (
          <div>
            <div className="flex flex-col sm:flex-row gap-4 mb-6 items-start sm:items-center justify-between">
              <div className="relative w-full sm:max-w-xs">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input type="text" placeholder="Search courses..." value={searchCourse}
                  onChange={e => setSearchCourse(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:border-brand-500 dark:text-white" />
              </div>
              <button onClick={openAddCourse} className="btn-primary flex items-center gap-2 !py-2.5 whitespace-nowrap">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Course
              </button>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                      {['Course','Category','Level','Students','Rating','Actions'].map(h => (
                        <th key={h} className={`px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider ${h==='Actions'?'text-right':'text-left'}`}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredCourses.map(course => (
                      <motion.tr key={course.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <img src={course.image} alt={course.title} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white text-sm max-w-xs truncate">{course.title}</div>
                              <div className="text-xs text-gray-400">{course.instructor}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-400">{course.category}</td>
                        <td className="px-5 py-4">
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${course.level==='FREE'?'bg-brand-50 text-brand-600 dark:bg-brand-950/30 dark:text-brand-400':'bg-yellow-50 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400'}`}>
                            {course.level}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-400">{course.students?.toLocaleString()}</td>
                        <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-400">⭐ {course.rating}</td>
                        <td className="px-5 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button onClick={() => openEditCourse(course)}
                              className="p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-950/30 rounded-lg transition-all">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button onClick={() => setDeleteModal({ open:true, type:'course', id:course.id, name:course.title })}
                              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredCourses.length === 0 && (
                <div className="text-center py-12 text-gray-500">No courses match your search.</div>
              )}
            </div>
          </div>
        )}

        {/* ══ USERS ══ */}
        {tab === 'users' && (
          <div>
            <div className="flex flex-col sm:flex-row gap-4 mb-6 items-start sm:items-center justify-between">
              <div className="relative w-full sm:max-w-xs">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input type="text" placeholder="Search users..." value={searchUser}
                  onChange={e => setSearchUser(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:border-brand-500 dark:text-white" />
              </div>
              <div className="text-sm text-gray-500">{filteredUsers.length} users total</div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                      {['User','Email','Role','Enrolled','Joined','Actions'].map(h => (
                        <th key={h} className={`px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider ${h==='Actions'?'text-right':'text-left'}`}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredUsers.map(u => (
                      <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <img src={u.avatar} alt={u.name} className="w-9 h-9 rounded-full object-cover" />
                            <span className="font-medium text-gray-900 dark:text-white text-sm">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-400">{u.email}</td>
                        <td className="px-5 py-4">
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${u.role==='admin'?'bg-yellow-50 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400':'bg-brand-50 text-brand-600 dark:bg-brand-950/30 dark:text-brand-400'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-400">{u.enrolledCourses?.length || 0} courses</td>
                        <td className="px-5 py-4 text-sm text-gray-400 font-mono">{u.joinDate}</td>
                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => setDeleteModal({ open:true, type:'user', id:u.id, name:u.name })}
                            disabled={u.role === 'admin'}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ══ MESSAGES ══ */}
        {tab === 'messages' && (
          <div>
            <div className="flex flex-col sm:flex-row gap-4 mb-6 items-start sm:items-center justify-between">
              <div className="relative w-full sm:max-w-xs">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input type="text" placeholder="Search by name, email or subject..." value={searchMessage}
                  onChange={e => setSearchMessage(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:border-brand-500 dark:text-white" />
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {filteredMessages.length} message{filteredMessages.length !== 1 ? 's' : ''} received
              </div>
            </div>

            {filteredMessages.length === 0 ? (
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-16 text-center">
                <div className="text-5xl mb-4">✉️</div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-2">No messages yet</h3>
                <p className="text-sm text-gray-500">When users submit the contact form, messages will appear here.</p>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                        {['Sender','Email','Subject','Preview','Date','Actions'].map(h => (
                          <th key={h} className={`px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider ${h==='Actions'?'text-right':'text-left'}`}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {filteredMessages.map((msg, i) => (
                        <motion.tr key={msg.id}
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                          className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-purple-100 dark:bg-purple-950/30 flex items-center justify-center text-purple-600 dark:text-purple-400 font-bold text-sm flex-shrink-0">
                                {(msg.name || '?').charAt(0).toUpperCase()}
                              </div>
                              <span className="font-medium text-gray-900 dark:text-white text-sm">{msg.name}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-400">{msg.email}</td>
                          <td className="px-5 py-4">
                            <span className="text-xs bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 px-2.5 py-1 rounded-full font-medium">
                              {msg.subject || 'General'}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-500 dark:text-gray-400 max-w-xs">
                            <p className="truncate">{msg.message}</p>
                          </td>
                          <td className="px-5 py-4 text-xs text-gray-400 font-mono whitespace-nowrap">
                            {msg.date ? new Date(msg.date).toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' }) : '—'}
                          </td>
                          <td className="px-5 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => openMessage(msg)}
                                className="p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-950/30 rounded-lg transition-all"
                                title="View message">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                              </button>
                              <button
                                onClick={() => setDeleteModal({ open:true, type:'message', id:msg.id, name:`message from ${msg.name}` })}
                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all"
                                title="Delete message">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ══ MODAL: View Message ══ */}
      <Modal
        isOpen={messageModal}
        onClose={() => { setMessageModal(false); setSelectedMessage(null) }}
        title="Message Details"
        size="md"
      >
        {selectedMessage && (
          <div className="space-y-5">
            <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-950/30 flex items-center justify-center text-purple-600 dark:text-purple-400 font-bold text-lg flex-shrink-0">
                {(selectedMessage.name || '?').charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">{selectedMessage.name}</div>
                <a href={`mailto:${selectedMessage.email}`} className="text-sm text-brand-500 hover:underline">
                  {selectedMessage.email}
                </a>
              </div>
              <div className="ml-auto text-xs text-gray-400 font-mono text-right">
                {selectedMessage.date
                  ? new Date(selectedMessage.date).toLocaleDateString('en-GB', { day:'2-digit', month:'long', year:'numeric' })
                  : ''}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Subject</p>
              <span className="inline-block text-sm bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 px-3 py-1.5 rounded-full font-medium">
                {selectedMessage.subject || 'General Inquiry'}
              </span>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Message</p>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap border border-gray-200 dark:border-gray-700 min-h-24">
                {selectedMessage.message}
              </div>
            </div>

            <div className="flex gap-3 pt-1">
              <button
                onClick={() => { setMessageModal(false); setSelectedMessage(null) }}
                className="flex-1 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
                Close
              </button>
              <a
                href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject || 'Your message'}`}
                className="flex-1 btn-primary flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Reply via Email
              </a>
            </div>
          </div>
        )}
      </Modal>

      {/* ══ MODAL: Add / Edit Course ══ */}
      <Modal isOpen={courseModal} onClose={() => setCourseModal(false)}
        title={editingCourse ? 'Edit Course' : 'Add New Course'} size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Course Title *</label>
              <input type="text" value={courseForm.title}
                onChange={e => setCourseForm(f => ({ ...f, title: e.target.value }))}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                placeholder="Enter course title..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Category</label>
              <select value={courseForm.category} onChange={e => setCourseForm(f => ({ ...f, category: e.target.value }))}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500">
                {['SQL','Python','Power BI','SPSS','R','Visualization','Machine Learning','Big Data','Excel','Governance','Looker','Statistics'].map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Level</label>
              <select value={courseForm.level} onChange={e => setCourseForm(f => ({ ...f, level: e.target.value }))}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500">
                <option>FREE</option>
                <option>PRO</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Instructor Name</label>
              <input type="text" value={courseForm.instructor}
                onChange={e => setCourseForm(f => ({ ...f, instructor: e.target.value }))}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500"
                placeholder="Dr. Jane Smith" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Duration</label>
              <input type="text" value={courseForm.duration}
                onChange={e => setCourseForm(f => ({ ...f, duration: e.target.value }))}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500"
                placeholder="10 hours" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Image URL</label>
              <input type="url" value={courseForm.image}
                onChange={e => setCourseForm(f => ({ ...f, image: e.target.value }))}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500"
                placeholder="https://images.unsplash.com/..." />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Description</label>
              <textarea rows={3} value={courseForm.description}
                onChange={e => setCourseForm(f => ({ ...f, description: e.target.value }))}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 resize-none"
                placeholder="Course description..." />
            </div>
          </div>

          {courseForm.image && (
            <div>
              <p className="text-xs text-gray-500 mb-2">Image Preview:</p>
              <img src={courseForm.image} alt="preview" className="w-full h-32 object-cover rounded-xl"
                onError={e => { e.target.style.display = 'none' }} />
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button onClick={() => setCourseModal(false)}
              className="flex-1 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
              Cancel
            </button>
            <button onClick={handleSaveCourse} disabled={saving || !courseForm.title}
              className="flex-1 btn-primary flex items-center justify-center gap-2 disabled:opacity-60">
              {saving ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Saving...</> : editingCourse ? 'Update Course' : 'Add Course'}
            </button>
          </div>
        </div>
      </Modal>

      {/* ══ MODAL: Confirm Delete ══ */}
      <Modal isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, type: '', id: null, name: '' })}
        title="Confirm Delete" size="sm">
        <div className="text-center">
          <div className="w-12 h-12 bg-red-100 dark:bg-red-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-2">Delete this {deleteModal.type}?</h3>
          <p className="text-sm text-gray-500 mb-6">
            You are about to delete <span className="font-medium text-gray-700 dark:text-gray-300">"{deleteModal.name}"</span>. This cannot be undone.
          </p>
          <div className="flex gap-3">
            <button onClick={() => setDeleteModal({ open: false, type: '', id: null, name: '' })}
              className="flex-1 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800">
              Cancel
            </button>
            <button onClick={handleDeleteConfirm}
              className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-medium transition-all">
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}