import React from 'react';
import Screen from '../Screen';
import AtmButton from '../AtmButton';

interface WithdrawScreenProps {
    onWithdraw: (amount: number) => void;
    balance: number;
    amount: string;
}

const WithdrawScreen: React.FC<WithdrawScreenProps> = ({ onWithdraw, balance, amount }) => {
    const presetAmounts = [20, 40, 60, 100, 200, 500];

    return (
        <Screen title="Withdraw Cash">
             <div className="flex flex-col h-full">
                <div className="text-center mb-4">
                    <p className="text-lg text-blue-200">Current Balance:</p>
                    <p className="text-3xl font-bold text-white">${balance.toFixed(2)}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    {presetAmounts.map(val => (
                        <AtmButton key={val} onClick={() => onWithdraw(val)}>
                            ${val}
                        </AtmButton>
                    ))}
                </div>

                <div className="mt-4 text-center">
                    <label htmlFor="amount" className="text-lg text-blue-200 mb-2 block">Or Enter Amount:</label>
                    <div className="bg-slate-800 border-2 border-blue-700 p-2 rounded-lg text-4xl font-bold text-white w-full text-right mb-2 min-h-[60px] tracking-wider">
                       <span className="text-cyan-400">$</span>{amount || '0'}
                    </div>
                </div>
                
                <div className="mt-auto text-right">
                    <div className="text-lg text-blue-100 p-4 rounded-lg bg-slate-800/50 border border-blue-800 inline-block">Back to Menu</div>
                </div>
            </div>
        </Screen>
    );
};

export default WithdrawScreen;