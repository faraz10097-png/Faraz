import React from 'react';
import Screen from '../Screen';
import { UserAccount } from '../../types';

interface BalanceScreenProps {
    balance: number;
    user: UserAccount;
}

const BalanceScreen: React.FC<BalanceScreenProps> = ({ balance, user }) => {
    
    return (
        <Screen title="Account Balance">
            <div className="flex flex-col h-full text-center">
                <div className="flex-grow flex flex-col items-center justify-center">
                    <p className="text-xl text-blue-200 mb-4">Your available balance is:</p>
                    <p className="text-6xl font-bold text-white mb-8">${balance.toFixed(2)}</p>
                    
                    <div className="text-left bg-slate-800/50 p-4 rounded-lg border border-blue-800 w-full">
                        <p className="text-lg text-blue-300">Name: <span className="font-semibold text-blue-100">{user.name}</span></p>
                        <p className="text-lg text-blue-300">Father's Name: <span className="font-semibold text-blue-100">{user.fatherName}</span></p>
                        <p className="text-lg text-blue-300">Account Number:</p>
                        <p className="text-2xl font-mono text-blue-100 tracking-widest">{user.accountNumber}</p>
                    </div>

                </div>
                <div className="w-full mt-auto text-right">
                    <div className="text-lg text-blue-100 p-4 rounded-lg bg-slate-800/50 border border-blue-800 inline-block">Back to Menu</div>
                </div>
            </div>
        </Screen>
    );
};

export default BalanceScreen;