import React from 'react';

const FaceScanIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 10.5a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15.75a3 3 0 002.4-1.226l.46-.69a.75.75 0 00-1.28-.858l-.46.69A1.5 1.5 0 0112 14.25a1.5 1.5 0 01-1.12-.544l-.46-.69a.75.75 0 00-1.28.858l.46.69A3 3 0 0012 15.75z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25v-.435A2.25 2.25 0 016 2.565h12A2.25 2.25 0 0120.25 4.815v.435m-16.5 0v13.5A2.25 2.25 0 006 21.565h12a2.25 2.25 0 002.25-2.25V5.25m-16.5 0h16.5" />
    </svg>
);

export default FaceScanIcon;