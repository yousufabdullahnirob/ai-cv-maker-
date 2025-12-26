import React from 'react'
import { User, Mail, Phone, Linkedin } from 'lucide-react'

export const CreativeTemplate5 = ({ data }) => {
    const { personal } = data

    return (
        <div className="min-h-[297mm] font-sans bg-white text-gray-800 relative">
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-violet-600 to-indigo-600 h-64 w-full absolute top-0 left-0 z-0"></div>

            <div className="relative z-10 p-12 pt-20">
                <div className="bg-white rounded-xl shadow-2xl p-8 mb-12 flex flex-row gap-8 items-center">
                    {/* Photo Box */}
                    <div className="w-32 h-32 bg-gray-200 rounded-lg overflow-hidden shrink-0 shadow-md ring-4 ring-white">
                        {personal?.photoUrl ? (
                            <img src={personal.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">
                                <User size={48} />
                            </div>
                        )}
                    </div>

                    <div className="flex-1">
                        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{personal?.fullName || 'Your Name'}</h1>
                        <p className="text-xl text-indigo-600 font-medium mb-4">{personal?.title || 'Creative Professional'}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                            {personal?.email && <span className="flex items-center gap-1"><Mail size={14} /> {personal.email}</span>}
                            {personal?.phone && <span className="flex items-center gap-1"><Phone size={14} /> {personal.phone}</span>}
                            {personal?.linkedin && <span className="flex items-center gap-1"><Linkedin size={14} /> {personal.linkedin}</span>}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-10">
                    <div className="col-span-8 space-y-10">
                        {personal?.summary && (
                            <section>
                                <h2 className="text-xl font-bold text-gray-900 border-b-2 border-indigo-100 pb-2 mb-4">About Me</h2>
                                <p className="text-gray-600 leading-relaxed text-lg font-light">
                                    {personal.summary}
                                </p>
                            </section>
                        )}

                        {data.experience?.length > 0 && (
                            <section>
                                <h2 className="text-xl font-bold text-gray-900 border-b-2 border-indigo-100 pb-2 mb-6">Work Experience</h2>
                                <div className="space-y-8">
                                    {data.experience.map((exp, i) => (
                                        <div key={i} className="pl-4 border-l-2 border-indigo-200">
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h3 className="text-lg font-bold text-gray-800">{exp.title}</h3>
                                                <span className="text-sm font-semibold text-indigo-500">{exp.duration}</span>
                                            </div>
                                            <div className="text-md text-gray-500 mb-2">{exp.company}</div>
                                            <p className="text-gray-600 text-sm whitespace-pre-line">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    <div className="col-span-4 space-y-10">
                        {data.skills?.length > 0 && (
                            <section className="bg-indigo-50 p-6 rounded-xl">
                                <h2 className="text-center text-lg font-bold text-indigo-900 mb-4 uppercase tracking-widest">Expertise</h2>
                                <div className="flex flex-wrap justify-center gap-2">
                                    {data.skills.map((skill, i) => (
                                        <span key={i} className="px-3 py-1 bg-white text-indigo-700 text-sm font-semibold rounded shadow-sm">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </section>
                        )}

                        {data.education?.length > 0 && (
                            <section>
                                <h2 className="text-xl font-bold text-gray-900 border-b-2 border-indigo-100 pb-2 mb-6">Education</h2>
                                <div className="space-y-4">
                                    {data.education.map((edu, i) => (
                                        <div key={i}>
                                            <div className="font-bold text-gray-900">{edu.school}</div>
                                            <div className="text-sm text-indigo-600 mb-1">{edu.year}</div>
                                            <div className="text-sm text-gray-500">{edu.degree}</div>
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
