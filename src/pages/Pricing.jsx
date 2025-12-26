import React from 'react'
import { Check, X } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Link } from 'react-router-dom'

const PricingTier = ({ title, price, description, features, recommended, ctaText, ctaLink, isCurrent }) => (
    <Card className={`flex flex-col p-6 h-full ${recommended ? 'border-primary-500 shadow-xl scale-105 relative' : 'border-gray-200 shadow-md'} ${isCurrent ? 'ring-2 ring-indigo-500 bg-indigo-50' : ''}`}>
        {recommended && (
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-primary-600 to-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                Most Popular
            </div>
        )}
        {isCurrent && (
            <div className="absolute top-4 right-4 bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-xs font-bold uppercase">
                Current
            </div>
        )}
        <div className="mb-4">
            <h3 className="text-xl font-bold text-gray-900">{title}</h3>
            <p className="text-gray-500 text-sm mt-1">{description}</p>
        </div>
        <div className="mb-6">
            <span className="text-4xl font-extrabold text-gray-900">{price}</span>
            {price !== 'Free' && <span className="text-gray-500">/month</span>}
        </div>
        <ul className="space-y-3 mb-8 flex-1">
            {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3 text-sm">
                    {feature.included ? (
                        <Check className="text-green-500 shrink-0" size={18} />
                    ) : (
                        <X className="text-gray-300 shrink-0" size={18} />
                    )}
                    <span className={feature.included ? 'text-gray-700' : 'text-gray-400'}>
                        {feature.text}
                    </span>
                </li>
            ))}
        </ul>
        <Link to={ctaLink} className="w-full">
            <Button
                variant={recommended ? 'primary' : 'outline'}
                className={`w-full justify-center ${isCurrent ? 'bg-indigo-100 text-indigo-700 border-indigo-200 hover:bg-indigo-200' : ''}`}
                disabled={isCurrent}
            >
                {ctaText}
            </Button>
        </Link>
    </Card>
)

export const Pricing = () => {
    // Currency detection logic
    // Removed unused logic

    const getPrice = (usdPrice) => {
        if (usdPrice === 'Free') return 'Free';
        // For Nagorik Pay (Bangladesh Focused)
        if (usdPrice === '$9.99') return '৳500';
        if (usdPrice === '$29.99') return '৳2,500';
        return usdPrice;
    }

    const plans = [
        {
            title: 'Free',
            price: 'Free',
            description: 'Perfect for trying out our CV builder.',
            features: [
                { text: 'Create 2 Resumes', included: true },
                { text: 'Access 2 Templates', included: true },
                { text: 'Export to PDF (Watermarked)', included: true },
                { text: 'AI Content Suggestions', included: false },
                { text: 'Priority Support', included: false },
                { text: 'Lifetime Access', included: false },
            ],
            recommended: false,
            ctaText: 'Get Started',
            ctaLink: '/create',
        },
        {
            title: 'Pro',
            price: getPrice('$9.99'),
            description: 'Everything you need to land your dream job.',
            features: [
                { text: 'Unlimited Resumes', included: true },
                { text: 'Access All Premium Templates', included: true },
                { text: 'Export to PDF (No Watermark)', included: true },
                { text: 'Advanced AI Suggestions', included: true },
                { text: 'Cover Letter Generator', included: true },
                { text: 'Lifetime Access', included: false },
            ],
            recommended: true,
            ctaText: 'Upgrade to Pro',
            ctaLink: '/checkout?plan=pro',
        },
        {
            title: 'Ultimate',
            price: getPrice('$29.99'),
            description: 'Maximize your career potential with full access.',
            features: [
                { text: 'All Pro Features', included: true },
                { text: 'AI Job-specific CV Tailoring', included: true },
                { text: 'Portfolio Builder', included: true },
                { text: 'Interview Q&A Suggestions', included: true },
                { text: 'Priority & Live Support', included: true },
                { text: 'Lifetime Access', included: true },
            ],
            recommended: false,
            ctaText: 'Get Ultimate',
            ctaLink: '/checkout?plan=ultimate',
        },
    ]

    return (
        <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
                        Simple, transparent pricing
                    </h1>
                    <p className="mt-4 max-w-xl mx-auto text-xl text-gray-500">
                        Choose the plan that fits your career goals. No hidden fees. Cancel anytime.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3 max-w-7xl mx-auto">
                    {plans.map((plan, index) => (
                        <PricingTier key={index} {...plan} />
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-gray-600">
                        Have questions? <a href="#" className="font-semibold text-primary-600 hover:text-primary-500">Check out our FAQ</a> or <a href="#" className="font-semibold text-primary-600 hover:text-primary-500">contact our support team</a>.
                    </p>
                </div>
            </div>
        </div>
    )
}
