import React from 'react';
import Screen from '../Screen';

const ArrowIcon: React.FC<{ direction: 'left' | 'right' }> = ({ direction }) => (
    <svg className="w-6 h-6 text-cyan-400 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {direction === 'left' && <path d="M15 18l-6-6 6-6" />}
        {direction === 'right' && <path d="M9 18l6-6-6-6" />}
    </svg>
);

const MenuItem: React.FC<{ children: React.ReactNode; arrowDirection: 'left' | 'right' }> = ({ children, arrowDirection }) => (
    <div className={`w-full p-4 rounded-lg text-xl font-semibold bg-slate-800/50 border border-blue-800 text-blue-100 flex items-center justify-between ${arrowDirection === 'right' ? 'flex-row-reverse text-right' : 'text-left'}`}>
        <span>{children}</span>
        <ArrowIcon direction={arrowDirection} />
    </div>
);


const MenuScreen: React.FC = () => {
    return (
        <Screen title="Main Menu">
            <div className="flex justify-between h-full">
                {/* Left Column */}
                <div className="flex flex-col w-[48%]">
                    <div className="h-12 flex items-center"><MenuItem arrowDirection="left">Withdraw Cash</MenuItem></div>
                    <div className="h-8"></div>
                    <div className="h-12 flex items-center"><MenuItem arrowDirection="left">Deposit Cash</MenuItem></div>
                </div>

                {/* Right Column */}
                <div className="flex flex-col w-[48%]">
                     <div className="h-12 flex items-center"><MenuItem arrowDirection="right">Check Balance</MenuItem></div>
                     <div className="flex-grow"></div>
                     <div className="h-12 flex items-center"><MenuItem arrowDirection="right">Exit & Return Card</MenuItem></div>
                </div>
            </div>
        </Screen>
    );
};

export default MenuScreen;