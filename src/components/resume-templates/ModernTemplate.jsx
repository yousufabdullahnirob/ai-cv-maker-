import React from 'react'

export const ModernTemplate = ({ data }) => {
    const { personal } = data

    return (
        <div className="p-8 md:p-12 font-sans">
            {/* Header */}
            <div className="border-b-2 border-gray-900 pb-6 mb-8">
                <h1 className="text-4xl font-bold uppercase tracking-wider text-gray-900 mb-2">
                    {personal?.fullName || 'Your Name'}
                </h1>
                <p className="text-xl text-gray-600 mb-4">{personal?.title || 'Professional Title'}</p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    {personal?.email && <span>{personal.email}</span>}
                    {personal?.phone && <span>• {personal.phone}</span>}
                    {personal?.linkedin && <span>• {personal.linkedin}</span>}
                </div>
            </div>

            {/* Summary */}
            {personal?.summary && (
                <div className="mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-3">Professional Summary</h2>
                    <p className="text-gray-700 leading-relaxed text-sm">
                        {personal.summary}
                    </p>
                </div>
            )}

            {/* Sections */}
            <div className="space-y-8">
                {/* Experience */}
                {data.experience?.length > 0 && (
                    <div>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-4 border-b border-gray-200 pb-2">Experience</h2>
                        <div className="space-y-4">
                            {data.experience.map((exp, i) => (
                                <div key={i}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-gray-900">{exp.title}</h3>
                                        <span className="text-sm text-gray-500">{exp.duration}</span>
                                    </div>
                                    <div className="text-sm font-medium text-gray-700 mb-1">{exp.company}</div>
                                    <p className="text-sm text-gray-600 whitespace-pre-line">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Education */}
                {data.education?.length > 0 && (
                    <div>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-4 border-b border-gray-200 pb-2">Education</h2>
                        <div className="space-y-4">
                            {data.education.map((edu, i) => (
                                <div key={i}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-gray-900">{edu.school}</h3>
                                        <span className="text-sm text-gray-500">{edu.year}</span>
                                    </div>
                                    <div className="text-sm text-gray-600">{edu.degree}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Skills */}
                {data.skills?.length > 0 && (
                    <div>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-4 border-b border-gray-200 pb-2">Skills</h2>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.map((skill, i) => (
                                <span key={i} className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
