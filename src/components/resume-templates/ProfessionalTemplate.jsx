import React from 'react'

export const ProfessionalTemplate = ({ data }) => {
    const { personal } = data

    return (
        <div className="p-8 md:p-12 font-serif text-gray-900">
            {/* Header - Centered */}
            <div className="text-center mb-8 pb-6 border-b border-gray-300">
                <h1 className="text-3xl font-bold text-gray-900 mb-2 uppercase tracking-wide">
                    {personal?.fullName || 'Your Name'}
                </h1>
                <p className="text-lg italic text-gray-700 mb-3">{personal?.title || 'Professional Title'}</p>

                <div className="flex justify-center flex-wrap gap-4 text-sm text-gray-600">
                    {personal?.email && <span>{personal.email}</span>}
                    {personal?.phone && <span>| {personal.phone}</span>}
                    {personal?.linkedin && <span>| {personal.linkedin}</span>}
                </div>
            </div>

            {/* Summary */}
            {personal?.summary && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-blue-900 border-b border-blue-900 mb-3">Professional Profile</h2>
                    <p className="text-sm leading-relaxed text-justify">
                        {personal.summary}
                    </p>
                </div>
            )}

            {/* Experience */}
            {data.experience?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-blue-900 border-b border-blue-900 mb-4">Work Experience</h2>
                    <div className="space-y-5">
                        {data.experience.map((exp, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold text-gray-900">{exp.company}</h3>
                                    <span className="text-sm italic text-gray-600">{exp.duration}</span>
                                </div>
                                <div className="text-sm font-semibold text-gray-800 mb-1">{exp.title}</div>
                                <p className="text-sm text-gray-700 whitespace-pre-line">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Education */}
            {data.education?.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-blue-900 border-b border-blue-900 mb-4">Education</h2>
                    <div className="space-y-3">
                        {data.education.map((edu, i) => (
                            <div key={i} className="flex justify-between items-start">
                                <div>
                                    <div className="font-bold text-gray-900">{edu.school}</div>
                                    <div className="text-sm text-gray-700">{edu.degree}</div>
                                </div>
                                <div className="text-sm italic text-gray-600">{edu.year}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Skills */}
            {data.skills?.length > 0 && (
                <div>
                    <h2 className="text-sm font-bold uppercase tracking-widest text-blue-900 border-b border-blue-900 mb-3">Core Competencies</h2>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                        {data.skills.map((skill, i) => (
                            <div key={i} className="flex items-center text-sm text-gray-700">
                                <span className="w-1.5 h-1.5 bg-blue-900 rounded-full mr-2"></span>
                                {skill}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
