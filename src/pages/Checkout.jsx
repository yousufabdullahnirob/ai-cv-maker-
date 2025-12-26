import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { ShieldCheck, Loader2, CreditCard } from 'lucide-react'
import toast from 'react-hot-toast'

export const Checkout = () => {

    const [searchParams] = useSearchParams()
    const plan = searchParams.get('plan') || 'pro'
    const [loading, setLoading] = useState(false)
    const [couponCode, setCouponCode] = useState('')
    const [discountAmount, setDiscountAmount] = useState(0)

    // BDT Pricing
    const getBasePrice = () => plan === 'ultimate' ? 2500 : 500
    const finalPrice = getBasePrice() - discountAmount

    const handleApplyCoupon = () => {
        if (couponCode.toLowerCase() === 'tech123') {
            if (plan === 'ultimate') {
                setDiscountAmount(1300) // 2500 - 1300 = 1200
                toast.success('Coupon Applied! Price is now ৳1,200')
            } else {
                setDiscountAmount(450) // 500 - 450 = 50
                toast.success('Coupon Applied! Price is now ৳50')
            }
        } else {
            toast.error('Invalid Coupon Code')
            setDiscountAmount(0)
        }
    }

    const priceDisplay = `৳${finalPrice}`

    const handlePayment = async () => {
        setLoading(true)
        try {
            const token = localStorage.getItem('token')
            const res = await fetch('http://localhost:8000/api/payment/nagorik/checkout/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Token ${token}`
                },
                body: JSON.stringify({
                    plan: plan,
                    amount: finalPrice
                })
            })

            const data = await res.json()

            if (res.ok && data.url) {
                // Redirect to Nagorik Pay Gateway
                window.location.href = data.url
            } else {
                toast.error(data.error || "Payment Initiation Failed")
                setLoading(false)
            }
        } catch (err) {
            console.error(err)
            toast.error("Network Error. Please try again.")
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#020617] py-12 px-4 sm:px-6 lg:px-8 font-sans relative overflow-hidden text-slate-200">
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-grid-white/[0.05] z-0 bg-[size:3rem_3rem]"></div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[128px] animate-pulse"></div>

            <div className="max-w-4xl mx-auto relative z-10">
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-display font-bold text-white tracking-tight">Complete Your Payment</h2>
                    <p className="mt-2 text-slate-400">Securely upgrade to <span className="text-emerald-400 font-semibold capitalize">{plan} Plan</span></p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Order Summary - Left Side */}
                    <div className="md:col-span-1 space-y-6">
                        <div className="glass-card p-6 rounded-2xl border-white/10 bg-slate-900/60 backdrop-blur-xl">
                            <h3 className="text-lg font-bold text-white mb-4">Order Summary</h3>
                            <div className="flex justify-between items-center py-4 border-b border-white/10">
                                <div>
                                    <p className="font-medium text-slate-200 capitalize">{plan} Plan</p>
                                    <p className="text-sm text-slate-500">Monthly subscription</p>
                                </div>
                                <span className="font-bold text-white">
                                    ৳{getBasePrice()}
                                </span>
                            </div>

                            {/* Coupon Section */}
                            <div className="py-4">
                                <p className="text-xs font-medium text-slate-400 mb-2">Have a coupon?</p>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Code"
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value)}
                                        className="w-full text-sm p-2 rounded-lg bg-slate-950/50 border border-white/10 text-white placeholder:text-slate-600 focus:border-emerald-500/50 outline-none transition-colors"
                                    />
                                    <button
                                        onClick={handleApplyCoupon}
                                        type="button"
                                        className="bg-slate-800 hover:bg-slate-700 text-white text-xs px-3 py-2 rounded-lg transition-colors border border-white/10"
                                    >
                                        Apply
                                    </button>
                                </div>
                                {discountAmount > 0 && (
                                    <div className="flex justify-between items-center pt-3 text-emerald-400 text-sm font-medium">
                                        <span>Discount</span>
                                        <span>-৳{discountAmount}</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-between items-center pt-4 border-t border-white/10">
                                <span className="font-bold text-white">Total</span>
                                <span className="text-2xl font-bold text-emerald-400 text-glow">
                                    {priceDisplay}
                                </span>
                            </div>
                        </div>

                        <div className="bg-emerald-900/10 border border-emerald-500/20 p-4 rounded-xl flex items-start gap-3">
                            <ShieldCheck className="text-emerald-500 shrink-0 mt-0.5" size={20} />
                            <div>
                                <p className="text-sm font-bold text-emerald-200">Secure Payment</p>
                                <p className="text-xs text-emerald-400/80 mt-1">
                                    Trusted by Nagorik Pay. 100% Secure.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Payment Method - Right Side */}
                    <div className="md:col-span-2">
                        <div className="glass-card p-8 rounded-3xl border-white/10 bg-slate-900/60 backdrop-blur-xl h-full flex flex-col justify-center items-center text-center">

                            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-black/20 border border-white/5">
                                <CreditCard className="text-emerald-400" size={32} />
                            </div>

                            <h3 className="text-2xl font-display font-bold text-white mb-2">Pay via Nagorik Pay</h3>
                            <p className="text-slate-400 max-w-md mb-8">
                                Click the button below to be redirected to our secure payment gateway. We accept bKash, Nagad, Rocket, and Cards.
                            </p>

                            <Button
                                onClick={handlePayment}
                                disabled={loading}
                                className="w-full max-w-sm h-14 text-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold shadow-lg shadow-emerald-500/20 transition-all transform hover:scale-[1.02]"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing...
                                    </>
                                ) : (
                                    "Proceed to Payment"
                                )}
                            </Button>

                            <p className="mt-4 text-xs text-slate-500">
                                You will be redirected to nagorikpay.com to complete your transaction.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
