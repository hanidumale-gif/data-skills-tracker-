import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const StarIcon = () => (
  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)
const UsersIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
)
const ClockIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)

export default function SkillCard({ course, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 card-hover"
    >
      <Link to={`/courses/${course.id}`}>
        <div className="relative overflow-hidden h-48">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute top-3 right-3">
            <span className={`text-xs font-bold px-3 py-1.5 rounded-full font-mono ${
              course.level === 'FREE'
                ? 'bg-brand-500 text-white'
                : 'bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900'
            }`}>
              {course.level}
            </span>
          </div>
          <div className="absolute bottom-3 left-3">
            <span className="text-xs bg-black/50 text-white px-2 py-1 rounded-lg backdrop-blur-sm">
              {course.category}
            </span>
          </div>
        </div>

        <div className="p-5">
          <h3 className="font-display font-semibold text-gray-900 dark:text-white text-base mb-2 line-clamp-2 group-hover:text-brand-500 transition-colors">
            {course.title}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">
            {course.description}
          </p>

          <div className="flex items-center gap-1 mb-3">
            <img src={course.instructorAvatar} alt={course.instructor} className="w-5 h-5 rounded-full object-cover" />
            <span className="text-xs text-gray-500 dark:text-gray-400">{course.instructor}</span>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <StarIcon />
              <span className="font-medium text-gray-900 dark:text-white">{course.rating}</span>
              <span>({course.reviews})</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <UsersIcon />
                <span>{course.students?.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <ClockIcon />
                <span>{course.duration}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
