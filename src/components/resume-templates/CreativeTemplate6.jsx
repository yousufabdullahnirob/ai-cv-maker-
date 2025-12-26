import React from 'react'
import { User, MapPin, Mail, Phone, Linkedin } from 'lucide-react'

export const CreativeTemplate6 = ({ data }) => {
    const { personal } = data

    return (
        <div className="min-h-[297mm] font-sans bg-slate-100 flex flex-col items-center pt-20">
            {/* Floating Profile Card */}
            <div className="bg-white rounded-3xl shadow-2xl w-5/6 max-w-4xl p-8 flex flex-col md:flex-row gap-8 items-center relative z-20 -mb-16">
                <div className="w-48 h-48 rounded-2xl bg-slate-200 overflow-hidden shadow-lg shrink-0">
                    {personal?.photoUrl ? (
                        <img src={personal.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                            <User size={64} />
                        </div>
                    )}
                </div>

                <div className="text-center md:text-left flex-1 space-y-3">
                    <h1 className="text-4xl font-black text-slate-800 tracking-tight">{personal?.fullName || 'Your Name'}</h1>
                    <p className="text-xl text-indigo-500 font-bold uppercase tracking-wide">{personal?.title || 'Job Title'}</p>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-lg mx-auto md:mx-0">
                        {personal?.summary}
                    </p>

                    <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-2">
                        {personal?.email && <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-full text-xs font-semibold text-slate-600 border border-slate-200"><Mail size={12} /> {personal.email}</span>}
                        {personal?.phone && <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-full text-xs font-semibold text-slate-600 border border-slate-200"><Phone size={12} /> {personal.phone}</span>}
                        {personal?.linkedin && <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-full text-xs font-semibold text-slate-600 border border-slate-200"><Linkedin size={12} /> {personal.linkedin}</span>}
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="bg-white w-full min-h-[200mm] flex-1 pt-24 px-12 md:px-20 pb-12 shadow-inner">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Left Col */}
                    <div className="space-y-12">
                        {data.experience?.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-black text-slate-800 mb-8 border-b-4 border-indigo-500 inline-block pb-1">Experience</h2>
                                <div className="space-y-8">
                                    {data.experience.map((exp, i) => (
                                        <div key={i} className="relative pl-6 border-l-2 border-slate-200">
                                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-indigo-500"></div>
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className="text-lg font-bold text-slate-800">{exp.company}</h3>
                                            </div>
                                            <div className="text-sm font-semibold text-indigo-500 mb-2">{exp.title} <span className="text-slate-400 font-normal ml-2">| {exp.duration}</span></div>
                                            <p className="text-slate-600 text-sm leading-relaxed">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Right Col */}
                    <div className="space-y-12">
                        {data.skills?.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-black text-slate-800 mb-8 border-b-4 border-indigo-500 inline-block pb-1">Skills</h2>
                                <div className="grid grid-cols-2 gap-3">
                                    {data.skills.map((skill, i) => (
                                        <div key={i} className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
                                            <span className="text-sm font-medium text-slate-700">{skill}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {data.education?.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-black text-slate-800 mb-8 border-b-4 border-indigo-500 inline-block pb-1">Education</h2>
                                <div className="space-y-6">
                                    {data.education.map((edu, i) => (
                                        <div key={i} className="bg-slate-50 p-4 rounded-lg">
                                            <div className="font-bold text-slate-800">{edu.school}</div>
                                            <div className="text-xs font-bold text-indigo-500 mb-1 uppercase">{edu.year}</div>
                                            <div className="text-sm text-slate-600">{edu.degree}</div>
                                        </div>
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
