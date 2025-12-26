import React, { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Loader2 } from 'lucide-react'

export const MockGateway = () => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const plan = searchParams.get('plan')
    const trxID = searchParams.get('trxID')
    const amount = searchParams.get('amount')

    useEffect(() => {
        const timer = setTimeout(() => {
            // Redirect to success page mimicking the gateway callback
            navigate(`/payment/success?trxID=${trxID}&plan=${plan}`)
        }, 2000)

        return () => clearTimeout(timer)
    }, [navigate, trxID, plan])

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <Card className="max-w-md w-full p-8 text-center space-y-4 shadow-xl border-pink-100">
                <div className="bg-pink-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Loader2 className="animate-spin h-8 w-8 text-pink-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Nagorik Pay (Sandbox)</h2>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-left">
                    <p className="text-sm text-gray-500">Merchant: <span className="text-gray-900 font-medium">CV Maker AI</span></p>
                    <p className="text-sm text-gray-500">Amount: <span className="text-gray-900 font-medium">৳{amount}</span></p>
                    <p className="text-sm text-gray-500">Transaction ID: <span className="font-mono text-gray-700">{trxID}</span></p>
                </div>
                <p className="text-gray-500 text-sm">Processing your payment securely...</p>
                <div className="text-xs text-gray-400 mt-8 pt-4 border-t border-gray-100">
                    This is a simulated payment gateway for development.
                </div>
            </Card>
        </div>
    )
}
