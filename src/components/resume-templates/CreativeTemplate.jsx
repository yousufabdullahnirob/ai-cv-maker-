import React from 'react'

export const CreativeTemplate = ({ data }) => {
    const { personal } = data

    return (
        <div className="flex h-full min-h-[297mm] text-gray-800 font-sans">
            {/* Sidebar */}
            <div className="w-1/3 bg-gray-900 text-white p-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold leading-tight mb-4">
                        {personal?.fullName || 'Your Name'}
                    </h1>
                    <p className="text-pink-400 font-medium tracking-wide uppercase text-sm mb-6">
                        {personal?.title || 'Creative Professional'}
                    </p>

                    <div className="space-y-3 text-sm text-gray-300">
                        {personal?.email && <div className="break-all">{personal.email}</div>}
                        {personal?.phone && <div>{personal.phone}</div>}
                        {personal?.linkedin && <div className="break-all">{personal.linkedin}</div>}
                    </div>
                </div>

                {/* Skills - In Sidebar */}
                {data.skills?.length > 0 && (
                    <div className="mb-8">
                        <h3 className="text-pink-400 font-bold uppercase tracking-wider text-sm mb-4">Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.map((skill, i) => (
                                <span key={i} className="bg-gray-800 px-2 py-1 rounded text-xs text-gray-300 border border-gray-700">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Education - In Sidebar */}
                {data.education?.length > 0 && (
                    <div>
                        <h3 className="text-pink-400 font-bold uppercase tracking-wider text-sm mb-4">Education</h3>
                        <div className="space-y-6">
                            {data.education.map((edu, i) => (
                                <div key={i}>
                                    <div className="font-bold text-white">{edu.school}</div>
                                    <div className="text-xs text-gray-400 mb-1">{edu.year}</div>
                                    <div className="text-sm text-gray-300">{edu.degree}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Main Content */}
            <div className="w-2/3 p-8 bg-white">
                {/* Summary */}
                {personal?.summary && (
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-pink-500 inline-block pb-1">Profile</h2>
                        <p className="text-gray-600 leading-relaxed">
                            {personal.summary}
                        </p>
                    </div>
                )}

                {/* Experience */}
                {data.experience?.length > 0 && (
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-pink-500 inline-block pb-1">Experience</h2>
                        <div className="space-y-8">
                            {data.experience.map((exp, i) => (
                                <div key={i} className="relative pl-6 border-l-2 border-gray-200">
                                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-pink-500 border-4 border-white"></div>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="text-xl font-bold text-gray-800">{exp.title}</h3>
                                        <span className="text-sm font-medium text-pink-500">{exp.duration}</span>
                                    </div>
                                    <div className="text-md font-semibold text-gray-600 mb-2">{exp.company}</div>
                                    <p className="text-gray-600 text-sm whitespace-pre-line leading-relaxed">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
