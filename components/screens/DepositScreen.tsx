import React from 'react';
import Screen from '../Screen';

interface DepositScreenProps {
    amount: string;
}

const DepositScreen: React.FC<DepositScreenProps> = ({ amount }) => {
    return (
        <Screen title="Deposit Cash">
            <div className="flex flex-col items-center h-full text-center">
                <p className="text-lg text-blue-200 mb-4">Please insert cash and use the keypad to enter the total amount.</p>
                <p className="text-lg text-blue-200 mb-2">Amount to Deposit:</p>
                <div className="bg-slate-800 border-2 border-blue-700 p-2 rounded-lg text-4xl font-bold text-white w-full text-right mb-4 min-h-[60px] tracking-wider">
                     <span className="text-cyan-400">$</span>{amount || '0'}
                </div>
                <p className="text-sm text-slate-400">Press ENTER on the keypad to confirm.</p>
                 <div className="mt-auto text-right w-full">
                    <div className="text-lg text-blue-100 p-4 rounded-lg bg-slate-800/50 border border-blue-800 inline-block">Back to Menu</div>
                </div>
            </div>
        </Screen>
    );
};

export default DepositScreen;