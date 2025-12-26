import { getTemplate } from '../../config/templates'

export const LivePreview = ({ data, className = '' }) => {
    // Default to 'modern' if no template selected (or if data is empty during init)
    const templateId = data?.template || 'modern'
    const TemplateComponent = getTemplate(templateId)?.component || getTemplate('modern').component

    return (
        <div className={`w-[210mm] min-h-[297mm] bg-white text-gray-800 ${className || 'shadow-2xl origin-top transform scale-[0.6] sm:scale-[0.7] lg:scale-[0.8] transition-transform duration-300'}`}>
            <TemplateComponent data={data} />
        </div>
    )
}
