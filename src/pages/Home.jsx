import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

import { ArrowRight, CheckCircle, Smartphone, Wand2, FileCheck, Sparkles, Zap, Shield, ChevronRight } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

export const Home = () => {
    return (
        <div className="flex flex-col gap-32 pb-32 overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-32 pb-40 min-h-screen flex flex-col justify-center items-center overflow-hidden">
                {/* Dynamic Background */}
                <div className="absolute inset-0 bg-slate-950 z-[-2]"></div>
                <div className="absolute inset-0 bg-grid-white/[0.05] z-[-1] bg-[size:3rem_3rem]"></div>

                {/* Glowing Orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-[128px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[128px] animate-pulse delay-1000"></div>

                <div className="container mx-auto px-4 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-violet-300 text-xs font-medium mb-8 backdrop-blur-md shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                            <Sparkles size={12} className="fill-violet-300" />
                            <span className="tracking-widest uppercase">AI-Powered V2.0</span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-bold font-display tracking-tighter text-white mb-8 max-w-5xl mx-auto leading-[1]">
                            The Future of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-white text-glow">Resume Building</span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
                            Craft a world-class resume in seconds with our advanced AI engine.
                            ATS-optimized, recruiter-verified, and designed to land you interviews at top tech companies.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <Link to="/create">
                                <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-white text-slate-950 hover:bg-slate-200 hover:scale-105 transition-all duration-300 font-bold tracking-tight shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                                    Start Building Free
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                            <Link to="/#features">
                                <Button variant="outline" size="lg" className="glass-button h-14 px-8 text-lg rounded-full text-white border-white/10 hover:border-white/20">
                                    View Features
                                </Button>
                            </Link>
                        </div>

                        {/* Tech Stack Marquee / Logos */}
                        <div className="mt-20 pt-10 border-t border-white/5">
                            <p className="text-slate-500 text-sm font-medium mb-6 uppercase tracking-widest">Trusted by candidates at</p>
                            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                                {['Google', 'Microsoft', 'Amazon', 'Netflix', 'Meta'].map((company) => (
                                    <span key={company} className="text-lg font-bold text-white font-display">{company}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features BENTO Grid */}
            <section id="features" className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-white font-display mb-6 tracking-tight"> Engineered for Excellence</h2>
                    <p className="text-slate-400 text-lg">Every feature you need to stand out in a crowded market.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Large Card */}
                    <div className="md:col-span-2 glass-card rounded-3xl p-10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-[80px] group-hover:bg-violet-500/20 transition-all duration-500"></div>
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center mb-6">
                                <Wand2 className="text-violet-300" size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">AI Auto-Formatting Engine</h3>
                            <p className="text-slate-400 leading-relaxed max-w-md">Our proprietary algorithm analyzes your content and automatically structures it for maximum readability and ATS compliance. No more fighting with margins in Word.</p>
                        </div>
                    </div>

                    {/* Small Card */}
                    <div className="glass-card rounded-3xl p-10 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center mb-6">
                            <FileCheck className="text-pink-300" size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Premium Templates</h3>
                        <p className="text-slate-400 text-sm">Access a library of recruiter-approved designs used by top executives.</p>
                    </div>

                    {/* Small Card */}
                    <div className="glass-card rounded-3xl p-10 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-6">
                            <Zap className="text-blue-300" size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Real-time Preview</h3>
                        <p className="text-slate-400 text-sm">See changes instantly as you type. What you see is exactly what you get.</p>
                    </div>

                    {/* Large Card */}
                    <div className="md:col-span-2 glass-card rounded-3xl p-10 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px] group-hover:bg-emerald-500/20 transition-all duration-500"></div>
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-6">
                                <Shield className="text-emerald-300" size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Privacy First Architecture</h3>
                            <p className="text-slate-400 leading-relaxed max-w-md">Your data is yours. We use bank-grade encryption and never sell your personal information to third-party recruiters.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-4">
                <div className="relative rounded-[3rem] overflow-hidden p-12 md:p-24 text-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-900/50 to-slate-900 border border-white/10 backdrop-blur-md"></div>
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>

                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-6xl font-bold text-white font-display mb-8 tracking-tight">Ready to launch your career?</h2>
                        <p className="text-lg text-slate-300 mb-10">Join 50,000+ professionals who trust CV Maker.</p>

                        <Link to="/register">
                            <button className="relative inline-flex h-16 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
                                <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
                                <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-10 py-1 text-lg font-bold text-white backdrop-blur-3xl hover:bg-slate-900 transition-colors">
                                    Get Started Now <ChevronRight className="ml-2" />
                                </span>
                            </button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
