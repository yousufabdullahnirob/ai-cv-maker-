import React from 'react'
import { User, Mail, Phone, MapPin } from 'lucide-react'

export const ProfessionalTemplate9 = ({ data }) => {
    const { personal } = data

    return (
        <div className="min-h-[297mm] bg-white text-gray-800 font-sans flex flex-col">
            {/* Top Bar with Photo */}
            <header className="bg-sky-900 text-white p-10 flex items-center gap-8">
                <div className="w-36 h-36 rounded-lg bg-sky-800 shadow-xl overflow-hidden shrink-0 border-4 border-white">
                    {personal?.photoUrl ? (
                        <img src={personal.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-sky-400">
                            <User size={48} />
                        </div>
                    )}
                </div>
                <div className="flex-1">
                    <h1 className="text-4xl font-bold mb-1 tracking-tight">{personal?.fullName || 'Your Name'}</h1>
                    <p className="text-xl text-sky-200 font-medium mb-4">{personal?.title || 'Senior Consultant'}</p>

                    <div className="flex gap-6 text-sm text-sky-100">
                        {personal?.email && <span className="flex items-center gap-2"><Mail size={14} /> {personal.email}</span>}
                        {personal?.phone && <span className="flex items-center gap-2"><Phone size={14} /> {personal.phone}</span>}
                    </div>
                </div>
            </header>

            <div className="flex-1 grid grid-cols-12">
                {/* Left Sidebar */}
                <aside className="col-span-4 bg-gray-50 p-10 border-r border-gray-200 space-y-10">
                    {personal?.summary && (
                        <section>
                            <h2 className="text-sm font-bold text-sky-900 uppercase tracking-wider mb-4 border-b-2 border-sky-200 pb-2">Profile</h2>
                            <p className="text-gray-600 text-sm leading-relaxed text-justify">
                                {personal.summary}
                            </p>
                        </section>
                    )}

                    {data.skills?.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold text-sky-900 uppercase tracking-wider mb-4 border-b-2 border-sky-200 pb-2">Expertise</h2>
                            <div className="space-y-2">
                                {data.skills.map((skill, i) => (
                                    <div key={i} className="text-sm font-semibold text-gray-700 bg-white p-2 border border-gray-200 rounded shadow-sm">
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.education?.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold text-sky-900 uppercase tracking-wider mb-4 border-b-2 border-sky-200 pb-2">Education</h2>
                            <div className="space-y-5">
                                {data.education.map((edu, i) => (
                                    <div key={i}>
                                        <div className="font-bold text-gray-900 text-sm">{edu.school}</div>
                                        <div className="text-xs text-sky-700 font-semibold mb-1">{edu.degree}</div>
                                        <div className="text-xs text-gray-500">{edu.year}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </aside>

                {/* Main Content */}
                <main className="col-span-8 p-10 space-y-10">
                    {data.experience?.length > 0 && (
                        <section>
                            <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                                Experience <span className="flex-1 h-1 bg-gray-100"></span>
                            </h2>
                            <div className="space-y-8">
                                {data.experience.map((exp, i) => (
                                    <div key={i} className="group">
                                        <div className="flex items-start gap-4">
                                            <div className="w-2 h-2 rounded-full bg-sky-900 mt-2 shrink-0 group-hover:scale-125 transition-transform"></div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-baseline mb-1">
                                                    <h3 className="text-lg font-bold text-gray-900">{exp.title}</h3>
                                                    <span className="text-sm font-bold text-sky-700">{exp.duration}</span>
                                                </div>
                                                <div className="text-md font-medium text-gray-500 mb-3">{exp.company}</div>
                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    {exp.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </main>
            </div>
        </div>
    )
}
