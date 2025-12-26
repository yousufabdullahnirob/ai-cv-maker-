import React from 'react'
import { cn } from '../../lib/utils'

const Card = React.forwardRef(({ className, children, gradient = false, ...props }, ref) => {
    return (
        <div
            ref={ref}
            className={cn(
                "bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden transition-all duration-200 hover:shadow-lg",
                gradient && "bg-gradient-to-br from-white to-gray-50",
                className
            )}
            {...props}
        >
            {children}
        </div>
    )
})
Card.displayName = "Card"

export { Card }
