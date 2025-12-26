import { ModernTemplate } from '../components/resume-templates/ModernTemplate'
import { ModernTemplate2 } from '../components/resume-templates/ModernTemplate2'
import { ModernTemplate3 } from '../components/resume-templates/ModernTemplate3'
import { ModernTemplate4 } from '../components/resume-templates/ModernTemplate4'
import { ModernTemplate5 } from '../components/resume-templates/ModernTemplate5'

import { CreativeTemplate } from '../components/resume-templates/CreativeTemplate'
import { CreativeTemplate2 } from '../components/resume-templates/CreativeTemplate2'
import { CreativeTemplate3 } from '../components/resume-templates/CreativeTemplate3'
import { CreativeTemplate4 } from '../components/resume-templates/CreativeTemplate4'
import { CreativeTemplate5 } from '../components/resume-templates/CreativeTemplate5'
import { CreativeTemplate6 } from '../components/resume-templates/CreativeTemplate6'

import { ProfessionalTemplate } from '../components/resume-templates/ProfessionalTemplate'
import { ProfessionalTemplate2 } from '../components/resume-templates/ProfessionalTemplate2'
import { ProfessionalTemplate3 } from '../components/resume-templates/ProfessionalTemplate3'
import { ProfessionalTemplate4 } from '../components/resume-templates/ProfessionalTemplate4'
import { ProfessionalTemplate5 } from '../components/resume-templates/ProfessionalTemplate5'
import { ProfessionalTemplate6 } from '../components/resume-templates/ProfessionalTemplate6'
import { ProfessionalTemplate7 } from '../components/resume-templates/ProfessionalTemplate7'
import { ProfessionalTemplate8 } from '../components/resume-templates/ProfessionalTemplate8'
import { ProfessionalTemplate9 } from '../components/resume-templates/ProfessionalTemplate9'

import { UltimateTemplate1 } from '../components/resume-templates/UltimateTemplate1'
import { UltimateTemplate2 } from '../components/resume-templates/UltimateTemplate2'
import { UltimateTemplate3 } from '../components/resume-templates/UltimateTemplate3'
import { UltimateTemplate4 } from '../components/resume-templates/UltimateTemplate4'

export const templates = [
    // Premium / Ultimate (Featured)
    {
        id: 'ultimate-1',
        name: 'Executive Luxury',
        component: UltimateTemplate1,
        category: 'professional',
        description: 'Gold-accented high-end design.',
        color: 'bg-slate-900',
        isPro: true,
        isUltimate: true
    },
    {
        id: 'ultimate-2',
        name: 'Creative Director',
        component: UltimateTemplate2,
        category: 'creative',
        description: 'Vibrant, bold & artistic.',
        color: 'bg-purple-600',
        isPro: true,
        isUltimate: true
    },
    {
        id: 'ultimate-3',
        name: 'Global Innovator',
        component: UltimateTemplate3,
        category: 'creative',
        description: 'Futuristic tech-focused design.',
        color: 'bg-slate-900',
        isPro: true,
        isUltimate: true
    },
    {
        id: 'ultimate-4',
        name: 'Prestige Minimalist',
        component: UltimateTemplate4,
        category: 'professional',
        description: 'Elite, high-end serif typography.',
        color: 'bg-stone-100',
        isPro: true,
        isUltimate: true
    },

    // Modern
    {
        id: 'modern',
        name: 'Modern Classic',
        component: ModernTemplate,
        category: 'modern',
        description: 'Clean and contemporary design.',
        color: 'bg-indigo-500',
        isPro: false, // Free (No Photo)
        hasPhoto: false
    },
    {
        id: 'modern-2',
        name: 'Minimalist',
        component: ModernTemplate2,
        category: 'modern',
        description: 'Simple, elegant, and focused.',
        color: 'bg-slate-500',
        isPro: true
    },
    {
        id: 'modern-3',
        name: 'Bold Statement',
        component: ModernTemplate3,
        category: 'modern',
        description: 'Strong headers with high contrast.',
        color: 'bg-stone-800',
        isPro: true
    },
    {
        id: 'modern-4',
        name: 'Essential Photo',
        component: ModernTemplate4,
        category: 'modern',
        description: 'Minimalist with photo.',
        color: 'bg-indigo-400',
        isPro: false, // Free (Has Photo)
        hasPhoto: true
    },
    {
        id: 'modern-5',
        name: 'Grid System',
        component: ModernTemplate5,
        category: 'modern',
        description: 'Structured bento grid.',
        color: 'bg-teal-500',
        isPro: true
    },

    // Creative
    {
        id: 'creative',
        name: 'Creative Sidebar',
        component: CreativeTemplate,
        category: 'creative',
        description: 'Bold layout with sidebar.',
        color: 'bg-pink-500',
        isPro: false, // Free (No Photo)
        hasPhoto: false
    },
    {
        id: 'creative-2',
        name: 'Developer Dark',
        component: CreativeTemplate2,
        category: 'creative',
        description: 'Dark mode for tech professionals.',
        color: 'bg-cyan-600',
        isPro: true
    },
    {
        id: 'creative-3',
        name: 'Split Visual',
        component: CreativeTemplate3,
        category: 'creative',
        description: 'Graphic heavy split layout.',
        color: 'bg-indigo-600',
        isPro: true
    },
    {
        id: 'creative-4',
        name: 'Photo Sidebar',
        component: CreativeTemplate4,
        category: 'creative',
        description: 'Circle photo in sidebar.',
        color: 'bg-emerald-600',
        isPro: false, // Free (Has Photo)
        hasPhoto: true
    },
    {
        id: 'creative-5',
        name: 'Banner Profile',
        component: CreativeTemplate5,
        category: 'creative',
        description: 'Modern banner with photo.',
        color: 'bg-violet-600',
        isPro: true
    },
    {
        id: 'creative-6',
        name: 'Floating Card',
        component: CreativeTemplate6,
        category: 'creative',
        description: 'Unique floating profile.',
        color: 'bg-indigo-400',
        isPro: true
    },

    // Professional
    {
        id: 'professional',
        name: 'Professional',
        component: ProfessionalTemplate,
        category: 'professional',
        description: 'Traditional and structured.',
        color: 'bg-gray-800',
        isPro: false, // Free (No Photo)
        hasPhoto: false
    },
    {
        id: 'professional-2',
        name: 'Compact',
        component: ProfessionalTemplate2,
        category: 'professional',
        description: 'Maximize content density.',
        isPro: true,
        color: 'bg-gray-700'
    },
    {
        id: 'professional-3',
        name: 'Executive',
        component: ProfessionalTemplate3,
        category: 'professional',
        description: 'High-end executive style.',
        color: 'bg-slate-900',
        isPro: true
    },
    {
        id: 'professional-4',
        name: 'Classic Serif',
        component: ProfessionalTemplate4,
        category: 'professional',
        description: 'Traditional & elegant.',
        color: 'bg-gray-700',
        isPro: true
    },
    {
        id: 'professional-5',
        name: 'Modern Boxed',
        component: ProfessionalTemplate5,
        category: 'professional',
        description: 'Clean structured boxes.',
        color: 'bg-slate-800',
        isPro: true
    },
    {
        id: 'professional-6',
        name: 'Corporate Header',
        component: ProfessionalTemplate6,
        category: 'professional',
        description: 'Photo header layout.',
        color: 'bg-slate-400',
        isPro: false, // Free (Has Photo)
        hasPhoto: true
    },
    {
        id: 'professional-7',
        name: 'Sidebar Pro',
        component: ProfessionalTemplate7,
        category: 'professional',
        description: 'Sidebar with photo.',
        color: 'bg-slate-700',
        isPro: true
    },
    {
        id: 'professional-8',
        name: 'Executive Lead',
        component: ProfessionalTemplate8,
        category: 'professional',
        description: 'High contrast profile.',
        color: 'bg-slate-900',
        isPro: true
    },
    {
        id: 'professional-9',
        name: 'Consultant',
        component: ProfessionalTemplate9,
        category: 'professional',
        description: 'Blue corporate vertical.',
        color: 'bg-sky-800',
        isPro: true
    },

    // --- EXPANDED PRO TEMPLATES (Reused Components for variety) ---
    { id: 'modern-6', name: 'Metro', component: ModernTemplate3, category: 'modern', description: 'Urban style.', color: 'bg-stone-700', isPro: true },
    { id: 'modern-7', name: 'Clean Slate', component: ModernTemplate2, category: 'modern', description: 'Ultra minimalist.', color: 'bg-slate-400', isPro: true },
    { id: 'modern-8', name: 'Stark', component: ModernTemplate5, category: 'modern', description: 'High contrast grid.', color: 'bg-zinc-800', isPro: true },

    { id: 'creative-7', name: 'Artist', component: CreativeTemplate2, category: 'creative', description: 'For visual creators.', color: 'bg-pink-600', isPro: true },
    { id: 'creative-8', name: 'Designer', component: CreativeTemplate4, category: 'creative', description: 'Showcase your work.', color: 'bg-purple-500', isPro: true },
    { id: 'creative-9', name: 'Influencer', component: CreativeTemplate6, category: 'creative', description: 'Social media ready.', color: 'bg-rose-500', isPro: true },

    { id: 'professional-10', name: 'Director', component: ProfessionalTemplate3, category: 'professional', description: 'Senior management.', color: 'bg-blue-900', isPro: true },
    { id: 'professional-11', name: 'Board Member', component: ProfessionalTemplate5, category: 'professional', description: 'Corporate governance.', color: 'bg-slate-800', isPro: true },
    { id: 'professional-12', name: 'Legal', component: ProfessionalTemplate8, category: 'professional', description: 'Conservative & strict.', color: 'bg-gray-900', isPro: true },
    { id: 'professional-13', name: 'Academic', component: ProfessionalTemplate4, category: 'professional', description: 'CV for research.', color: 'bg-stone-600', isPro: true },

    // --- EXPANDED ULTIMATE TEMPLATE ---
    {
        id: 'ultimate-5',
        name: 'CEO Profile',
        component: UltimateTemplate1,
        category: 'professional',
        description: 'The ultimate authority.',
        color: 'bg-slate-950',
        isPro: true,
        isUltimate: true
    }
]

export const getTemplate = (id) => {
    return templates.find(t => t.id === id) || templates[0]
}
