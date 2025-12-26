import React from 'react'

export const CreativeTemplate2 = ({ data }) => {
    const { personal } = data

    return (
        <div className="bg-gray-900 text-gray-300 min-h-[297mm] p-10 font-sans border-t-8 border-cyan-500">
            {/* Header */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-16">
                <div>
                    <h1 className="text-5xl font-black text-white tracking-tight mb-2 uppercase">
                        {personal?.fullName || 'Your Name'}
                    </h1>
                    <p className="text-xl text-cyan-400 font-medium">{personal?.title || 'Creative Professional'}</p>
                </div>
                <div className="text-right text-sm space-y-1 text-gray-400 border-l border-gray-700 pl-6">
                    {personal?.email && <div className="font-mono text-cyan-500">{personal.email}</div>}
                    {personal?.phone && <div>{personal.phone}</div>}
                    {personal?.linkedin && <div>{personal.linkedin}</div>}
                </div>
            </div>

            {/* Content */}
            <div className="grid grid-cols-12 gap-8">
                {/* Main */}
                <div className="col-span-8 space-y-12">
                    {personal?.summary && (
                        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 relative">
                            <div className="absolute top-0 right-0 p-2 opacity-10 text-6xl font-serif">"</div>
                            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Profile</h2>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                {personal.summary}
                            </p>
                        </div>
                    )}

                    {data.experience?.length > 0 && (
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <span className="w-8 h-1 bg-cyan-500"></span> Experience
                            </h2>
                            <div className="space-y-10 pl-4 border-l-2 border-dashed border-gray-800">
                                {data.experience.map((exp, i) => (
                                    <div key={i} className="relative pl-8">
                                        <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-gray-900 border-2 border-cyan-500"></div>
                                        <div className="flex justify-between items-baseline mb-2">
                                            <h3 className="text-xl font-bold text-white leading-none">{exp.title}</h3>
                                            <span className="text-xs font-bold text-gray-900 bg-cyan-500 px-2 py-1 rounded">{exp.duration}</span>
                                        </div>
                                        <div className="text-md font-medium text-cyan-400 mb-3">{exp.company}</div>
                                        <p className="text-gray-400 text-sm whitespace-pre-line leading-relaxed">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="col-span-4 space-y-12 pl-4">
                    {data.skills?.length > 0 && (
                        <div>
                            <h2 className="text-lg font-bold text-white mb-6 border-b border-gray-700 pb-2">Skills</h2>
                            <div className="flex flex-col gap-2">
                                {data.skills.map((skill, i) => (
                                    <div key={i} className="flex justify-between items-center group">
                                        <span className="text-sm font-medium text-gray-300 group-hover:text-cyan-400 transition-colors">{skill}</span>
                                        <div className="w-16 h-1 bg-gray-800 rounded overflow-hidden">
                                            <div className="h-full bg-cyan-600 w-3/4"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {data.education?.length > 0 && (
                        <div>
                            <h2 className="text-lg font-bold text-white mb-6 border-b border-gray-700 pb-2">Education</h2>
                            <div className="space-y-6">
                                {data.education.map((edu, i) => (
                                    <div key={i}>
                                        <div className="font-bold text-white">{edu.school}</div>
                                        <div className="text-xs text-cyan-500 mb-1">{edu.year}</div>
                                        <div className="text-sm text-gray-400">{edu.degree}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
