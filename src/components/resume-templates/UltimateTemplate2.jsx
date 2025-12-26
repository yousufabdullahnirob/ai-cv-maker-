import React from 'react'
import { Rocket, Mail, Phone, MapPin, Linkedin, ExternalLink } from 'lucide-react'

export const UltimateTemplate2 = ({ data }) => {
    const { personalInfo, experience, education, skills, summary } = data

    return (
        <div className="w-full min-h-[297mm] bg-white text-gray-800 font-sans flex flex-col shadow-2xl overflow-hidden relative">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-200 rounded-full blur-[100px] opacity-30 -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-pink-200 rounded-full blur-[80px] opacity-30 translate-y-1/3 -translate-x-1/4"></div>

            {/* Header Section */}
            <div className="relative z-10 px-12 pt-16 pb-8 bg-white/50 backdrop-blur-sm border-b border-gray-100/50">
                <div className="flex justify-between items-center gap-8">
                    <div className="flex-1">
                        <div className="inline-block px-3 py-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold rounded-full uppercase tracking-wider mb-4 animate-pulse">
                            Creative Portfolio
                        </div>
                        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight leading-[1.1]">
                            {personalInfo.firstName} <br /> {personalInfo.lastName}
                        </h1>
                        <p className="text-xl text-purple-600 font-medium mt-3 flex items-center gap-2">
                            {personalInfo.jobTitle}
                        </p>
                    </div>

                    {/* Photo */}
                    {personalInfo.photo && (
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-[2rem] opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt pointer-events-none"></div>
                            <div className="relative w-48 h-48 rounded-[2rem] overflow-hidden border-4 border-white shadow-xl rotate-3 group-hover:rotate-0 transition-transform duration-500 bg-white">
                                <img
                                    src={personalInfo.photo}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Contact Bar */}
                <div className="flex flex-wrap gap-6 mt-8 text-sm font-medium text-gray-600 bg-white/80 p-4 rounded-xl shadow-sm border border-gray-100 w-fit">
                    {personalInfo.email && <div className="flex items-center gap-2"><Mail size={16} className="text-purple-500" /> {personalInfo.email}</div>}
                    {personalInfo.phone && <div className="flex items-center gap-2"><Phone size={16} className="text-pink-500" /> {personalInfo.phone}</div>}
                    {personalInfo.location && <div className="flex items-center gap-2"><MapPin size={16} className="text-indigo-500" /> {personalInfo.location}</div>}
                    {personalInfo.linkedin && <div className="flex items-center gap-2"><Linkedin size={16} className="text-blue-600" /> {personalInfo.linkedin}</div>}
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="flex-1 px-12 py-8 grid grid-cols-12 gap-10 relative z-10">
                {/* Left Column (Skills & Summary) - Spans 4 */}
                <div className="col-span-4 space-y-10">

                    {summary && (
                        <section>
                            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-700 to-pink-600 mb-4">About Me</h2>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {summary}
                            </p>
                        </section>
                    )}

                    <section>
                        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-700 to-pink-600 mb-6">Skills & Tech</h2>
                        <div className="flex flex-wrap gap-3">
                            {skills?.map((skill, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1.5 bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </section>

                    {/* Education Small in Side */}
                    <section>
                        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-700 to-pink-600 mb-6">Education</h2>
                        <div className="space-y-4">
                            {education?.map((edu, index) => (
                                <div key={index} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm relative overflow-hidden group hover:border-purple-200 transition-colors">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                                    <div className="text-purple-600 text-xs font-bold uppercase mt-1">{edu.school}</div>
                                    <div className="text-gray-400 text-xs mt-2">{edu.graduationDate}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Column (Experience & Projects) - Spans 8 */}
                <div className="col-span-8 space-y-10">
                    <section>
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                            <Rocket className="text-pink-500 animate-bounce" /> Experience
                        </h2>

                        <div className="space-y-0">
                            {experience?.map((exp, index) => (
                                <div key={index} className="relative pl-10 pb-10 border-l-2 border-dashed border-gray-200 last:pb-0 last:border-0">
                                    {/* Icon Marker */}
                                    <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-white border-4 border-purple-500 shadow-lg flex items-center justify-center z-10 transition-transform hover:scale-110">
                                        <div className="w-2 h-2 bg-pink-500 rounded-full" />
                                    </div>

                                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-md hover:shadow-xl transition-shadow duration-300 -mt-2">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">{exp.position}</h3>
                                                <div className="text-gray-500 font-medium text-sm">{exp.company} • {exp.location}</div>
                                            </div>
                                            <span className="bg-purple-50 text-purple-700 text-xs font-bold px-3 py-1 rounded-full border border-purple-100">
                                                {exp.startDate} - {exp.endDate}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 text-sm leading-relaxed mt-4">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>

            {/* Artistic Footer */}
            <div className="h-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 mt-auto"></div>
        </div>
    )
}
