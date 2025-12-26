import React from 'react'

export const ModernTemplate3 = ({ data }) => {
    const { personal } = data

    return (
        <div className="bg-white min-h-[297mm] font-sans">
            {/* Bold Header Background */}
            <div className="bg-stone-900 text-white p-12">
                <h1 className="text-5xl font-bold mb-2 tracking-wide">
                    {personal?.fullName || 'Your Name'}
                </h1>
                <p className="text-xl text-stone-300 font-light mb-6">{personal?.title || 'Professional Title'}</p>

                <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-stone-400 font-medium">
                    {personal?.email && <span>{personal.email}</span>}
                    {personal?.phone && <span>{personal.phone}</span>}
                    {personal?.linkedin && <span>{personal.linkedin}</span>}
                </div>
            </div>

            <div className="p-12 pt-10">
                {/* Summary Box */}
                {personal?.summary && (
                    <div className="mb-10 p-6 bg-stone-50 border-l-4 border-stone-800">
                        <p className="text-stone-700 italic leading-relaxed text-md">
                            "{personal.summary}"
                        </p>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-12">
                    {/* Experience */}
                    {data.experience?.length > 0 && (
                        <section>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-10 w-10 bg-stone-900 text-white flex items-center justify-center font-bold text-lg rounded-full">Ex</div>
                                <h2 className="text-2xl font-bold text-stone-900 uppercase tracking-wider">Experience</h2>
                            </div>

                            <div className="border-l-2 border-stone-200 ml-5 space-y-10 pl-8 pb-4">
                                {data.experience.map((exp, i) => (
                                    <div key={i} className="relative">
                                        <div className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full bg-stone-400 ring-4 ring-white"></div>
                                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
                                            <h3 className="text-xl font-bold text-stone-800">{exp.title}</h3>
                                            <span className="text-sm font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded">{exp.duration}</span>
                                        </div>
                                        <div className="text-lg font-medium text-stone-600 mb-3">{exp.company}</div>
                                        <p className="text-stone-600 text-sm whitespace-pre-line leading-relaxed max-w-3xl">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Education */}
                        {data.education?.length > 0 && (
                            <section>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="h-10 w-10 bg-stone-900 text-white flex items-center justify-center font-bold text-lg rounded-full">Ed</div>
                                    <h2 className="text-2xl font-bold text-stone-900 uppercase tracking-wider">Education</h2>
                                </div>
                                <div className="space-y-6 ml-14">
                                    {data.education.map((edu, i) => (
                                        <div key={i} className="bg-stone-50 p-4 rounded-lg">
                                            <div className="font-bold text-stone-900 text-lg">{edu.school}</div>
                                            <div className="text-sm text-stone-500 mb-1 uppercase tracking-wider font-semibold">{edu.year}</div>
                                            <div className="text-stone-700">{edu.degree}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Skills */}
                        {data.skills?.length > 0 && (
                            <section>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="h-10 w-10 bg-stone-900 text-white flex items-center justify-center font-bold text-lg rounded-full">Sk</div>
                                    <h2 className="text-2xl font-bold text-stone-900 uppercase tracking-wider">Skills</h2>
                                </div>
                                <div className="flex flex-wrap gap-2 ml-14">
                                    {data.skills.map((skill, i) => (
                                        <span key={i} className="px-4 py-2 bg-stone-800 text-white rounded-full text-sm font-medium shadow-sm">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
