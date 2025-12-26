import React from 'react'

export const ProfessionalTemplate5 = ({ data }) => {
    const { personal } = data

    return (
        <div className="min-h-[297mm] bg-gray-100 font-sans text-gray-800 p-8 flex flex-col gap-6">
            {/* Boxed Header */}
            <header className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{personal?.fullName || 'Your Name'}</h1>
                    <p className="text-lg text-slate-500 font-medium mt-1">{personal?.title || 'Professional Title'}</p>
                </div>
                <div className="mt-4 md:mt-0 text-right space-y-1 text-sm text-slate-600 font-medium">
                    {personal?.email && <div>{personal.email}</div>}
                    {personal?.phone && <div>{personal.phone}</div>}
                    {personal?.linkedin && <div>{personal.linkedin}</div>}
                </div>
            </header>

            <div className="flex-1 grid grid-cols-3 gap-6">
                {/* Left Sidebar Box */}
                <aside className="col-span-1 space-y-6">
                    {data.skills?.length > 0 && (
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Core Competencies</h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded border border-slate-200">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {data.education?.length > 0 && (
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Education</h2>
                            <div className="space-y-4">
                                {data.education.map((edu, i) => (
                                    <div key={i} className="border-l-2 border-slate-200 pl-3">
                                        <div className="font-bold text-slate-800 text-sm">{edu.school}</div>
                                        <div className="text-xs text-slate-500 mb-1">{edu.year}</div>
                                        <div className="text-xs text-slate-600 font-medium">{edu.degree}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </aside>

                {/* Main Content Box */}
                <main className="col-span-2 space-y-6">
                    {personal?.summary && (
                        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
                            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <span className="w-8 h-1 bg-slate-900"></span> Profile
                            </h2>
                            <p className="text-slate-600 leading-relaxed">
                                {personal.summary}
                            </p>
                        </div>
                    )}

                    {data.experience?.length > 0 && (
                        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
                            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="w-8 h-1 bg-slate-900"></span> Professional Experience
                            </h2>
                            <div className="space-y-8">
                                {data.experience.map((exp, i) => (
                                    <div key={i} className="group">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{exp.title}</h3>
                                                <div className="text-sm font-semibold text-slate-500">{exp.company}</div>
                                            </div>
                                            <span className="text-xs font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">{exp.duration}</span>
                                        </div>
                                        <p className="text-slate-600 text-sm leading-relaxed mt-3">
                                            {exp.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    )
}
