import React from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Card } from '../../components/ui/Card'

export const ExperienceForm = ({ data, updateData }) => {
    const experiences = data || []

    const addExperience = () => {
        updateData([
            ...experiences,
            { title: '', company: '', duration: '', description: '' }
        ])
    }

    const removeExperience = (index) => {
        updateData(experiences.filter((_, i) => i !== index))
    }

    const handleChange = (index, field, value) => {
        const newExperiences = [...experiences]
        newExperiences[index] = { ...newExperiences[index], [field]: value }
        updateData(newExperiences)
    }

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Work Experience</h2>
                <p className="text-gray-500">Add your previous job details. Start with the most recent.</p>
            </div>

            <div className="space-y-4">
                {experiences.map((exp, index) => (
                    <Card key={index} className="p-6 relative group">
                        <button
                            onClick={() => removeExperience(index)}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                            title="Remove"
                        >
                            <Trash2 size={18} />
                        </button>

                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                            <Input
                                label="Job Title"
                                value={exp.title}
                                onChange={(e) => handleChange(index, 'title', e.target.value)}
                                placeholder="Software Engineer"
                            />
                            <Input
                                label="Company Name"
                                value={exp.company}
                                onChange={(e) => handleChange(index, 'company', e.target.value)}
                                placeholder="Acme Corp"
                            />
                        </div>

                        <Input
                            label="Duration"
                            value={exp.duration}
                            onChange={(e) => handleChange(index, 'duration', e.target.value)}
                            placeholder="Jan 2022 - Present"
                            className="mb-4"
                        />

                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700 ml-1">Description</label>
                            <textarea
                                value={exp.description}
                                onChange={(e) => handleChange(index, 'description', e.target.value)}
                                rows={4}
                                className="flex w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 hover:border-gray-300 transition-all resize-none shadow-sm"
                                placeholder="• Developed key features..."
                            />
                        </div>
                    </Card>
                ))}

                <Button
                    variant="outline"
                    onClick={addExperience}
                    className="w-full border-dashed border-2 py-6 text-gray-500 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50/50"
                >
                    <Plus className="mr-2 h-5 w-5" /> Add Experience
                </Button>
            </div>
        </div>
    )
}
