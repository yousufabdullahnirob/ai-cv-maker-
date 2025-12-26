import React from 'react'
import { Link, Mail, Phone, ExternalLink, MapPin } from 'lucide-react'

export const ModernTemplate4 = ({ data }) => {
    const { personal } = data

    return (
        <div className="min-h-[297mm] bg-white text-gray-800 font-sans p-10">
            {/* Header */}
            <header className="flex items-center gap-10 border-b-2 border-gray-100 pb-10 mb-10">
                <div className="w-32 h-32 rounded-full overflow-hidden shrink-0 border-2 border-gray-100 p-1">
                    {personal?.photoUrl ? (
                        <img src={personal.photoUrl} alt="Profile" className="w-full h-full object-cover rounded-full" />
                    ) : (
                        <div className="w-full h-full bg-gray-50 flex items-center justify-center text-gray-300 rounded-full">
                            <span className="text-2xl font-bold">{personal?.fullName?.charAt(0) || 'U'}</span>
                        </div>
                    )}
                </div>

                <div className="flex-1">
                    <h1 className="text-4xl font-light text-gray-900 mb-2 tracking-wide">{personal?.fullName || 'Your Name'}</h1>
                    <p className="text-xl text-indigo-500 font-medium tracking-widest uppercase text-xs mb-4">{personal?.title || 'Professional Title'}</p>

                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500">
                        {personal?.email && <span className="flex items-center gap-1.5"><Mail size={14} className="text-gray-400" /> {personal.email}</span>}
                        {personal?.phone && <span className="flex items-center gap-1.5"><Phone size={14} className="text-gray-400" /> {personal.phone}</span>}
                        {personal?.linkedin && <span className="flex items-center gap-1.5"><ExternalLink size={14} className="text-gray-400" /> {personal.linkedin}</span>}
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-10">
                {/* Main Content */}
                <main className="col-span-8 space-y-10">
                    {personal?.summary && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">About</h2>
                            <p className="text-gray-600 leading-relaxed font-light text-lg">
                                {personal.summary}
                            </p>
                        </section>
                    )}

                    {data.experience?.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Experience</h2>
                            <div className="space-y-10 relative border-l border-gray-100 ml-1.5 pl-6">
                                {data.experience.map((exp, i) => (
                                    <div key={i} className="relative">
                                        <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-white"></div>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="text-xl font-medium text-gray-900">{exp.title}</h3>
                                            <span className="text-xs font-bold text-gray-400 uppercase">{exp.duration}</span>
                                        </div>
                                        <div className="text-md text-indigo-500 mb-3 font-medium">{exp.company}</div>
                                        <p className="text-gray-500 text-sm leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </main>

                {/* Sidebar */}
                <aside className="col-span-4 space-y-10">
                    {data.skills?.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Skills</h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="px-3 py-1 bg-gray-50 text-gray-600 text-sm rounded-md border border-gray-100">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.education?.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Education</h2>
                            <div className="space-y-6">
                                {data.education.map((edu, i) => (
                                    <div key={i}>
                                        <div className="font-medium text-gray-900">{edu.school}</div>
                                        <div className="text-sm text-gray-500 mt-1">{edu.degree}</div>
                                        <div className="text-xs text-gray-400 mt-1">{edu.year}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </aside>
            </div>
        </div>
    )
}
