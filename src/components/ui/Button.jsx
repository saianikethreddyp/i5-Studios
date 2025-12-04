import React from 'react';
import { cn } from '../../utils/cn'; // We need to create this utility

const Button = ({ children, variant = 'primary', className, ...props }) => {
    const baseStyles = "px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "bg-primary text-white hover:bg-gray-800 focus:ring-primary",
        secondary: "bg-white text-primary border border-primary hover:bg-gray-50 focus:ring-gray-500",
        outline: "bg-transparent text-white border border-white hover:bg-white/10 focus:ring-white",
        ghost: "bg-transparent text-primary hover:bg-gray-100 focus:ring-gray-200",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
