import React from 'react'
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react'

export const ModernTemplate2 = ({ data }) => {
    const { personal } = data

    return (
        <div className="p-12 font-sans bg-white text-slate-800">
            {/* Centered Minimal Header */}
            <div className="text-center mb-10">
                <h1 className="text-5xl font-light tracking-tight text-slate-900 mb-4">
                    {personal?.fullName || 'Your Name'}
                </h1>
                <p className="text-xl text-slate-500 uppercase tracking-widest mb-6">{personal?.title || 'Professional Title'}</p>

                <div className="flex justify-center flex-wrap gap-6 text-sm text-slate-500">
                    {personal?.email && <div className="flex items-center gap-1"><Mail size={14} /> {personal.email}</div>}
                    {personal?.phone && <div className="flex items-center gap-1"><Phone size={14} /> {personal.phone}</div>}
                    {personal?.linkedin && <div className="flex items-center gap-1"><Linkedin size={14} /> {personal.linkedin}</div>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                {/* Left Column (Main Content) */}
                <div className="md:col-span-8 space-y-10">
                    {personal?.summary && (
                        <section>
                            <h2 className="text-lg font-medium text-slate-900 mb-4 pb-2 border-b border-slate-100">About Me</h2>
                            <p className="text-slate-600 leading-relaxed text-md">
                                {personal.summary}
                            </p>
                        </section>
                    )}

                    {data.experience?.length > 0 && (
                        <section>
                            <h2 className="text-lg font-medium text-slate-900 mb-6 pb-2 border-b border-slate-100">Experience</h2>
                            <div className="space-y-8">
                                {data.experience.map((exp, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="text-xl font-semibold text-slate-800">{exp.title}</h3>
                                            <span className="text-sm text-slate-500">{exp.duration}</span>
                                        </div>
                                        <div className="text-md text-slate-600 mb-2">{exp.company}</div>
                                        <p className="text-slate-600 text-sm whitespace-pre-line leading-relaxed">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Right Column (Sidebar-ish) */}
                <div className="md:col-span-4 space-y-10">
                    {data.skills?.length > 0 && (
                        <section>
                            <h2 className="text-lg font-medium text-slate-900 mb-4 pb-2 border-b border-slate-100">Skills</h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="px-3 py-1.5 bg-slate-50 rounded-md text-sm text-slate-700">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.education?.length > 0 && (
                        <section>
                            <h2 className="text-lg font-medium text-slate-900 mb-4 pb-2 border-b border-slate-100">Education</h2>
                            <div className="space-y-6">
                                {data.education.map((edu, i) => (
                                    <div key={i}>
                                        <div className="font-semibold text-slate-800">{edu.school}</div>
                                        <div className="text-sm text-slate-500 mb-1">{edu.year}</div>
                                        <div className="text-sm text-slate-600">{edu.degree}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    )
}
