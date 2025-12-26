import React from 'react'

export const CreativeTemplate3 = ({ data }) => {
    const { personal } = data

    return (
        <div className="grid grid-cols-12 min-h-[297mm] font-sans bg-white">
            {/* Left Column - Graphic/Info */}
            <div className="col-span-5 bg-indigo-50 p-10 flex flex-col justify-between border-r-4 border-indigo-200">
                <div className="space-y-8">
                    {/* Initials Circle */}
                    <div className="w-32 h-32 bg-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-indigo-300">
                        <span className="text-5xl font-bold text-white tracking-widest">
                            {personal?.fullName ? personal.fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'ME'}
                        </span>
                    </div>

                    <div className="text-center">
                        <div className="uppercase tracking-widest text-xs font-bold text-indigo-400 mb-2">Contact</div>
                        <div className="space-y-4 text-sm text-indigo-900 font-medium">
                            {personal?.email && <div className="bg-white p-2 rounded shadow-sm">{personal.email}</div>}
                            {personal?.phone && <div className="bg-white p-2 rounded shadow-sm">{personal.phone}</div>}
                            {personal?.linkedin && <div className="bg-white p-2 rounded shadow-sm">{personal.linkedin}</div>}
                        </div>
                    </div>

                    {data.skills?.length > 0 && (
                        <div className="pt-8">
                            <div className="uppercase tracking-widest text-xs font-bold text-indigo-400 mb-4 text-center">Expertise</div>
                            <div className="flex flex-wrap justify-center gap-2">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="px-3 py-1 bg-indigo-200 text-indigo-800 text-xs font-bold rounded-full">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="text-center opacity-20 py-8">
                    <div className="text-6xl font-black text-indigo-900 leading-none rotate-90 origin-center transform translate-y-20">RESUME</div>
                </div>
            </div>

            {/* Right Column - Main Content */}
            <div className="col-span-7 p-10 pt-16">
                <div className="mb-12">
                    <h1 className="text-4xl font-black text-gray-900 leading-tight mb-2">
                        {personal?.fullName || 'Your Name'}
                    </h1>
                    <p className="text-xl text-indigo-600 font-bold uppercase tracking-wide">{personal?.title || 'Creative Role'}</p>
                </div>

                {personal?.summary && (
                    <div className="mb-12">
                        <p className="text-gray-600 leading-relaxed text-md font-medium border-l-4 border-yellow-400 pl-4">
                            {personal.summary}
                        </p>
                    </div>
                )}

                {data.experience?.length > 0 && (
                    <div className="mb-10">
                        <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6">Experience</h2>
                        <div className="space-y-8">
                            {data.experience.map((exp, i) => (
                                <div key={i}>
                                    <div className="flex justify-between items-baseline mb-2">
                                        <h3 className="text-lg font-bold text-gray-900">{exp.title}</h3>
                                        <span className="text-xs font-bold text-gray-400">{exp.duration}</span>
                                    </div>
                                    <div className="text-sm font-bold text-indigo-600 mb-2 uppercase">{exp.company}</div>
                                    <p className="text-gray-500 text-sm">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {data.education?.length > 0 && (
                    <div>
                        <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6">Education</h2>
                        <div className="space-y-4">
                            {data.education.map((edu, i) => (
                                <div key={i} className="flex justify-between items-end border-b border-gray-100 pb-2">
                                    <div>
                                        <div className="font-bold text-gray-900">{edu.school}</div>
                                        <div className="text-sm text-gray-500">{edu.degree}</div>
                                    </div>
                                    <div className="text-xs font-bold text-indigo-400">{edu.year}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
