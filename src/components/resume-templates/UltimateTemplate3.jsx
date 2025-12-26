import React from 'react';

export const UltimateTemplate3 = ({ data }) => {
    const { personalInfo, experience, education, skills, summary } = data;

    // Tech Focus Colors - kept for reference if needed later
    // const primaryInfo = { ... }

    const randomWidths = React.useMemo(() => skills?.map((skill, index) => ((skill.length * 7 + index * 13) % 40) + 60), [skills]);

    return (
        <div className="w-full min-h-[297mm] bg-white text-slate-700 font-sans flex flex-col shadow-2xl relative overflow-hidden">
            {/* Top Header Section */}
            <header className="bg-slate-900 text-white p-10 relative overflow-hidden">
                {/* Geometric Accents */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-600/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4"></div>

                <div className="relative z-10 flex gap-8 items-center">
                    {/* Photo with tech ring */}
                    {personalInfo.photo && (
                        <div className="w-32 h-32 rounded-2xl border-2 border-cyan-400 p-1.5 shadow-[0_0_20px_rgba(6,182,212,0.3)] bg-slate-800 shrink-0 rotate-3 transition-transform hover:rotate-0">
                            <img
                                src={personalInfo.photo}
                                alt="Profile"
                                className="w-full h-full object-cover rounded-xl"
                            />
                        </div>
                    )}

                    <div className="flex-1">
                        <h1 className="text-5xl font-black tracking-tight mb-2 uppercase">
                            {personalInfo.firstName} <span className="text-cyan-400">{personalInfo.lastName}</span>
                        </h1>
                        <p className="text-xl font-medium text-slate-300 tracking-widest uppercase border-l-4 border-cyan-500 pl-3">
                            {personalInfo.jobTitle}
                        </p>
                    </div>

                    {/* Quick Contact Grid in Header */}
                    <div className="text-right text-xs space-y-1.5 text-slate-400 font-mono">
                        {personalInfo.email && (
                            <div className="hover:text-cyan-400 transition-colors cursor-pointer">
                                {personalInfo.email}
                            </div>
                        )}
                        {personalInfo.phone && (
                            <div className="hover:text-cyan-400 transition-colors cursor-pointer">
                                {personalInfo.phone}
                            </div>
                        )}
                        {personalInfo.location && (
                            <div>
                                {personalInfo.location}
                            </div>
                        )}
                        {personalInfo.linkedin && (
                            <div className="hover:text-cyan-400 transition-colors cursor-pointer">
                                linkedin.com/in/{personalInfo.linkedin.split('/').pop()}
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <main className="flex-1 flex">
                {/* Left Sidebar (Narrow) */}
                <aside className="w-[28%] bg-slate-50 border-r border-slate-200 p-8 flex flex-col gap-10">

                    {/* Skills */}
                    <div>
                        <h3 className="text-sm font-black uppercase text-slate-900 tracking-widest mb-6 border-b-2 border-cyan-500 inline-block pb-1">
                            Core Stack
                        </h3>
                        <div className="flex flex-col gap-3">
                            {skills?.map((skill, index) => (
                                <div key={index} className="group">
                                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                                        <span>{skill}</span>
                                        <span className="opacity-0 group-hover:opacity-100 text-cyan-600 transition-opacity">100%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-slate-800 group-hover:bg-cyan-500 transition-all duration-500 ease-out"
                                            style={{ width: `${randomWidths[index]}%` }} // Randomized for visual demo
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Education (Compact) */}
                    <div>
                        <h3 className="text-sm font-black uppercase text-slate-900 tracking-widest mb-6 border-b-2 border-cyan-500 inline-block pb-1">
                            Education
                        </h3>
                        <div className="space-y-6">
                            {education?.map((edu, index) => (
                                <div key={index} className="relative pl-4 border-l-2 border-slate-300">
                                    <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-slate-400"></div>
                                    <h4 className="font-bold text-slate-800 text-sm leading-tight">{edu.degree}</h4>
                                    <div className="text-cyan-700 text-xs font-bold mt-1">{edu.school}</div>
                                    <div className="text-slate-500 text-[10px] mt-1 uppercase tracking-wide">
                                        {edu.graduationDate}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </aside>

                {/* Main Content Area */}
                <div className="flex-1 p-10 space-y-10">

                    {/* Summary */}
                    {summary && (
                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                                <span className="bg-cyan-100 text-cyan-700 p-2 rounded-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                    </svg>
                                </span>
                                Profile
                            </h2>
                            <p className="text-slate-600 leading-7 text-justify bg-slate-50 p-6 rounded-xl border border-slate-100">
                                {summary}
                            </p>
                        </section>
                    )}

                    {/* Experience */}
                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                            <span className="bg-cyan-100 text-cyan-700 p-2 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                                    <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                                </svg>
                            </span>
                            Experience
                        </h2>

                        <div className="space-y-8">
                            {experience?.map((exp, index) => (
                                <div key={index} className="group">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-800 group-hover:text-cyan-600 transition-colors">
                                                {exp.position}
                                            </h3>
                                            <div className="text-sm font-bold text-slate-500 uppercase tracking-wide">
                                                {exp.company}
                                            </div>
                                        </div>
                                        <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap group-hover:bg-cyan-50 group-hover:text-cyan-700 transition-colors">
                                            {exp.startDate} - {exp.endDate}
                                        </span>
                                    </div>
                                    <div className="text-xs text-slate-400 mb-3 flex items-center gap-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                        </svg>
                                        {exp.location}
                                    </div>
                                    <p className="text-slate-600 whitespace-pre-wrap leading-relaxed pl-4 border-l-2 border-slate-100 group-hover:border-cyan-200 transition-colors">
                                        {exp.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            {/* Footer Tech Strip */}
            <div className="bg-slate-900 h-3 w-full relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 opacity-50"></div>
            </div>
        </div>
    );
};
