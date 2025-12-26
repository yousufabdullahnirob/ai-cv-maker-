import React from 'react'
import { User, Mail, Phone, Linkedin } from 'lucide-react'

export const ProfessionalTemplate8 = ({ data }) => {
    const { personal } = data

    return (
        <div className="min-h-[297mm] bg-white text-gray-800 font-serif">
            {/* Header Block */}
            <div className="bg-slate-900 text-white p-12 flex items-start gap-8">
                <div className="w-28 h-28 shrink-0 bg-slate-800 border border-slate-700">
                    {personal?.photoUrl ? (
                        <img src={personal.photoUrl} alt="Profile" className="w-full h-full object-cover grayscale" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-600">
                            <User size={40} />
                        </div>
                    )}
                </div>

                <div className="flex-1 pt-1">
                    <h1 className="text-3xl font-bold uppercase tracking-widest mb-2 font-sans">{personal?.fullName || 'Your Name'}</h1>
                    <p className="text-lg text-slate-400 italic font-serif mb-4">{personal?.title || 'Executive Lead'}</p>

                    <div className="flex flex-wrap gap-6 text-sm text-slate-300 font-sans">
                        {personal?.email && <span className="flex items-center gap-2"><Mail size={12} /> {personal.email}</span>}
                        {personal?.phone && <span className="flex items-center gap-2"><Phone size={12} /> {personal.phone}</span>}
                    </div>
                </div>
            </div>

            <div className="p-12">
                {personal?.summary && (
                    <div className="mb-12 border-b-2 border-slate-900 pb-8">
                        <h2 className="text-xs font-bold font-sans uppercase tracking-widest text-slate-500 mb-4">Executive Profile</h2>
                        <p className="text-lg leading-relaxed text-gray-800 font-serif italic text-justify">
                            "{personal.summary}"
                        </p>
                    </div>
                )}

                <div className="grid grid-cols-12 gap-12">
                    <div className="col-span-8 space-y-10">
                        {data.experience?.length > 0 && (
                            <section>
                                <h2 className="text-xs font-bold font-sans uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                                    Professional History <span className="h-px bg-slate-200 flex-1"></span>
                                </h2>
                                <div className="space-y-8">
                                    {data.experience.map((exp, i) => (
                                        <div key={i}>
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className="text-xl font-bold text-gray-900">{exp.company}</h3>
                                                <span className="text-sm font-sans font-bold text-slate-500">{exp.duration}</span>
                                            </div>
                                            <div className="text-md font-semibold text-slate-600 mb-2 italic">{exp.title}</div>
                                            <p className="text-gray-700 text-sm leading-relaxed">
                                                {exp.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    <div className="col-span-4 space-y-10">
                        {data.education?.length > 0 && (
                            <section>
                                <h2 className="text-xs font-bold font-sans uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                                    Education <span className="h-px bg-slate-200 flex-1"></span>
                                </h2>
                                <div className="space-y-6">
                                    {data.education.map((edu, i) => (
                                        <div key={i}>
                                            <div className="font-bold text-gray-900">{edu.school}</div>
                                            <div className="text-sm italic text-gray-600 mb-1">{edu.degree}</div>
                                            <div className="text-sm text-gray-500 font-sans">{edu.year}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {data.skills?.length > 0 && (
                            <section>
                                <h2 className="text-xs font-bold font-sans uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                                    Core Competencies <span className="h-px bg-slate-200 flex-1"></span>
                                </h2>
                                <div className="grid grid-cols-1 gap-2">
                                    {data.skills.map((skill, i) => (
                                        <span key={i} className="text-sm font-semibold text-gray-700 border-l-2 border-slate-300 pl-3">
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
