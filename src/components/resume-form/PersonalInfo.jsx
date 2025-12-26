import React from 'react'
import { Upload, X, Image } from 'lucide-react'
import { Input } from '../../components/ui/Input'
import { Card } from '../../components/ui/Card'

export const PersonalInfo = ({ data, updateData }) => {
    const handleChange = (e) => {
        const { name, value } = e.target
        updateData({ ...data, [name]: value })
    }

    const handleImageUpload = (e) => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                updateData({ ...data, photoUrl: reader.result })
            }
            reader.readAsDataURL(file)
        }
    }

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
                <p className="text-gray-500">Let's start with the basics for your header.</p>
            </div>

            <Card className="p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                    <Input
                        label="First Name"
                        name="firstName"
                        value={data.firstName || ''}
                        onChange={handleChange}
                        placeholder="John"
                        autoFocus
                    />
                    <Input
                        label="Last Name"
                        name="lastName"
                        value={data.lastName || ''}
                        onChange={handleChange}
                        placeholder="Doe"
                    />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    <Input
                        label="Job Title"
                        name="jobTitle"
                        value={data.jobTitle || ''}
                        onChange={handleChange}
                        placeholder="e.g. Senior Software Engineer"
                    />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        value={data.email || ''}
                        onChange={handleChange}
                        placeholder="john@example.com"
                    />
                    <Input
                        label="Phone Number"
                        name="phone"
                        value={data.phone || ''}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                    />
                </div>

                <Input
                    label="LinkedIn / Portfolio URL"
                    name="linkedin"
                    value={data.linkedin || ''}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/john..."
                />

                <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 ml-1">Profile Photo (Optional)</label>
                    <div className="flex items-center gap-4">
                        {data.photoUrl ? (
                            <div className="relative group">
                                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-indigo-100 shadow-sm">
                                    <img
                                        src={data.photoUrl}
                                        alt="Preview"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <button
                                    onClick={() => updateData({ ...data, photoUrl: '' })}
                                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-600"
                                    title="Remove photo"
                                >
                                    <X size={12} />
                                </button>
                            </div>
                        ) : (
                            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 border border-gray-200 border-dashed">
                                <Image size={24} />
                            </div>
                        )}

                        <div>
                            <input
                                type="file"
                                id="photo-upload"
                                className="hidden"
                                accept="image/*"
                                onChange={handleImageUpload}
                            />
                            <label
                                htmlFor="photo-upload"
                                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all cursor-pointer shadow-sm group"
                            >
                                <Upload size={14} className="text-gray-400 group-hover:text-indigo-500 transition-colors" />
                                <span>Upload Photo</span>
                            </label>
                            <p className="text-xs text-gray-400 mt-1.5 ml-1">Supported: JPG, PNG, WEBP</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 ml-1">Professional Summary</label>
                    <textarea
                        name="summary"
                        value={data.summary || ''}
                        onChange={handleChange}
                        rows={4}
                        className="flex w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 hover:border-gray-300 transition-all resize-none shadow-sm"
                        placeholder="Briefly describe your experience and what you bring to the table..."
                    />
                </div>
            </Card>
        </div>
    )
}
