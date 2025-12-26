import React from 'react'
import { cn } from '../../lib/utils'

const Input = React.forwardRef(({ className, type, label, error, labelClassName, ...props }, ref) => {
    return (
        <div className="space-y-1.5 w-full">
            {label && (
                <label className={cn("text-sm font-medium text-gray-700 ml-1", labelClassName)}>
                    {label}
                </label>
            )}
            <input
                type={type}
                className={cn(
                    "flex h-11 w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all shadow-sm hover:border-gray-300",
                    error && "border-red-500 focus-visible:ring-red-500",
                    className
                )}
                ref={ref}
                {...props}
            />
            {error && (
                <p className="text-sm text-red-500 ml-1">{error}</p>
            )}
        </div>
    )
})
Input.displayName = "Input"

export { Input }
