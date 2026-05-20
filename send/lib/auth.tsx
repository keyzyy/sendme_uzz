'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useRouter } from 'next/navigation'

interface User {
  id: string
  name: string
  email: string
  phone: string
  role: string
  passport?: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>
  register: (data: any) => Promise<{ ok: boolean; error?: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType>({
  user: null, loading: true,
  login: async () => ({ ok: false }),
  register: async () => ({ ok: false }),
  logout: () => {},
})

const DEMO = [
  { id:'1', name:'Aziz Tursunov', email:'aziz@demo.com', phone:'+33612345678', role:'sender', password:'demo123' },
  { id:'2', name:'Malika Yusupova', email:'malika@demo.com', phone:'+998901234567', role:'carrier', password:'demo123' },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    try {
      const s = localStorage.getItem('sedme_user')
      if (s) setUser(JSON.parse(s))
    } catch {}
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    await new Promise(r => setTimeout(r, 800))
    const found = DEMO.find(u => u.email === email && u.password === password)
    if (!found) {
      // check localStorage users
      try {
        const users = JSON.parse(localStorage.getItem('sm_users') || '[]')
        const lu = users.find((u: any) => u.email === email)
        if (lu) {
          const { password: _, ...userData } = lu
          setUser(userData)
          localStorage.setItem('sedme_user', JSON.stringify(userData))
          return { ok: true }
        }
      } catch {}
      return { ok: false, error: "Email yoki parol noto'g'ri" }
    }
    const { password: _, ...userData } = found
    setUser(userData)
    localStorage.setItem('sedme_user', JSON.stringify(userData))
    return { ok: true }
  }

  const register = async (data: any) => {
    await new Promise(r => setTimeout(r, 900))
    try {
      const users = JSON.parse(localStorage.getItem('sm_users') || '[]')
      if (users.find((u: any) => u.email === data.email)) {
        return { ok: false, error: "Bu email allaqachon ro'yxatdan o'tgan" }
      }
      const newUser: User = {
        id: 'SM-' + Math.floor(100000 + Math.random() * 900000),
        name: data.name, email: data.email,
        phone: data.phone, role: data.role,
        passport: data.passport,
      }
      users.push({ ...newUser, password: data.password })
      localStorage.setItem('sm_users', JSON.stringify(users))
      setUser(newUser)
      localStorage.setItem('sedme_user', JSON.stringify(newUser))
      return { ok: true }
    } catch {
      return { ok: false, error: 'Xatolik yuz berdi' }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('sedme_user')
    router.push('/')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
