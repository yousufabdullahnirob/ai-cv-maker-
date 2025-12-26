import { create } from 'zustand'

export const useAuthStore = create((set) => ({
    user: null,
    isAuthenticated: false,
    login: (userData) => set({ user: userData, isAuthenticated: true }),
    logout: () => {
        localStorage.removeItem('token')
        localStorage.removeItem('is_pro')
        localStorage.removeItem('resumeData')
        // Optional: reload page to clear states
        set({ user: null, isAuthenticated: false })
    },
    setUser: (userData) => set({ user: userData }),
}))
