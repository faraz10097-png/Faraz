import React from 'react';
import { playSound, SoundType } from '../utils/sound';

interface AtmButtonProps {
    onClick: () => void;
    children: React.ReactNode;
    className?: string;
    variant?: 'primary' | 'secondary' | 'danger';
}

const AtmButton: React.FC<AtmButtonProps> = ({ onClick, children, className = '', variant = 'primary' }) => {
    const baseClasses = "w-full text-left p-4 rounded-lg text-xl font-semibold transition-all duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 shadow-lg";

    const variantClasses = {
        primary: 'bg-blue-600 hover:bg-blue-500 text-white focus:ring-blue-400',
        secondary: 'bg-slate-600 hover:bg-slate-500 text-white focus:ring-slate-400',
        danger: 'bg-red-600 hover:bg-red-500 text-white focus:ring-red-400',
    };

    const handleClick = () => {
        playSound(SoundType.CLICK);
        onClick();
    };

    return (
        <button onClick={handleClick} className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
            {children}
        </button>
    );
};

export default AtmButton;