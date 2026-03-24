import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay }
})

const team = [
  { name: 'Dr. Sarah Mitchell', role: 'SQL & Data Engineering', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', courses: 2 },
  { name: 'James Okonkwo', role: 'Business Intelligence', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', courses: 1 },
  { name: 'Prof. Amina Hassan', role: 'Statistics & Research', avatar: 'https://randomuser.me/api/portraits/women/68.jpg', courses: 1 },
  { name: 'Raj Patel', role: 'Machine Learning & AI', avatar: 'https://randomuser.me/api/portraits/men/48.jpg', courses: 2 },
  { name: 'Chen Wei', role: 'Python & Data Science', avatar: 'https://randomuser.me/api/portraits/men/75.jpg', courses: 1 },
  { name: 'Nadia Petrova', role: 'Data Visualization', avatar: 'https://randomuser.me/api/portraits/women/56.jpg', courses: 1 },
]

const milestones = [
  { year: '2021', event: 'DataSkills founded with 3 instructors and 5 courses.' },
  { year: '2022', event: 'Reached 5,000 learners. Launched the PRO tier.' },
  { year: '2023', event: 'Expanded to 30+ courses. Partnered with 3 universities.' },
  { year: '2024', event: '15,000 active learners. Launched mobile experience.' },
  { year: '2025', event: 'Introduced Admin Dashboard and enterprise plans.' },
]

const values = [
  { icon: '🎯', title: 'Practical First', desc: 'Every concept is taught through real datasets and industry-relevant projects.' },
  { icon: '🌍', title: 'Accessible for All', desc: 'Core courses are free. We believe quality data education should not be a privilege.' },
  { icon: '🔬', title: 'Rigorous Quality', desc: 'Courses are reviewed by industry experts before publication.' },
  { icon: '💡', title: 'Constantly Updated', desc: 'Curriculum evolves with industry. Old content gets replaced, not just supplemented.' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 pt-16">

      {/* Hero */}
      <section className="relative py-28 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-50" />
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-brand-500 text-sm font-semibold tracking-widest uppercase">About Us</span>
            <h1 className="font-display text-5xl font-bold text-white mt-3 mb-6">
              We're on a mission to democratize data education.
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              DataSkills was built to close the gap between academic statistics courses and the real tools data professionals use every day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp()}>
              <span className="text-brand-500 text-sm font-semibold tracking-widest uppercase">Our Mission</span>
              <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mt-3 mb-6">
                Data skills are the most valuable skill of the 21st century.
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                We built DataSkills after noticing that most online courses either teach abstract theory or outdated tools. Real employers want people who can open SQL, write a query, and answer a business question in minutes.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Our curriculum is designed by practitioners — people who have worked in data roles at companies across Africa, Europe, and Asia — and refined through thousands of hours of student feedback.
              </p>
            </motion.div>

            <motion.div {...fadeUp(0.15)} className="grid grid-cols-2 gap-4">
              {[
                { num: '15K+', label: 'Learners' },
                { num: '50+', label: 'Courses' },
                { num: '12', label: 'Expert Instructors' },
                { num: '95%', label: 'Satisfaction Rate' },
              ].map(s => (
                <div key={s.label} className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 text-center">
                  <div className="font-display text-3xl font-bold text-brand-500">{s.num}</div>
                  <div className="text-sm text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-16">
            <span className="text-brand-500 text-sm font-semibold tracking-widest uppercase">Core Values</span>
            <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mt-3">What We Stand For</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} {...fadeUp(i * 0.1)}
                className="flex gap-5 p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
                <div className="text-3xl flex-shrink-0">{v.icon}</div>
                <div>
                  <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-2">{v.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-16">
            <span className="text-brand-500 text-sm font-semibold tracking-widest uppercase">Our Instructors</span>
            <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mt-3">Learn from Practitioners</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <motion.div key={member.name} {...fadeUp(i * 0.08)}
                className="text-center p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 card-hover">
                <img src={member.avatar} alt={member.name} className="w-20 h-20 rounded-2xl object-cover mx-auto mb-4 border-2 border-brand-500/20" />
                <h3 className="font-display font-semibold text-gray-900 dark:text-white">{member.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{member.role}</p>
                <p className="text-xs text-brand-500 mt-2">{member.courses} course{member.courses > 1 ? 's' : ''}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-16">
            <span className="text-brand-500 text-sm font-semibold tracking-widest uppercase">Our Story</span>
            <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mt-3">Milestones</h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div key={m.year} {...fadeUp(i * 0.1)} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-16 h-16 bg-white dark:bg-gray-800 border-2 border-brand-500 rounded-full flex items-center justify-center z-10">
                    <span className="font-mono text-xs font-bold text-brand-500">{m.year}</span>
                  </div>
                  <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-700 mt-3">
                    <p className="text-gray-700 dark:text-gray-300 text-sm">{m.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-brand-600 to-brand-800">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div {...fadeUp()}>
            <h2 className="font-display text-4xl font-bold text-white mb-4">Ready to join us?</h2>
            <p className="text-brand-100 mb-8">Start learning today with our free courses.</p>
            <Link to="/signup" className="bg-white text-brand-600 hover:bg-gray-100 font-bold px-8 py-4 rounded-xl transition-all hover:shadow-xl">
              Get Started Free →
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
