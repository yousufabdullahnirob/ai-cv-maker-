import React from 'react'
import { User } from 'lucide-react'

export const CreativeTemplate4 = ({ data }) => {
    const { personal } = data

    return (
        <div className="grid grid-cols-12 min-h-[297mm] font-sans bg-white">
            {/* Sidebar with Photo */}
            <div className="col-span-4 bg-emerald-900 text-emerald-50 p-8 flex flex-col items-center text-center">
                {/* Photo Circle */}
                <div className="w-40 h-40 rounded-full bg-emerald-800 border-4 border-emerald-400 mb-8 overflow-hidden shadow-xl shrink-0">
                    {personal?.photoUrl ? (
                        <img
                            src={personal.photoUrl}
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-emerald-600">
                            <User size={64} />
                        </div>
                    )}
                </div>

                <div className="space-y-6 w-full">
                    <div className="text-left w-full space-y-4">
                        <div className="uppercase tracking-widest text-xs font-bold text-emerald-400 border-b border-emerald-800 pb-2">Contact</div>
                        <div className="space-y-3 text-sm font-medium opacity-90 break-words">
                            {personal?.email && <div>{personal.email}</div>}
                            {personal?.phone && <div>{personal.phone}</div>}
                            {personal?.linkedin && <div className="text-xs">{personal.linkedin}</div>}
                        </div>
                    </div>

                    {data.skills?.length > 0 && (
                        <div className="text-left w-full space-y-4 pt-4">
                            <div className="uppercase tracking-widest text-xs font-bold text-emerald-400 border-b border-emerald-800 pb-2">Skills</div>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="px-2 py-1 bg-emerald-800/50 rounded text-xs border border-emerald-700">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content */}
            <div className="col-span-8 p-12 bg-white">
                <div className="mb-12 border-l-8 border-emerald-500 pl-6 py-2">
                    <h1 className="text-4xl font-bold text-gray-900 uppercase tracking-tight mb-2">
                        {personal?.fullName || 'Your Name'}
                    </h1>
                    <p className="text-xl text-emerald-700 font-medium">{personal?.title || 'Professional Title'}</p>
                </div>

                {personal?.summary && (
                    <div className="mb-10">
                        <h2 className="text-lg font-bold text-gray-900 uppercase mb-4 flex items-center gap-2">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Profile
                        </h2>
                        <p className="text-gray-600 leading-relaxed text-md">
                            {personal.summary}
                        </p>
                    </div>
                )}

                {data.experience?.length > 0 && (
                    <div className="mb-10">
                        <h2 className="text-lg font-bold text-gray-900 uppercase mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Experience
                        </h2>
                        <div className="space-y-8">
                            {data.experience.map((exp, i) => (
                                <div key={i} className="group">
                                    <div className="flex justify-between items-baseline mb-2">
                                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-emerald-700 transition-colors">{exp.title}</h3>
                                        <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">{exp.duration}</span>
                                    </div>
                                    <div className="text-md font-medium text-gray-500 mb-2 uppercase tracking-wide">{exp.company}</div>
                                    <p className="text-gray-600 text-sm leading-relaxed border-l-2 border-emerald-100 pl-4">
                                        {exp.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {data.education?.length > 0 && (
                    <div>
                        <h2 className="text-lg font-bold text-gray-900 uppercase mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Education
                        </h2>
                        <div className="space-y-4">
                            {data.education.map((edu, i) => (
                                <div key={i} className="flex justify-between items-center border-b border-gray-100 pb-2">
                                    <div>
                                        <div className="font-bold text-gray-800">{edu.school}</div>
                                        <div className="text-sm text-gray-500">{edu.degree}</div>
                                    </div>
                                    <div className="text-sm font-bold text-emerald-600">{edu.year}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
