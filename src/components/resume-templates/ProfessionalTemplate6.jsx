import React from 'react'
import { User, Mail, Phone, Linkedin } from 'lucide-react'

export const ProfessionalTemplate6 = ({ data }) => {
    const { personal } = data

    return (
        <div className="min-h-[297mm] bg-white font-sans text-slate-800">
            {/* Header */}
            <header className="bg-slate-50 border-b border-slate-200 p-12 flex items-center gap-8">
                {/* Photo */}
                <div className="w-32 h-32 rounded-lg overflow-hidden shrink-0 border-4 border-white shadow-sm bg-slate-200">
                    {personal?.photoUrl ? (
                        <img src={personal.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                            <User size={48} />
                        </div>
                    )}
                </div>

                <div className="flex-1">
                    <h1 className="text-4xl font-bold text-slate-900 uppercase tracking-tight">{personal?.fullName || 'Your Name'}</h1>
                    <p className="text-xl text-slate-600 font-medium mt-1">{personal?.title || 'Professional Title'}</p>

                    <div className="flex flex-wrap gap-6 mt-4 text-sm text-slate-500 font-medium">
                        {personal?.email && <span className="flex items-center gap-2"><Mail size={14} /> {personal.email}</span>}
                        {personal?.phone && <span className="flex items-center gap-2"><Phone size={14} /> {personal.phone}</span>}
                        {personal?.linkedin && <span className="flex items-center gap-2"><Linkedin size={14} /> {personal.linkedin}</span>}
                    </div>
                </div>
            </header>

            <div className="p-12 grid grid-cols-12 gap-12">
                {/* Left Column (Main) */}
                <div className="col-span-8 space-y-10">
                    {personal?.summary && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4 border-b border-slate-200 pb-2">Profile</h2>
                            <p className="text-slate-700 leading-relaxed text-justify">
                                {personal.summary}
                            </p>
                        </section>
                    )}

                    {data.experience?.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-6 border-b border-slate-200 pb-2">Experience</h2>
                            <div className="space-y-8">
                                {data.experience.map((exp, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="text-xl font-bold text-slate-900">{exp.title}</h3>
                                            <span className="text-sm font-bold text-slate-400">{exp.duration}</span>
                                        </div>
                                        <div className="text-md font-semibold text-slate-600 mb-3">{exp.company}</div>
                                        <p className="text-slate-600 text-sm leading-relaxed">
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
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-6 border-b border-slate-200 pb-2">Education</h2>
                            <div className="space-y-6">
                                {data.education.map((edu, i) => (
                                    <div key={i}>
                                        <div className="font-bold text-slate-900">{edu.school}</div>
                                        <div className="text-sm text-slate-500 mb-1">{edu.degree}</div>
                                        <div className="text-sm font-semibold text-slate-400">{edu.year}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.skills?.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4 border-b border-slate-200 pb-2">Expertise</h2>
                            <div className="flex flex-col gap-2">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="text-sm font-medium text-slate-700 py-1 border-b border-slate-50 last:border-0">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    )
}
