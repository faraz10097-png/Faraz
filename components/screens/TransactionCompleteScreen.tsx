import React, { useEffect } from 'react';
import Screen from '../Screen';
import CheckIcon from '../icons/CheckIcon';
import XIcon from '../icons/XIcon';
import { playSound, SoundType } from '../../utils/sound';

interface TransactionCompleteScreenProps {
    status: 'success' | 'error' | null;
    message: string | null;
    balance: number;
}

const TransactionCompleteScreen: React.FC<TransactionCompleteScreenProps> = ({ status, message, balance }) => {
    useEffect(() => {
        if (status === 'success' && message && !message.toLowerCase().includes('withdrew')) {
            playSound(SoundType.SUCCESS);
        } else if (status === 'error') {
            playSound(SoundType.ERROR);
        }
    }, [status, message]);

    return (
        <Screen>
            <div className="flex flex-col items-center justify-center h-full text-center">
                {status === 'success' ? (
                    <CheckIcon className="w-24 h-24 text-cyan-400 mb-4" />
                ) : (
                    <XIcon className="w-24 h-24 text-red-500 mb-4" />
                )}
                <h2 className={`text-3xl font-bold mb-4 ${status === 'success' ? 'text-white' : 'text-red-500'}`}>
                    {status === 'success' ? 'Transaction Successful' : 'Transaction Failed'}
                </h2>
                <p className="text-lg text-blue-200 mb-6">{message}</p>

                {status === 'success' && (
                    <div className="bg-slate-800 border border-blue-700 p-4 rounded-lg">
                        <p className="text-lg text-blue-200">New Balance:</p>
                        <p className="text-3xl font-bold text-white">${balance.toFixed(2)}</p>
                    </div>
                )}
                 <div className="w-full mt-auto text-right">
                    <div className="text-lg text-blue-100 p-4 rounded-lg bg-slate-800/50 border border-blue-800 inline-block">Return to Menu</div>
                </div>
            </div>
        </Screen>
    );
};

export default TransactionCompleteScreen;