import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Footer() {
  const year = new Date().getFullYear()

  const links = {
    Platform: [
      { label: 'Courses', to: '/skills' },
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
    Tools: [
      { label: 'SQL', to: '/skills' },
      { label: 'Power BI', to: '/skills' },
      { label: 'SPSS', to: '/skills' },
      { label: 'Python', to: '/skills' },
    ],
    Account: [
      { label: 'Login', to: '/login' },
      { label: 'Sign Up', to: '/signup' },
      { label: 'Profile', to: '/profile' },
    ],
  }

  return (
    <footer className="bg-gray-950 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-brand-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm font-display">DS</span>
              </div>
              <span className="font-display font-bold text-xl text-white">Data<span className="text-brand-500">Skills</span></span>
            </Link>
            <p className="text-sm leading-relaxed mb-4">
              The professional platform for data science skill development. Master SQL, Power BI, SPSS, Python and more.
            </p>
            <div className="flex gap-3">
              {['twitter', 'linkedin', 'github', 'youtube'].map(s => (
                <a key={s} href="#" className="w-8 h-8 bg-gray-800 hover:bg-brand-500 rounded-lg flex items-center justify-center transition-colors text-xs font-mono uppercase">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="font-display font-semibold text-white mb-4 text-sm">{group}</h4>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item.label}>
                    <Link to={item.to} className="text-sm hover:text-brand-400 transition-colors">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© {year} DataSkills. Built for educational excellence.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-brand-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
