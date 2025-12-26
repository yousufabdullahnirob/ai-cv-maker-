import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { KeyRound, Mail, Lock } from 'lucide-react'

export const ForgotPassword = () => {
    const navigate = useNavigate()
    const [step, setStep] = useState(1) // 1: Request OTP, 2: Confirm OTP
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    // Form data
    const [username, setUsername] = useState('') // Email or Phone
    const [otp, setOtp] = useState('')
    const [newPassword, setNewPassword] = useState('')

    const handleRequestOTP = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        setSuccess('')

        try {
            const response = await fetch('http://localhost:8000/api/password-reset/request/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username })
            })
            const data = await response.json()

            if (response.ok) {
                setSuccess('OTP sent to your email! Please check your inbox.')
                // if (data.debug_otp) {
                //    alert(`DEVELOPER MODE: Your OTP is ${data.debug_otp}`)
                // }
                setStep(2)
            } else {
                setError(data.error || 'Failed to send OTP')
            }
        } catch {
            setError('Network error. Is the server running?')
        } finally {
            setLoading(false)
        }
    }

    const handleConfirmReset = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const response = await fetch('http://localhost:8000/api/password-reset/confirm/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, otp, new_password: newPassword })
            })
            const data = await response.json()

            if (response.ok) {
                setSuccess('Password reset successfully! Redirecting to login...')
                setTimeout(() => navigate('/login'), 2000)
            } else {
                setError(data.error || 'Failed to reset password')
            }
        } catch {
            setError('Network error.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md p-8 animate-in fade-in zoom-in duration-300">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <KeyRound className="text-indigo-600 h-8 w-8" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">Forgot Password?</h1>
                    <p className="text-gray-500 mt-2">
                        {step === 1
                            ? "Enter your email or phone number to receive a reset code."
                            : "Enter the code sent to you and your new password."}
                    </p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm text-center">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm text-center">
                        {success}
                    </div>
                )}

                {step === 1 ? (
                    <form onSubmit={handleRequestOTP} className="space-y-6">
                        <Input
                            label="Email or Phone"
                            placeholder="user@example.com"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            icon={<Mail size={18} className="text-gray-400" />}
                        />
                        <Button className="w-full" type="submit" disabled={loading}>
                            {loading ? 'Sending Code...' : 'Send Reset Code'}
                        </Button>
                    </form>
                ) : (
                    <form onSubmit={handleConfirmReset} className="space-y-6">
                        <Input
                            label="Enter 6-Digit Code"
                            placeholder="123456"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                            maxLength={6}
                            className="text-center tracking-widest text-lg"
                        />
                        <Input
                            label="New Password"
                            type="password"
                            placeholder="••••••••"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                            icon={<Lock size={18} className="text-gray-400" />}
                        />
                        <Button className="w-full" type="submit" disabled={loading}>
                            {loading ? 'Reset Password' : 'Set New Password'}
                        </Button>
                    </form>
                )}

                <div className="mt-6 text-center">
                    <Link to="/login" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                        Back to Login
                    </Link>
                </div>
            </Card>
        </div>
    )
}
