import React from 'react'
import { motion } from 'framer-motion'

import { cn } from '../../lib/utils'
import { Loader2 } from 'lucide-react'

const Button = React.forwardRef(({
    className,
    variant = 'primary',
    size = 'default',
    isLoading = false,
    children,
    ...props
}, ref) => {

    const variants = {
        primary: "bg-gradient-to-r from-indigo-600 to-indigo-500 text-white hover:from-indigo-700 hover:to-indigo-600 shadow-lg shadow-indigo-500/30 border-transparent",
        secondary: "bg-white text-gray-900 border-gray-200 hover:bg-gray-50 shadow-sm border",
        outline: "border-indigo-200 text-indigo-700 bg-indigo-50/50 hover:bg-indigo-50 hover:border-indigo-300",
        ghost: "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
    }

    const sizes = {
        default: "h-11 px-8 py-2",
        sm: "h-9 px-4 text-sm",
        lg: "h-14 px-10 text-lg",
        icon: "h-10 w-10 p-0 flex items-center justify-center"
    }

    return (
        <motion.button
            ref={ref}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "inline-flex items-center justify-center rounded-xl text-base font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50 disabled:pointer-events-none",
                variants[variant],
                sizes[size],
                className
            )}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {children}
        </motion.button>
    )
})

Button.displayName = "Button"

export { Button }
