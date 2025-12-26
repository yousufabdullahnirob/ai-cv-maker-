import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { CheckCircle, Loader2, XCircle } from 'lucide-react'

export const PaymentSuccess = () => {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()

    // Params for Verification
    const trxID = searchParams.get('trxID')
    const plan = searchParams.get('plan')

    const [status, setStatus] = useState('loading') // loading, success, error

    useEffect(() => {
        const verifyPayment = async () => {
            if (!trxID) {
                console.error("Missing TRX ID in URL parameters");
                setStatus('error')
                return
            }

            console.log("Verifying Payment with:", { trxID, plan });

            try {
                const token = localStorage.getItem('token')
                // Call our Verify API
                const response = await fetch('http://localhost:8000/api/payment/nagorik/success/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Token ${token}`
                    },
                    body: JSON.stringify({ trxID: trxID, plan: plan }),
                })

                console.log("Verification Response Status:", response.status);

                if (response.ok) {
                    setStatus('success')
                    localStorage.setItem('is_pro', 'true')
                    localStorage.setItem('plan', plan)
                    setTimeout(() => navigate('/create'), 3000)
                } else {
                    const errData = await response.json();
                    console.error("Verification Failed:", errData);
                    setStatus('error')
                }
            } catch (error) {
                console.error("Verification Network Error:", error)
                setStatus('error')
            }
        }

        verifyPayment()
    }, [trxID, plan, navigate])

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <Card className="max-w-md w-full p-8 text-center space-y-4">
                {status === 'loading' && (
                    <>
                        <Loader2 className="animate-spin h-12 w-12 text-blue-600 mx-auto" />
                        <h2 className="text-xl font-semibold">Verifying Payment...</h2>
                        <p className="text-gray-500">Checking your transaction with Nagorik Pay.</p>
                    </>
                )}
                {status === 'success' && (
                    <>
                        <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
                        <h2 className="text-2xl font-bold text-gray-900">Payment Successful!</h2>
                        <p className="text-gray-600">Your transaction has been confirmed.</p>
                        <p className="text-sm text-gray-400">Redirecting to builder...</p>
                    </>
                )}
                {status === 'error' && (
                    <>
                        <XCircle className="h-16 w-16 text-red-500 mx-auto" />
                        <h2 className="text-xl font-bold text-gray-900">Verification Failed</h2>
                        <p className="text-gray-600">We couldn't verify your payment instantly.</p>
                        <p className="text-sm text-gray-500">If money was deducted, please contact support with TRX ID: {trxID}</p>
                        <button onClick={() => navigate('/checkout')} className="text-blue-600 hover:underline mt-2">
                            Return to Checkout
                        </button>
                    </>
                )}
            </Card>
        </div>
    )
}
