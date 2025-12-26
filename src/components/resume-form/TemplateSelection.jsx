import React from 'react'
import { Check, Lock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import { cn } from '../../lib/utils'
import { templates } from '../../config/templates'
import { dummyData } from '../../config/dummyData'

export const TemplateSelection = ({ data, updateData }) => {
    const navigate = useNavigate()
    const [selectedCategory, setSelectedCategory] = React.useState('modern')
    const selectedTemplate = data || 'modern'

    const isPro = localStorage.getItem('is_pro') === 'true'
    const plan = localStorage.getItem('plan') || 'free'

    const categories = [
        { id: 'modern', label: 'Modern' },
        { id: 'creative', label: 'Creative' },
        { id: 'professional', label: 'Professional' },
        { id: 'ultimate', label: 'Ultimate' }
    ]

    const filteredTemplates = templates.filter(t => {
        if (selectedCategory === 'ultimate') {
            if (!t.isUltimate) return false
        } else {
            if (t.category !== selectedCategory) return false
        }

        // Removed plan-based filtering to show all templates with locks
        return true
    })

    const handleTemplateSelect = (template) => {
        let isLocked = false
        if (plan === 'free') {
            if (template.isPro || template.isUltimate) isLocked = true
        } else if (plan === 'pro') {
            if (template.isUltimate) isLocked = true
        }

        if (isLocked) {
            let msg = "This is a Premium template."
            if (template.isUltimate) msg = "This is an Ultimate template. Please upgrade to Ultimate plan."
            else msg = "This is a Pro template. Please upgrade."

            if (confirm(msg + " Go to Pricing?")) {
                navigate('/pricing')
            }
            return
        }
        updateData(template.id)
    }

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Choose a Template</h2>
                <p className="text-gray-500">Select a design that fits your style. ({templates.length} available)</p>
            </div>

            {/* Category Tabs */}
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                {categories.map(cat => (
                    <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={cn(
                            "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                            selectedCategory === cat.id
                                ? "bg-white text-indigo-600 shadow-sm"
                                : "text-gray-500 hover:text-gray-700 hover:bg-gray-200/50"
                        )}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredTemplates.map((template) => {
                    const TemplateComponent = template.component
                    let isLocked = false
                    if (plan === 'free') {
                        if (template.isPro || template.isUltimate) isLocked = true
                    } else if (plan === 'pro') {
                        if (template.isUltimate) isLocked = true
                    }

                    return (
                        <Card
                            key={template.id}
                            className={cn(
                                "cursor-pointer relative overflow-hidden transition-all duration-300 group",
                                selectedTemplate === template.id
                                    ? 'ring-2 ring-indigo-600 shadow-xl scale-[1.02]'
                                    : 'hover:shadow-2xl hover:-translate-y-1'
                            )}
                            onClick={() => handleTemplateSelect(template)}
                        >
                            {/* Live Thumbnail */}
                            <div className="aspect-[210/297] bg-gray-50 relative overflow-hidden select-none">
                                <div className="origin-top-left transform scale-[0.22] w-[210mm] min-h-[297mm] pointer-events-none">
                                    <TemplateComponent data={dummyData} />
                                </div>
                                {/* Overlay to prevent interaction and add hover effect */}
                                <div className={cn(
                                    "absolute inset-0 transition-opacity duration-300",
                                    selectedTemplate === template.id ? 'bg-indigo-900/0' : 'bg-white/10 group-hover:bg-transparent',
                                    isLocked && "bg-gray-900/40 backdrop-blur-[1px] flex items-center justify-center"
                                )}>
                                    {isLocked && (
                                        <div className="bg-white/90 p-3 rounded-full shadow-lg">
                                            <Lock className="w-6 h-6 text-gray-700" />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="p-4 border-t border-gray-100 bg-white absolute bottom-0 w-full backdrop-blur-sm bg-white/90">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="block font-bold text-gray-900">{template.name}</span>
                                            {template.isPro && (
                                                <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">
                                                    PRO
                                                </span>
                                            )}
                                        </div>
                                        <span className="text-xs text-gray-500 font-medium">{template.description}</span>
                                    </div>
                                    {selectedTemplate === template.id && (
                                        <div className="h-6 w-6 bg-indigo-600 rounded-full flex items-center justify-center text-white shrink-0 shadow-lg">
                                            <Check size={14} strokeWidth={3} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
