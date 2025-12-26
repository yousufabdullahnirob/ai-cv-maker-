import React from 'react'
import { User, Mail, Phone, Linkedin } from 'lucide-react'

export const ProfessionalTemplate7 = ({ data }) => {
    const { personal } = data

    return (
        <div className="min-h-[297mm] bg-white font-sans flex">
            {/* Sidebar */}
            <aside className="w-[30%] bg-slate-800 text-white p-8 flex flex-col items-center text-center">
                {/* Photo */}
                <div className="w-32 h-32 rounded-full overflow-hidden shrink-0 border-4 border-slate-600 mb-8 bg-slate-700">
                    {personal?.photoUrl ? (
                        <img src={personal.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-500">
                            <User size={48} />
                        </div>
                    )}
                </div>

                <div className="w-full space-y-6">
                    <div>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-700 pb-2">Contact</h2>
                        <div className="space-y-4 text-sm text-slate-300">
                            {personal?.email && <div className="break-words">{personal.email}</div>}
                            {personal?.phone && <div>{personal.phone}</div>}
                            {personal?.linkedin && <div className="text-xs break-words opacity-80">{personal.linkedin}</div>}
                        </div>
                    </div>

                    {data.education?.length > 0 && (
                        <div>
                            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-700 pb-2 mt-8">Education</h2>
                            <div className="space-y-5 text-left">
                                {data.education.map((edu, i) => (
                                    <div key={i}>
                                        <div className="font-bold text-white text-sm">{edu.school}</div>
                                        <div className="text-xs text-slate-400">{edu.degree}</div>
                                        <div className="text-xs text-slate-500 mt-1">{edu.year}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {data.skills?.length > 0 && (
                        <div>
                            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-700 pb-2 mt-8">Skills</h2>
                            <div className="flex flex-wrap justify-center gap-2">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-200">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </aside>

            {/* Main Content */}
            <main className="w-[70%] p-12 bg-white text-slate-800">
                <header className="mb-12 border-b-2 border-slate-100 pb-8">
                    <h1 className="text-4xl font-bold text-slate-900 uppercase tracking-tight mb-2">{personal?.fullName || 'Your Name'}</h1>
                    <p className="text-xl text-slate-500 tracking-wide">{personal?.title || 'Professional Title'}</p>
                </header>

                <div className="space-y-10">
                    {personal?.summary && (
                        <section>
                            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-3">
                                <span className="w-1 h-6 bg-slate-800"></span> Profile
                            </h2>
                            <p className="text-slate-600 leading-relaxed">
                                {personal.summary}
                            </p>
                        </section>
                    )}

                    {data.experience?.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wider mb-6 flex items-center gap-3">
                                <span className="w-1 h-6 bg-slate-800"></span> Experience
                            </h2>
                            <div className="space-y-10">
                                {data.experience.map((exp, i) => (
                                    <div key={i} className="group">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="text-xl font-bold text-slate-800">{exp.title}</h3>
                                            <span className="text-sm font-semibold text-slate-500 bg-slate-50 px-2 py-1 rounded">{exp.duration}</span>
                                        </div>
                                        <div className="text-md font-medium text-indigo-600 mb-3">{exp.company}</div>
                                        <p className="text-slate-600 text-sm leading-relaxed border-l-2 border-slate-100 pl-4 group-hover:border-slate-300 transition-colors">
                                            {exp.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </main>
        </div>
    )
}
