import React from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Card } from '../../components/ui/Card'

export const EducationForm = ({ data, updateData }) => {
    const education = data || []

    const addEducation = () => {
        updateData([
            ...education,
            { school: '', degree: '', year: '', description: '' }
        ])
    }

    const removeEducation = (index) => {
        updateData(education.filter((_, i) => i !== index))
    }

    const handleChange = (index, field, value) => {
        const newEdu = [...education]
        newEdu[index] = { ...newEdu[index], [field]: value }
        updateData(newEdu)
    }

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Education</h2>
                <p className="text-gray-500">Add your academic background.</p>
            </div>

            <div className="space-y-4">
                {education.map((edu, index) => (
                    <Card key={index} className="p-6 relative group">
                        <button
                            onClick={() => removeEducation(index)}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                            title="Remove"
                        >
                            <Trash2 size={18} />
                        </button>

                        <Input
                            label="School / University"
                            value={edu.school}
                            onChange={(e) => handleChange(index, 'school', e.target.value)}
                            placeholder="University of Technology"
                            className="mb-4"
                        />

                        <div className="grid md:grid-cols-2 gap-4">
                            <Input
                                label="Degree / Major"
                                value={edu.degree}
                                onChange={(e) => handleChange(index, 'degree', e.target.value)}
                                placeholder="BSc in Computer Science"
                            />
                            <Input
                                label="Graduation Year"
                                value={edu.year}
                                onChange={(e) => handleChange(index, 'year', e.target.value)}
                                placeholder="2024"
                            />
                        </div>
                    </Card>
                ))}

                <Button
                    variant="outline"
                    onClick={addEducation}
                    className="w-full border-dashed border-2 py-6 text-gray-500 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50/50"
                >
                    <Plus className="mr-2 h-5 w-5" /> Add Education
                </Button>
            </div>
        </div>
    )
}
