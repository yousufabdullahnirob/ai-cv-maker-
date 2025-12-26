import React from 'react'

export const ProfessionalTemplate4 = ({ data }) => {
    const { personal } = data

    return (
        <div className="min-h-[297mm] bg-white font-serif text-gray-800 p-12">
            {/* Header */}
            <header className="border-b-2 border-gray-800 pb-6 mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-4xl font-bold uppercase tracking-wide text-gray-900 mb-2">{personal?.fullName || 'Your Name'}</h1>
                    <p className="text-xl italic text-gray-600">{personal?.title || 'Professional Title'}</p>
                </div>
                <div className="text-right text-sm leading-relaxed text-gray-600">
                    {personal?.email && <div>{personal.email}</div>}
                    {personal?.phone && <div>{personal.phone}</div>}
                    {personal?.linkedin && <div>{personal.linkedin}</div>}
                </div>
            </header>

            <div className="grid grid-cols-12 gap-12">
                {/* Left Column (Main) */}
                <div className="col-span-8 space-y-10">
                    {personal?.summary && (
                        <section>
                            <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-1">Professional Profile</h2>
                            <p className="text-gray-700 leading-relaxed text-justify">
                                {personal.summary}
                            </p>
                        </section>
                    )}

                    {data.experience?.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-6 pb-1">Experience</h2>
                            <div className="space-y-8">
                                {data.experience.map((exp, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="text-xl font-bold text-gray-900">{exp.company}</h3>
                                            <span className="text-sm font-semibold text-gray-500 italic">{exp.duration}</span>
                                        </div>
                                        <div className="text-md font-semibold text-gray-600 mb-2">{exp.title}</div>
                                        <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                                            {exp.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Right Column (Sidebar) */}
                <div className="col-span-4 space-y-10">
                    {data.education?.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-6 pb-1">Education</h2>
                            <div className="space-y-6">
                                {data.education.map((edu, i) => (
                                    <div key={i}>
                                        <div className="font-bold text-gray-900">{edu.school}</div>
                                        <div className="text-sm italic text-gray-600 mb-1">{edu.degree}</div>
                                        <div className="text-sm text-gray-500">{edu.year}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.skills?.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-1">Key Skills</h2>
                            <ul className="space-y-2 text-sm text-gray-700">
                                {data.skills.map((skill, i) => (
                                    <li key={i} className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </div>
            </div>
        </div>
    )
}
