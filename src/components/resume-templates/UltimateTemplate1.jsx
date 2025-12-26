
import React from 'react'

export const UltimateTemplate1 = ({ data }) => {
    const { personalInfo, experience, education, skills, summary } = data
    // Premium Colors
    // The variables primaryColor, accentColor, and lightText were removed as they were unused.

    return (
        <div className="w-full min-h-[297mm] bg-white text-gray-800 font-sans flex text-[14px] leading-relaxed shadow-2xl">
            {/* Left Sidebar (Dark Luxury) */}
            <div className="w-[32%] bg-slate-900 text-slate-50 p-8 flex flex-col gap-8 relative overflow-hidden">
                {/* Decorative BG Element */}
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-800 to-transparent opacity-50" />

                {/* Photo */}
                {personalInfo.photo && (
                    <div className="relative z-10 mx-auto">
                        <div className="w-40 h-40 rounded-full border-4 border-[#d4af37] p-1 overflow-hidden shadow-2xl">
                            <img
                                src={personalInfo.photo}
                                alt="Profile"
                                className="w-full h-full object-cover rounded-full filter grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                    </div>
                )}

                {/* Contact Info */}
                <div className="space-y-4 text-sm relative z-10">
                    <h3 className="text-[#d4af37] uppercase tracking-widest text-xs font-bold border-b border-gray-700 pb-2 mb-4">
                        Contact
                    </h3>

                    {personalInfo.email && (
                        <div className="break-all opacity-90 hover:opacity-100 transition-opacity">
                            <span className="block text-[#d4af37] text-xs mb-0.5">Email</span>
                            {personalInfo.email}
                        </div>
                    )}
                    {personalInfo.phone && (
                        <div className="opacity-90 hover:opacity-100 transition-opacity">
                            <span className="block text-[#d4af37] text-xs mb-0.5">Phone</span>
                            {personalInfo.phone}
                        </div>
                    )}
                    {personalInfo.location && (
                        <div className="opacity-90 hover:opacity-100 transition-opacity">
                            <span className="block text-[#d4af37] text-xs mb-0.5">Location</span>
                            {personalInfo.location}
                        </div>
                    )}
                    {personalInfo.linkedin && (
                        <div className="break-all opacity-90 hover:opacity-100 transition-opacity">
                            <span className="block text-[#d4af37] text-xs mb-0.5">LinkedIn</span>
                            {personalInfo.linkedin}
                        </div>
                    )}
                </div>

                {/* Skills */}
                <div className="flex-1 relative z-10">
                    <h3 className="text-[#d4af37] uppercase tracking-widest text-xs font-bold border-b border-gray-700 pb-2 mb-4">
                        Expertise
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {skills?.map((skill, index) => (
                            <span
                                key={index}
                                className="bg-slate-800 text-slate-200 px-3 py-1.5 rounded text-xs border border-slate-700 hover:border-[#d4af37] hover:text-[#d4af37] transition-colors"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Footer Quote/Brand */}
                <div className="mt-auto pt-6 border-t border-slate-800 text-center opacity-40 text-xs italic font-serif">
                    "Driven by excellence."
                </div>
            </div>

            {/* Right Content */}
            <div className="flex-1 p-10 flex flex-col gap-8 bg-slate-50/30">
                {/* Header */}
                <header className="border-l-4 border-[#d4af37] pl-6 py-2">
                    <h1 className="text-4xl font-serif font-bold text-slate-900 tracking-tight uppercase">
                        {personalInfo.firstName} <span className="text-[#d4af37]">{personalInfo.lastName}</span>
                    </h1>
                    <p className="text-lg text-slate-500 mt-2 font-medium tracking-wide uppercase">
                        {personalInfo.jobTitle}
                    </p>
                </header>

                {/* Summary */}
                {summary && (
                    <section>
                        <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-3">
                            <span className="w-8 h-0.5 bg-[#d4af37]"></span>
                            Professional Profile
                        </h2>
                        <p className="text-slate-600 leading-relaxed text-justify">
                            {summary}
                        </p>
                    </section>
                )}

                {/* Experience */}
                <section>
                    <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wider mb-6 flex items-center gap-3">
                        <span className="w-8 h-0.5 bg-[#d4af37]"></span>
                        Work History
                    </h2>

                    <div className="space-y-8 relative border-l border-slate-200 ml-3 pl-8">
                        {experience?.map((exp, index) => (
                            <div key={index} className="relative">
                                {/* Timeline Dot */}
                                <div className="absolute -left-[37px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-[#d4af37]" />

                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="text-lg font-bold text-slate-800">{exp.position}</h3>
                                    <span className="text-sm font-semibold text-[#d4af37] bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                                        {exp.startDate} - {exp.endDate}
                                    </span>
                                </div>
                                <div className="text-slate-500 font-medium mb-2 italic">
                                    {exp.company} • {exp.location}
                                </div>
                                <p className="text-slate-600 text-sm whitespace-pre-wrap leading-relaxed">
                                    {exp.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Education */}
                <section>
                    <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wider mb-6 flex items-center gap-3">
                        <span className="w-8 h-0.5 bg-[#d4af37]"></span>
                        Education
                    </h2>
                    <div className="grid grid-cols-1 gap-4">
                        {education?.map((edu, index) => (
                            <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 hover:border-[#d4af37]/30 transition-colors">
                                <h3 className="font-bold text-slate-800">{edu.degree}</h3>
                                <div className="text-[#d4af37] text-sm font-medium mt-1">{edu.school}</div>
                                <div className="text-slate-400 text-xs mt-2 flex justify-between">
                                    <span>{edu.location}</span>
                                    <span>{edu.graduationDate}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}
