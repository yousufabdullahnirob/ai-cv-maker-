import React from 'react'

export const ProfessionalTemplate3 = ({ data }) => {
    const { personal } = data

    return (
        <div className="p-16 font-serif bg-slate-50 min-h-[297mm] text-slate-800 border-x-8 border-slate-800">
            {/* Header */}
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-slate-900 mb-2 uppercase tracking-widest border-b-2 border-slate-900 inline-block pb-2">
                    {personal?.fullName || 'Your Name'}
                </h1>
                <div className="mt-4 text-sm text-slate-600 font-medium uppercase tracking-wide flex justify-center divide-x divide-slate-400">
                    {personal?.title && <span className="px-3">{personal.title}</span>}
                    {personal?.email && <span className="px-3">{personal.email}</span>}
                    {personal?.phone && <span className="px-3">{personal.phone}</span>}
                    {personal?.linkedin && <span className="px-3">{personal.linkedin}</span>}
                </div>
            </div>

            {/* Summary */}
            {personal?.summary && (
                <div className="mb-10 text-center max-w-2xl mx-auto">
                    <p className="text-md leading-relaxed italic text-slate-700">
                        {personal.summary}
                    </p>
                </div>
            )}

            {/* Experience */}
            {data.experience?.length > 0 && (
                <div className="mb-10">
                    <h2 className="text-center text-lg font-bold uppercase tracking-widest text-slate-900 mb-8 flex items-center justify-center">
                        <span className="w-12 h-px bg-slate-400 mr-4"></span>
                        Experience
                        <span className="w-12 h-px bg-slate-400 ml-4"></span>
                    </h2>
                    <div className="space-y-8">
                        {data.experience.map((exp, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-center mb-2">
                                    <h3 className="text-lg font-bold text-slate-800">{exp.company}</h3>
                                    <span className="text-sm font-bold bg-slate-200 px-2 py-1 rounde">{exp.duration}</span>
                                </div>
                                <div className="flex justify-between items-center mb-2">
                                    <div className="text-md font-semibold text-slate-700 italic">{exp.title}</div>
                                </div>
                                <p className="text-sm text-slate-600 leading-relaxed text-justify">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-2 gap-12 mt-12 pt-8 border-t border-slate-300">
                {/* Education */}
                {data.education?.length > 0 && (
                    <div>
                        <h2 className="text-md font-bold uppercase tracking-widest text-slate-900 mb-6">Education</h2>
                        <div className="space-y-6">
                            {data.education.map((edu, i) => (
                                <div key={i}>
                                    <div className="font-bold text-slate-800">{edu.school}</div>
                                    <div className="text-sm text-slate-600">{edu.degree}</div>
                                    <div className="text-xs text-slate-500 mt-1 uppercase">{edu.year}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Skills */}
                {data.skills?.length > 0 && (
                    <div>
                        <h2 className="text-md font-bold uppercase tracking-widest text-slate-900 mb-6">Expertise</h2>
                        <div className="flex flex-wrap gap-x-6 gap-y-2">
                            {data.skills.map((skill, i) => (
                                <div key={i} className="flex items-center text-sm text-slate-700">
                                    <span className="w-1.5 h-1.5 bg-slate-400 mr-2 transform rotate-45"></span>
                                    {skill}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
