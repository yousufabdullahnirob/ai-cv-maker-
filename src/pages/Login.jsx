import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { LogIn, ArrowLeft, Sparkles, User } from 'lucide-react'

export const Login = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const response = await fetch('http://localhost:8000/api/login/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            })

            const data = await response.json()

            if (response.ok) {
                // Save token (localStorage for now)
                localStorage.setItem('token', data.token)
                localStorage.setItem('is_pro', data.user.is_pro)
                localStorage.setItem('plan', data.user.plan || 'free')
                navigate('/pricing') // Redirect to pricing page as requested
            } else {
                // Handle various error formats
                let errorMessage = 'Login failed.';
                if (data.non_field_errors) {
                    errorMessage = data.non_field_errors[0];
                } else if (data.detail) {
                    errorMessage = data.detail;
                } else if (data.username) {
                    errorMessage = `Username: ${data.username[0]}`;
                } else if (data.password) {
                    errorMessage = `Password: ${data.password[0]}`;
                } else {
                    const cleanError = JSON.stringify(data);
                    errorMessage = cleanError.replace(/\[.*?\]/g, '').trim().replace(/,/g, ', ');
                }
                setError(errorMessage)
            }
        } catch { // Removed unused 'err' variable
            // Ignored
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden font-sans">
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-grid-white/[0.05] z-0 bg-[size:3rem_3rem]"></div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[128px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px] animate-pulse delay-1000"></div>

            <div className="w-full max-w-md relative z-10 font-sans">
                <Link to="/" className="inline-flex items-center text-slate-400 hover:text-white mb-8 transition-colors">
                    <ArrowLeft size={20} className="mr-2" /> Back to Home
                </Link>

                <div className="glass-card p-8 md:p-10 rounded-3xl border-white/10 bg-slate-900/60 backdrop-blur-xl">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-violet-500/20 text-violet-300 mb-4 border border-violet-500/20 shadow-lg shadow-violet-500/10">
                            <User size={24} />
                        </div>
                        <h1 className="text-2xl font-display font-bold text-white tracking-tight">Welcome Back</h1>
                        <p className="mt-2 text-slate-400 text-sm">Sign in to continue to your dashboard</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-200 p-4 rounded-xl text-sm mb-6 animate-in fade-in slide-in-from-top-1 text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <Input
                            label="Email or Phone"
                            name="username"
                            type="text"
                            placeholder="name@example.com"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            className="bg-slate-950/50 border-white/10 text-white placeholder:text-slate-600 focus:border-violet-500/50 focus:ring-violet-500/20 h-11"
                            labelClassName="text-slate-300"
                        />

                        <div>
                            <Input
                                label="Password"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="bg-slate-950/50 border-white/10 text-white placeholder:text-slate-600 focus:border-violet-500/50 focus:ring-violet-500/20 h-11"
                                labelClassName="text-slate-300"
                            />
                            <div className="flex justify-end mt-2">
                                <Link to="/forgot-password" className="text-xs font-medium text-violet-400 hover:text-violet-300 transition-colors">
                                    Forgot Password?
                                </Link>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-11 bg-white text-slate-950 hover:bg-slate-200 font-bold tracking-tight mt-2"
                            disabled={loading}
                        >
                            {loading ? 'Signing in...' : (
                                <>
                                    Sign In <LogIn size={18} className="ml-2" />
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/10"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase tracking-widest">
                            <span className="px-2 bg-slate-900 text-slate-500">Or continue with</span>
                        </div>
                    </div>

                    <div className="text-center">
                        <p className="text-slate-400 text-sm">
                            Don't have an account?{' '}
                            <Link to="/register" className="font-semibold text-white hover:text-violet-300 transition-colors">
                                Create account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
