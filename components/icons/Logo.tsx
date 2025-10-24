import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => (
    <svg 
        className={className}
        viewBox="0 0 100 100" 
        xmlns="http://www.w3.org/2000/svg" 
        fill="currentColor"
    >
        <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#22d3ee', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#0ea5e9', stopOpacity: 1 }} />
            </linearGradient>
        </defs>
        <g>
            <circle cx="50" cy="50" r="48" fill="url(#logoGradient)" stroke="#334155" strokeWidth="2"/>
            <text 
                x="50" 
                y="62" 
                fontFamily="Arial, sans-serif" 
                fontSize="40" 
                fontWeight="bold" 
                fill="white" 
                textAnchor="middle" 
                letterSpacing="-2"
            >
                FA
            </text>
        </g>
    </svg>
);

export default Logo;