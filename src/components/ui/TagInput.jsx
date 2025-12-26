import React, { useState } from 'react'
import { X, Plus } from 'lucide-react'
import { cn } from '../../lib/utils'

const TagInput = ({
    label,
    value = [],
    onChange,
    placeholder = "Add a tag...",
    className,
    maxTags = 20
}) => {
    const [inputValue, setInputValue] = useState('')

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault()
            addTag()
        } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
            removeTag(value.length - 1)
        }
    }

    const addTag = () => {
        const tag = inputValue.trim()
        if (tag && !value.includes(tag) && value.length < maxTags) {
            onChange([...value, tag])
            setInputValue('')
        }
    }

    const removeTag = (index) => {
        onChange(value.filter((_, i) => i !== index))
    }

    return (
        <div className={cn("space-y-1.5 w-full", className)}>
            {label && <label className="text-sm font-medium text-gray-700 ml-1">{label}</label>}

            <div className="flex flex-wrap gap-2 p-2 bg-white border border-gray-200 rounded-xl focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 hover:border-gray-300 transition-all min-h-[44px]">
                {value.map((tag, index) => (
                    <span
                        key={index}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700 border border-indigo-100 animate-in fade-in zoom-in duration-200"
                    >
                        {tag}
                        <button
                            type="button"
                            onClick={() => removeTag(index)}
                            className="text-indigo-400 hover:text-indigo-600 focus:outline-none"
                        >
                            <X size={14} />
                        </button>
                    </span>
                ))}

                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onBlur={addTag}
                    placeholder={value.length === 0 ? placeholder : ''}
                    className="flex-1 min-w-[120px] bg-transparent outline-none text-sm placeholder:text-gray-400 py-1 px-1"
                    disabled={value.length >= maxTags}
                />
            </div>
            <p className="text-xs text-gray-500 ml-1">
                Press Enter or comma to add
            </p>
        </div>
    )
}

export { TagInput }
