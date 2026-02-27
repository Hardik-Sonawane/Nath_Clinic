'use client'
import { createContext, useCallback, useContext, useEffect, useState } from 'react'

export interface User {
    name: string
    email: string
    phone: string
    memberSince: string
    appointmentsBooked: number
    avatar?: string   // base64 data-url
}

interface AuthContextType {
    user: User | null
    loading: boolean
    login: (email: string, password: string) => { success: boolean; error?: string }
    signup: (name: string, email: string, phone: string, password: string) => { success: boolean; error?: string }
    logout: () => void
    updateAppointments: () => void
    updateAvatar: (dataUrl: string) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

const STORAGE_KEY = 'dc_users'
const SESSION_KEY = 'dc_session'

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        try {
            const session = localStorage.getItem(SESSION_KEY)
            if (session) {
                const parsedUser = JSON.parse(session) as User
                setUser(parsedUser)
            }
        } catch {
            localStorage.removeItem(SESSION_KEY)
        }
        setLoading(false)
    }, [])

    const signup = useCallback((name: string, email: string, phone: string, password: string) => {
        try {
            const usersRaw = localStorage.getItem(STORAGE_KEY)
            const users: Record<string, { name: string; email: string; phone: string; password: string; memberSince: string; appointmentsBooked: number }> =
                usersRaw ? JSON.parse(usersRaw) : {}

            if (users[email.toLowerCase()]) {
                return { success: false, error: 'An account with this email already exists.' }
            }

            const newUser = {
                name,
                email: email.toLowerCase(),
                phone,
                password,
                memberSince: new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }),
                appointmentsBooked: 0,
            }

            users[email.toLowerCase()] = newUser
            localStorage.setItem(STORAGE_KEY, JSON.stringify(users))

            const sessionUser: User = { name, email: email.toLowerCase(), phone, memberSince: newUser.memberSince, appointmentsBooked: 0 }
            localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser))
            setUser(sessionUser)
            return { success: true }
        } catch {
            return { success: false, error: 'Something went wrong. Please try again.' }
        }
    }, [])

    const login = useCallback((email: string, password: string) => {
        try {
            const usersRaw = localStorage.getItem(STORAGE_KEY)
            if (!usersRaw) return { success: false, error: 'No account found. Please sign up first.' }

            const users: Record<string, { name: string; email: string; phone: string; password: string; memberSince: string; appointmentsBooked: number }> =
                JSON.parse(usersRaw)
            const found = users[email.toLowerCase()]

            if (!found) return { success: false, error: 'No account found with this email.' }
            if (found.password !== password) return { success: false, error: 'Incorrect password. Please try again.' }

            const sessionUser: User = {
                name: found.name,
                email: found.email,
                phone: found.phone,
                memberSince: found.memberSince,
                appointmentsBooked: found.appointmentsBooked,
            }
            localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser))
            setUser(sessionUser)
            return { success: true }
        } catch {
            return { success: false, error: 'Something went wrong. Please try again.' }
        }
    }, [])

    const logout = useCallback(() => {
        localStorage.removeItem(SESSION_KEY)
        setUser(null)
    }, [])

    const updateAppointments = useCallback(() => {
        if (!user) return
        try {
            const usersRaw = localStorage.getItem(STORAGE_KEY)
            if (!usersRaw) return
            const users = JSON.parse(usersRaw)
            if (users[user.email]) {
                users[user.email].appointmentsBooked += 1
                localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
                const updated = { ...user, appointmentsBooked: user.appointmentsBooked + 1 }
                localStorage.setItem(SESSION_KEY, JSON.stringify(updated))
                setUser(updated)
            }
        } catch { /* silent */ }
    }, [user])

    const updateAvatar = useCallback((dataUrl: string) => {
        if (!user) return
        try {
            const usersRaw = localStorage.getItem(STORAGE_KEY)
            if (!usersRaw) return
            const users = JSON.parse(usersRaw)
            if (users[user.email]) {
                users[user.email].avatar = dataUrl
                localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
                const updated = { ...user, avatar: dataUrl }
                localStorage.setItem(SESSION_KEY, JSON.stringify(updated))
                setUser(updated)
            }
        } catch { /* silent */ }
    }, [user])

    return (
        <AuthContext.Provider value={{ user, loading, login, signup, logout, updateAppointments, updateAvatar }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}
