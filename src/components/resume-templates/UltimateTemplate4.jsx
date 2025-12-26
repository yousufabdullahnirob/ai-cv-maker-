import React from 'react';

export const UltimateTemplate4 = ({ data }) => {
    const { personalInfo, experience, education, skills, summary } = data;

    return (
        <div className="w-full min-h-[297mm] bg-[#fffaf5] text-[#1a1a1a] font-serif flex flex-col items-center py-16 px-12 shadow-2xl border-t-8 border-[#2c2c2c]">

            {/* Minimalist Header */}
            <header className="text-center w-full max-w-2xl border-b border-[#2c2c2c] pb-10 mb-12">
                <h1 className="text-5xl tracking-widest uppercase mb-4 text-[#111]">
                    {personalInfo.firstName} <span className="font-bold">{personalInfo.lastName}</span>
                </h1>
                <p className="text-sm tracking-[0.3em] uppercase text-[#555] mb-6">
                    {personalInfo.jobTitle}
                </p>

                <div className="flex justify-center flex-wrap gap-6 text-xs italic text-[#444] font-sans">
                    {personalInfo.email && (
                        <span>{personalInfo.email}</span>
                    )}
                    {personalInfo.phone && (
                        <span>• &nbsp; {personalInfo.phone}</span>
                    )}
                    {personalInfo.location && (
                        <span>• &nbsp; {personalInfo.location}</span>
                    )}
                </div>
            </header>

            {/* Main Content - Single Column, nice width */}
            <main className="w-full max-w-3xl space-y-12">

                {/* Summary */}
                {summary && (
                    <section className="text-center">
                        <p className="text-lg leading-relaxed text-[#333] italic">
                            "{summary}"
                        </p>
                    </section>
                )}

                {/* Skills - Sophisticated List */}
                <section className="text-center">
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 inline-block border-b border-gray-400 pb-1">
                        Areas of Expertise
                    </h2>
                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-sans text-sm text-[#444]">
                        {skills?.map((skill, index) => (
                            <span key={index} className="uppercase tracking-wide">
                                {skill}
                            </span>
                        ))}
                    </div>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-[1fr,1.5fr] gap-12 font-sans pt-8 border-t border-gray-200">

                    {/* Education Column */}
                    <div>
                        <h2 className="font-serif text-xl font-bold mb-6 italic text-[#111]">Education</h2>
                        <div className="space-y-8">
                            {education?.map((edu, index) => (
                                <div key={index}>
                                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                                    <div className="text-gray-600 italic text-sm mt-1">{edu.school}</div>
                                    <div className="text-gray-400 text-xs mt-1 uppercase tracking-wider">{edu.graduationDate}</div>
                                </div>
                            ))}
                        </div>

                        {/* Optional Contact Extra or Languages could go here */}
                        <div className="mt-12 pt-8 border-t border-gray-100">
                            <h2 className="font-serif text-lg font-bold mb-4 italic text-[#111]">Links</h2>
                            {personalInfo.linkedin && (
                                <div className="text-sm text-gray-600 block mb-2 underline decoration-gray-300 underline-offset-4">
                                    LinkedIn Profile
                                </div>
                            )}
                            {/* Add more custom links if data exists */}
                        </div>
                    </div>

                    {/* Experience Column */}
                    <div>
                        <h2 className="font-serif text-xl font-bold mb-6 italic text-[#111]">Experience</h2>
                        <div className="space-y-10 border-l border-gray-200 pl-8">
                            {experience?.map((exp, index) => (
                                <div key={index} className="relative">
                                    {/* Subtle marker */}
                                    <div className="absolute -left-[37px] top-1.5 w-3 h-3 bg-[#2c2c2c] rounded-none rotate-45"></div>

                                    <h3 className="font-bold text-lg text-gray-900 tracking-tight">{exp.position}</h3>
                                    <div className="mb-2 flex justify-between items-baseline">
                                        <span className="text-sm font-semibold text-gray-700">{exp.company}</span>
                                        <span className="text-xs text-gray-500 uppercase tracking-wide">{exp.startDate} – {exp.endDate}</span>
                                    </div>
                                    <p className="text-sm leading-6 text-gray-600">
                                        {exp.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

            </main>

            {/* Subtle Footer */}
            <footer className="mt-auto pt-16 pb-8 text-center text-xs text-gray-300 uppercase tracking-[0.3em] font-sans">
                Curriculum Vitae
            </footer>
        </div>
    );
};
