import { createContext, useContext, useState, useEffect } from 'react'
import { loginUser, createUser } from '../services/api'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('ds_user')
    if (stored) {
      try { setUser(JSON.parse(stored)) } catch {}
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const u = await loginUser(email, password)
    setUser(u)
    localStorage.setItem('ds_user', JSON.stringify(u))
    return u
  }

  const signup = async (name, email, password) => {
    const newUser = {
      name, email, password,
      role: 'user',
      avatar: `https://randomuser.me/api/portraits/${Math.random()>0.5?'women':'men'}/${Math.floor(Math.random()*90+1)}.jpg`,
      bio: '',
      joinDate: new Date().toISOString().split('T')[0],
      enrolledCourses: [],
      progress: {}
    }
    const res = await createUser(newUser)
    setUser(res.data)
    localStorage.setItem('ds_user', JSON.stringify(res.data))
    return res.data
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('ds_user')
  }

  const updateCurrentUser = (updated) => {
    setUser(updated)
    localStorage.setItem('ds_user', JSON.stringify(updated))
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateCurrentUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
