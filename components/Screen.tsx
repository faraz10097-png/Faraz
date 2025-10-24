import React from 'react';

interface ScreenProps {
    children: React.ReactNode;
    title?: string;
}

const Screen: React.FC<ScreenProps> = ({ children, title }) => {
    return (
        <div className="bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 text-blue-100 rounded-md p-6 h-full flex flex-col justify-between shadow-inner shadow-black/50 overflow-y-auto">
           <div className="flex-grow flex flex-col">
            {title && <h1 className="text-3xl font-bold text-center text-white mb-6 tracking-wider flex-shrink-0">{title}</h1>}
            <div className="flex-grow flex flex-col">
                {children}
            </div>
           </div>
        </div>
    );
};

export default Screen;