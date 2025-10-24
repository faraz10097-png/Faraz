import React from 'react';

const FingerprintIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.864 4.243A7.5 7.5 0 0119.5 12c0 2.21-1.03 4.2-2.65 5.513M15.75 12a3.75 3.75 0 01-7.5 0" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v.01M10.125 6a7.48 7.48 0 011.64 5.25c0 1.18.31 2.29.853 3.255M4.5 12a7.5 7.5 0 0112.24-5.908M15.75 12a3.75 3.75 0 01-7.5 0" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5v.01m0-15.01v.01m0 15.01a7.5 7.5 0 00-7.49-7.5M3.375 12a7.5 7.5 0 0014.137 4.098M19.5 12a7.5 7.5 0 00-7.5-7.5m0 15.01a7.5 7.5 0 007.49-7.5" />
    </svg>
);

export default FingerprintIcon;