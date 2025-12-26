import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { UserPlus, Mail, Lock, CheckCircle, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'

export const Register = () => {
    const navigate = useNavigate()
    const [step, setStep] = useState(1) // 1: Details, 2: OTP & Password

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        otp: ''
    })

    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSendOTP = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const response = await fetch('http://localhost:8000/api/register/initiate/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    username: formData.username,
                    phone: formData.phone
                }),
            })

            const data = await response.json()

            if (response.ok) {
                toast.success('OTP Sent to your email!')
                setStep(2)
            } else {
                setError(data.error || 'Failed to send OTP')
            }
        } catch {
            setError('Server Connection Fail')
        } finally {
            setLoading(false)
        }
    }

    const handleCompleteRegistration = async (e) => {
        e.preventDefault()
        setError('')

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords don't match")
            return
        }

        setLoading(true)

        try {
            const response = await fetch('http://localhost:8000/api/register/complete/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    otp: formData.otp,
                    password: formData.password
                }),
            })

            const data = await response.json()

            if (response.ok) {
                toast.success('Registration Successful!')
                // Save token
                localStorage.setItem('token', data.token)
                navigate('/pricing')
            } else {
                setError(data.error || 'Verification Failed')
            }
        } catch {
            setError('Server Connection Fail')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden font-sans">
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-grid-white/[0.05] z-0 bg-[size:3rem_3rem]"></div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-[128px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[128px] animate-pulse delay-1000"></div>

            <div className="w-full max-w-md relative z-10 font-sans">
                <Link to="/" className="inline-flex items-center text-slate-400 hover:text-white mb-8 transition-colors">
                    <ArrowLeft size={20} className="mr-2" /> Back to Home
                </Link>

                <div className="glass-card p-8 md:p-10 rounded-3xl border-white/10 bg-slate-900/60 backdrop-blur-xl">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-pink-500/20 text-pink-300 mb-4 border border-pink-500/20 shadow-lg shadow-pink-500/10">
                            <Sparkles size={24} />
                        </div>
                        <h1 className="text-2xl font-display font-bold text-white tracking-tight">Create Account</h1>
                        <p className="mt-2 text-slate-400 text-sm">
                            {step === 1 ? 'Enter your details to get started' : `Verification code sent to ${formData.email}`}
                        </p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-200 p-4 rounded-xl text-sm mb-6 animate-in fade-in slide-in-from-top-1 text-center">
                            {error}
                        </div>
                    )}

                    {step === 1 ? (
                        <form onSubmit={handleSendOTP} className="space-y-4">
                            <Input
                                label="Full Name / Username"
                                name="username"
                                type="text"
                                placeholder="John Doe"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                className="bg-slate-950/50 border-white/10 text-white placeholder:text-slate-600 focus:border-pink-500/50 focus:ring-pink-500/20 h-11"
                                labelClassName="text-slate-300"
                            />

                            <Input
                                label="Email Address"
                                name="email"
                                type="email"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="bg-slate-950/50 border-white/10 text-white placeholder:text-slate-600 focus:border-pink-500/50 focus:ring-pink-500/20 h-11"
                                labelClassName="text-slate-300"
                            />

                            <Input
                                label="Phone Number"
                                name="phone"
                                type="tel"
                                placeholder="+880..."
                                value={formData.phone}
                                onChange={handleChange}
                                className="bg-slate-950/50 border-white/10 text-white placeholder:text-slate-600 focus:border-pink-500/50 focus:ring-pink-500/20 h-11"
                                labelClassName="text-slate-300"
                            />

                            <Button
                                type="submit"
                                className="w-full h-11 bg-white text-slate-950 hover:bg-slate-200 font-bold tracking-tight mt-2"
                                disabled={loading}
                            >
                                {loading ? 'Sending OTP...' : (
                                    <>
                                        Send OTP <ArrowRight size={18} className="ml-2" />
                                    </>
                                )}
                            </Button>
                        </form>
                    ) : (
                        <form onSubmit={handleCompleteRegistration} className="space-y-4 animate-in fade-in slide-in-from-right-4">
                            <div className="p-4 bg-violet-500/10 rounded-xl mb-4 border border-violet-500/20">
                                <p className="text-sm text-violet-200 text-center font-medium">
                                    We sent a 6-digit code to your email.
                                </p>
                            </div>

                            <Input
                                label="OTP Code"
                                name="otp"
                                type="text"
                                placeholder="123456"
                                value={formData.otp}
                                onChange={handleChange}
                                maxLength={6}
                                required
                                className="tracking-[0.5em] text-center text-xl h-14 font-bold bg-slate-950/50 border-white/10 text-white focus:border-emerald-500/50 focus:ring-emerald-500/20"
                                labelClassName="text-slate-300"
                            />

                            <Input
                                label="Set Password"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="bg-slate-950/50 border-white/10 text-white placeholder:text-slate-600 focus:border-emerald-500/50 focus:ring-emerald-500/20 h-11"
                                labelClassName="text-slate-300"
                            />

                            <Input
                                label="Confirm Password"
                                name="confirmPassword"
                                type="password"
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                className="bg-slate-950/50 border-white/10 text-white placeholder:text-slate-600 focus:border-emerald-500/50 focus:ring-emerald-500/20 h-11"
                                labelClassName="text-slate-300"
                            />

                            <Button
                                type="submit"
                                className="w-full h-11 bg-emerald-500 text-white hover:bg-emerald-600 font-bold tracking-tight mt-2 border-none"
                                disabled={loading}
                            >
                                {loading ? 'Verifying...' : (
                                    <>
                                        <CheckCircle size={18} className="mr-2" /> Complete Registration
                                    </>
                                )}
                            </Button>

                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="w-full text-center text-sm text-slate-500 hover:text-white mt-4 transition-colors"
                            >
                                Wrong Email? <span className="underline">Go Back</span>
                            </button>
                        </form>
                    )}

                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/10"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase tracking-widest">
                            <span className="px-2 bg-slate-900 text-slate-500">Already have an account?</span>
                        </div>
                    </div>

                    <div className="text-center">
                        <Link to="/login">
                            <Button variant="outline" className="w-full h-11 border-white/10 text-slate-300 hover:bg-white/5 hover:text-white bg-transparent">
                                Sign In
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
