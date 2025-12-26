import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { PersonalInfo } from '../components/resume-form/PersonalInfo'
import { SkillsForm } from '../components/resume-form/SkillsForm'
import { ExperienceForm } from '../components/resume-form/ExperienceForm'
import { EducationForm } from '../components/resume-form/EducationForm'
import { TemplateSelection } from '../components/resume-form/TemplateSelection'
import { LivePreview } from '../components/resume-preview/LivePreview'
import { generateResumePDF } from '../utils/pdfGenerator'

import { dummyData } from '../config/dummyData'

export const CreateResume = () => {
    const navigate = useNavigate()
    const [currentStep, setCurrentStep] = useState(1)
    // Initialize with saved data or dummy data
    const [formData, setFormData] = useState(() => {
        const saved = localStorage.getItem('resumeData')
        return saved ? JSON.parse(saved) : dummyData
    })
    const [resumeId, setResumeId] = useState(null)

    const printRef = useRef(null)
    const [isGenerating, setIsGenerating] = useState(false)
    const token = localStorage.getItem('token')

    // Fetch from backend on mount
    // Fetch from backend on mount
    React.useEffect(() => {
        if (!token) return

        const fetchResume = async () => {
            try {
                const response = await fetch('http://localhost:8000/api/resume/', {
                    headers: { 'Authorization': `Token ${token}` }
                })
                if (response.ok) {
                    // Response is now a list
                    const list = await response.json()
                    if (Array.isArray(list) && list.length > 0) {
                        // Load the most recent one (first one)
                        const latestResume = list[0]
                        setResumeId(latestResume.id)
                        if (latestResume.data && Object.keys(latestResume.data).length > 0) {
                            setFormData(latestResume.data)
                            localStorage.setItem('resumeData', JSON.stringify(latestResume.data))
                        }
                    }
                }
            } catch (error) {
                console.error("Failed to fetch resume:", error)
            }
        }
        fetchResume()
    }, [token])

    // Persist data on change (Local + Backend Debounced)
    React.useEffect(() => {
        // Local Sync
        localStorage.setItem('resumeData', JSON.stringify(formData))

        // Backend Sync (Debounced 1s)
        if (!token) return

        const timer = setTimeout(async () => {
            try {
                let url = 'http://localhost:8000/api/resume/'
                let method = 'POST'

                if (resumeId) {
                    url = `http://localhost:8000/api/resume/${resumeId}/`
                    method = 'PUT'
                }

                const response = await fetch(url, {
                    method: method,
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Token ${token}`
                    },
                    body: JSON.stringify({ data: formData })
                })

                if (response.ok) {
                    const savedData = await response.json()
                    if (!resumeId && savedData.id) {
                        setResumeId(savedData.id)
                    }
                } else {
                    if (response.status === 403) {
                        // Limit reached
                        // We should probably alert the user, but this is a debounce save. 
                        // Maybe set an error state?
                        // For now, let's just log it.
                        console.warn("Limit reached or permission denied.")
                    }
                }

            } catch (error) {
                console.error("Failed to save resume:", error)
            }
        }, 2000)

        return () => clearTimeout(timer)
    }, [formData, token])

    // Update helper
    const updateFormData = (section, data) => {
        setFormData(prev => ({
            ...prev,
            [section]: data
        }))
    }

    const steps = [
        { number: 1, title: "Personal Info", component: PersonalInfo, key: 'personalInfo' },
        { number: 2, title: "Skills", component: SkillsForm, key: 'skills' },
        { number: 3, title: "Experience", component: ExperienceForm, key: 'experience' },
        { number: 4, title: "Education", component: EducationForm, key: 'education' },
        { number: 5, title: "Template", component: TemplateSelection, key: 'template' }
    ]

    const CurrentStepComponent = steps[currentStep - 1].component

    const nextStep = async () => {
        if (currentStep < steps.length) {
            setCurrentStep(c => c + 1)
        } else {
            // Generate Resume
            setIsGenerating(true)

            // Check Premium Access
            const selectedTemplateId = formData.template || 'modern'
            // We need to fetch template metadata to check if it's pro
            // Import: import { getTemplate } from '../config/templates' (Need to ensure import)
            const { getTemplate } = await import('../config/templates')
            const template = getTemplate(selectedTemplateId)

            // Use useAuthStore to get the real-time user status (synced by App.jsx)
            const { useAuthStore } = await import('../store/authStore')
            const user = useAuthStore.getState().user

            const isProUser = user?.is_pro === true
            const userPlan = user?.plan || 'free'

            // Logic: Enforce Plan Levels
            let isAllowed = true;
            let requiredPlan = 'Free';

            if (template.isUltimate) {
                if (userPlan !== 'ultimate') {
                    isAllowed = false;
                    requiredPlan = 'Ultimate';
                }
            } else if (template.isPro) {
                if (!isProUser) {
                    isAllowed = false;
                    requiredPlan = 'Pro';
                }
            }

            if (!isAllowed) {
                if (confirm(`This is a ${requiredPlan} Template. You need to upgrade to the ${requiredPlan} plan to download it.\n\nGo to Pricing?`)) {
                    navigate('/pricing')
                }
                setIsGenerating(false)
                return
            }

            try {
                // Short timeout to ensure render
                await new Promise(resolve => setTimeout(resolve, 100))

                if (printRef.current) {
                    const pdfBlobUrl = await generateResumePDF(printRef.current)
                    navigate('/result', { state: { pdfUrl: pdfBlobUrl } })
                } else {
                    throw new Error('Preview element not found')
                }
            } catch (error) {
                console.error('Error submitting form:', error)
                alert('Detailed error: ' + error.message)
            } finally {
                setIsGenerating(false)
            }
        }
    }

    const prevStep = () => {
        if (currentStep > 1) setCurrentStep(c => c - 1)
    }

    return (
        <div className="container mx-auto px-4 py-8 h-[calc(100vh-64px)]">
            <div className="grid lg:grid-cols-2 gap-8 h-full">
                {/* Left Side: Form */}
                <div className="flex flex-col h-full gap-6 overflow-y-auto pr-2 custom-scrollbar">
                    {/* Progress Nav */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {steps.map((step) => (
                            <div
                                key={step.number}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${currentStep === step.number
                                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                                    : currentStep > step.number
                                        ? 'bg-indigo-50 text-indigo-700'
                                        : 'bg-white text-gray-500 border border-gray-100'
                                    }`}
                            >
                                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${currentStep === step.number ? 'bg-white/20' : 'bg-gray-100 text-gray-400'
                                    }`}>
                                    {step.number}
                                </div>
                                {step.title}
                            </div>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3 }}
                            className="flex-1"
                        >
                            <CurrentStepComponent
                                data={formData[steps[currentStep - 1].key]}
                                updateData={(data) => updateFormData(steps[currentStep - 1].key, data)}
                            />
                        </motion.div>
                    </AnimatePresence>

                    <div className="sticky bottom-0 bg-background/80 backdrop-blur-md pt-4 border-t border-gray-100 flex justify-between mt-auto">
                        <Button
                            variant="outline"
                            onClick={prevStep}
                            disabled={currentStep === 1}
                        >
                            <ChevronLeft className="mr-2 h-4 w-4" /> Back
                        </Button>
                        <Button onClick={nextStep} isLoading={isGenerating}>
                            {currentStep === steps.length ? 'Generate Resume' : 'Next Step'}
                            {!isGenerating && <ChevronRight className="ml-2 h-4 w-4" />}
                        </Button>
                    </div>
                </div>

                {/* Right Side: Preview */}
                <div className="hidden lg:block h-full bg-gray-900 rounded-3xl p-6 shadow-2xl shadow-gray-200 overflow-hidden relative">
                    <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
                    <div className="h-full overflow-y-auto custom-scrollbar relative z-10 flex justify-center items-start pt-4">
                        <LivePreview data={formData} />
                    </div>
                </div>
            </div>
            {/* Hidden Print Area */}
            <div style={{ position: 'absolute', top: -10000, left: -10000 }}>
                <div ref={printRef}>
                    <LivePreview data={formData} className="p-12" />
                </div>
            </div>
        </div>
    )
}
