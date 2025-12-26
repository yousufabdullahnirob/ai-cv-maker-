import React from 'react'
import { User, Mail, Phone, Link as LinkIcon } from 'lucide-react'

export const ModernTemplate5 = ({ data }) => {
    const { personal } = data

    return (
        <div className="min-h-[297mm] bg-slate-50 font-sans p-8">
            <div className="grid grid-cols-3 gap-4 h-full">

                {/* Top Row: Photo & Header */}
                <div className="col-span-1 bg-teal-600 rounded-xl p-6 flex items-center justify-center text-white md:bg-teal-600">
                    <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white/20 shadow-lg">
                        {personal?.photoUrl ? (
                            <img src={personal.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-teal-700 text-teal-200">
                                <User size={64} />
                            </div>
                        )}
                    </div>
                </div>

                <div className="col-span-2 bg-white rounded-xl p-8 shadow-sm flex flex-col justify-center">
                    <h1 className="text-4xl font-black text-gray-900 mb-2">{personal?.fullName || 'Your Name'}</h1>
                    <p className="text-xl text-teal-600 font-bold mb-4">{personal?.title || 'Creative Director'}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                        {personal?.email && <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded"><Mail size={12} /> {personal.email}</span>}
                        {personal?.phone && <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded"><Phone size={12} /> {personal.phone}</span>}
                    </div>
                </div>

                {/* Left Column */}
                <div className="col-span-1 space-y-4">
                    {personal?.summary && (
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                <span className="w-2 h-2 bg-teal-500 rounded-full"></span> Profile
                            </h2>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                {personal.summary}
                            </p>
                        </div>
                    )}

                    {data.skills?.length > 0 && (
                        <div className="bg-gray-900 text-white rounded-xl p-6 shadow-sm">
                            <h2 className="font-bold text-white mb-4 flex items-center gap-2">
                                <span className="w-2 h-2 bg-teal-500 rounded-full"></span> Skills
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="text-xs font-semibold bg-gray-800 border border-gray-700 px-2 py-1 rounded">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {data.education?.length > 0 && (
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <span className="w-2 h-2 bg-teal-500 rounded-full"></span> Education
                            </h2>
                            <div className="space-y-4">
                                {data.education.map((edu, i) => (
                                    <div key={i}>
                                        <div className="font-bold text-xs text-teal-600 mb-1">{edu.year}</div>
                                        <div className="font-bold text-gray-900 text-sm">{edu.school}</div>
                                        <div className="text-xs text-gray-500">{edu.degree}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Column (Main Experience) */}
                <div className="col-span-2 space-y-4">
                    {data.experience?.length > 0 && (
                        <div className="bg-white rounded-xl p-8 shadow-sm h-full">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <span className="w-3 h-3 bg-teal-500 rounded-full"></span> Experience
                            </h2>
                            <div className="space-y-8">
                                {data.experience.map((exp, i) => (
                                    <div key={i} className="pl-4 border-l-2 border-teal-100">
                                        <div className="flex justify-between items-start mb-1">
                                            <h3 className="text-lg font-bold text-gray-900">{exp.title}</h3>
                                            <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded-full">{exp.duration}</span>
                                        </div>
                                        <div className="text-sm font-medium text-gray-500 mb-3">{exp.company}</div>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}
