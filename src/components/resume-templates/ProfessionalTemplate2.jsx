import React from 'react'

export const ProfessionalTemplate2 = ({ data }) => {
    const { personal } = data

    return (
        <div className="p-12 font-serif bg-white min-h-[297mm] text-gray-800">
            {/* Header: Name Left, Info Right */}
            <div className="flex justify-between items-end border-b-2 border-gray-800 pb-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold uppercase tracking-wide text-gray-900 leading-none">
                        {personal?.fullName || 'Your Name'}
                    </h1>
                </div>
                <div className="text-right text-sm text-gray-600 space-y-1">
                    {personal?.title && <div className="font-bold text-gray-800 uppercase">{personal.title}</div>}
                    {personal?.phone && <div>{personal.phone}</div>}
                    {personal?.email && <div>{personal.email}</div>}
                    {personal?.linkedin && <div>{personal.linkedin}</div>}
                </div>
            </div>

            <div className="grid grid-cols-12 gap-8">
                <div className="col-span-12">
                    {personal?.summary && (
                        <div className="mb-6">
                            <h2 className="text-sm font-bold uppercase border-b border-gray-400 mb-2 pb-1">Professional Profile</h2>
                            <p className="text-sm text-justify leading-snug">
                                {personal.summary}
                            </p>
                        </div>
                    )}
                </div>

                <div className="col-span-8 pr-4">
                    {data.experience?.length > 0 && (
                        <div className="mb-6">
                            <h2 className="text-sm font-bold uppercase border-b border-gray-400 mb-4 pb-1">Experience</h2>
                            <div className="space-y-6">
                                {data.experience.map((exp, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between items-baseline">
                                            <h3 className="font-bold text-gray-900">{exp.company}</h3>
                                            <span className="text-sm italic">{exp.duration}</span>
                                        </div>
                                        <div className="text-sm font-semibold text-gray-700 italic mb-1">{exp.title}</div>
                                        <p className="text-sm leading-snug">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="col-span-4 pl-4 border-l border-gray-200">
                    {data.education?.length > 0 && (
                        <div className="mb-8">
                            <h2 className="text-sm font-bold uppercase border-b border-gray-400 mb-4 pb-1">Education</h2>
                            <div className="space-y-4">
                                {data.education.map((edu, i) => (
                                    <div key={i}>
                                        <div className="font-bold text-gray-900">{edu.school}</div>
                                        <div className="text-sm text-gray-600 mb-1">{edu.degree}</div>
                                        <div className="text-xs italic text-gray-500">{edu.year}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {data.skills?.length > 0 && (
                        <div>
                            <h2 className="text-sm font-bold uppercase border-b border-gray-400 mb-4 pb-1">Core Skills</h2>
                            <ul className="list-disc list-outside ml-4 text-sm space-y-1">
                                {data.skills.map((skill, i) => (
                                    <li key={i}>{skill}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
