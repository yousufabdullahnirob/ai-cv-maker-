import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FileText, Github, ChevronRight, LayoutDashboard, LogOut } from 'lucide-react'
import { Button } from '../components/ui/Button'
import ChatlingChat from '../components/ChatlingChat'
import { useAuthStore } from '../store/authStore'
import { cn } from '../lib/utils'

const MainLayout = ({ children }) => {
    const { user, logout } = useAuthStore()
    const location = useLocation()
    const pathname = location.pathname

    const navLinks = [
        { name: 'Features', href: '/#features' },
        { name: 'Templates', href: '/create' },
        { name: 'Pricing', href: '/pricing' },
    ]

    return (
        <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans selection:bg-violet-500/30 selection:text-violet-200">
            {/* Navbar */}
            <header className="sticky top-4 z-50 w-full px-4 md:px-6">
                <div className="mx-auto max-w-7xl glass-card rounded-2xl border-white/5 bg-slate-900/60 backdrop-blur-xl">
                    <div className="h-16 px-4 md:px-6 flex items-center justify-between">
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-transform duration-300">
                                <FileText size={20} className="fill-white/20" />
                            </div>
                            <span className="text-xl font-display font-bold text-white tracking-tight">
                                CV Maker
                            </span>
                        </Link>

                        <nav className="hidden md:flex items-center gap-1 bg-slate-800/50 p-1 rounded-full border border-white/5">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className={cn(
                                        "text-sm font-medium px-4 py-1.5 rounded-full transition-all duration-200",
                                        pathname === link.href
                                            ? "bg-white/10 text-white shadow-sm"
                                            : "text-slate-400 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        <div className="flex items-center gap-4">
                            {user ? (
                                <div className="flex items-center gap-3">
                                    <div className="hidden md:block text-right">
                                        <p className="text-sm font-semibold text-white leading-none">{user.username}</p>
                                        <p className="text-xs text-slate-400 mt-1 capitalize">{user.plan} Plan</p>
                                    </div>
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={logout}
                                        className="h-9 w-9 p-0 rounded-full border border-white/10 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20"
                                    >
                                        <LogOut size={16} />
                                    </Button>
                                    <Link to="/create">
                                        <Button size="sm" className="hidden sm:flex rounded-full gap-2 bg-white text-slate-900 hover:bg-slate-200 border-none">
                                            <LayoutDashboard size={16} /> Dashboard
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <Link to="/login">
                                        <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white hover:bg-white/5">
                                            Sign In
                                        </Button>
                                    </Link>
                                    <Link to="/register">
                                        <Button size="sm" className="rounded-full bg-white text-slate-900 hover:bg-slate-200 border-none group">
                                            Get Started <ChevronRight size={16} className="ml-1 group-hover:translate-x-0.5 transition-transform" />
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col pt-4">
                {children}
            </main>

            {/* Footer */}
            <footer className="border-t border-white/5 bg-slate-950/50 backdrop-blur-sm mt-20 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent"></div>

                <div className="container mx-auto px-4 py-12 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        <div className="col-span-1 md:col-span-2">
                            <Link to="/" className="flex items-center gap-2 mb-4">
                                <div className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center text-white border border-white/5">
                                    <FileText size={18} />
                                </div>
                                <span className="text-lg font-bold font-display text-white">CV Maker</span>
                            </Link>
                            <p className="text-slate-400 max-w-sm leading-relaxed font-light">
                                Build your professional resume in minutes with our AI-powered platform.
                                Stand out from the crowd and land your dream job.
                            </p>
                        </div>

                        <div>
                            <h4 className="font-bold text-white mb-4">Product</h4>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li><Link to="/create" className="hover:text-violet-400 transition-colors">Templates</Link></li>
                                <li><Link to="/pricing" className="hover:text-violet-400 transition-colors">Pricing</Link></li>
                                <li><Link to="/#features" className="hover:text-violet-400 transition-colors">Features</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-white mb-4">Company</h4>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li><a href="#" className="hover:text-violet-400 transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-violet-400 transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-violet-400 transition-colors">Contact</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="text-sm text-slate-500">
                            © {new Date().getFullYear()} CV Maker. All rights reserved.
                        </div>

                        <div className="flex items-center gap-6">
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Github size={20} />
                            </a>
                        </div>
                    </div>
                </div>
            </footer>

            <ChatlingChat />
        </div>
    )
}

export { MainLayout }
