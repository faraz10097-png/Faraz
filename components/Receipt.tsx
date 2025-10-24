import React from 'react';
import { ReceiptData } from '../types';

interface ReceiptProps {
    data: ReceiptData;
}

const Receipt: React.FC<ReceiptProps> = ({ data }) => {
    const { type, account, date, amount, newBalance } = data;

    const formatDate = (d: Date) => {
        return d.toLocaleString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
    };

    return (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] bg-white text-black font-mono text-xs p-2 shadow-lg rounded-t-sm animate-print-receipt origin-bottom filter drop-shadow(0 2px 3px rgba(0,0,0,0.4))">
            <div className="text-center border-b border-dashed border-gray-400 pb-1">
                <h3 className="font-bold text-cyan-700">Faraz Ahmed Bank</h3>
                <p>TRANSACTION RECORD</p>
            </div>
            <div className="py-1 border-b border-dashed border-gray-400">
                <p>DATE: {formatDate(date)}</p>
                <p>HOLDER: {account.name}</p>
                <p>ACCOUNT: **** **** **** {account.accountNumber.slice(-4)}</p>
            </div>
            <div className="py-1">
                <p className="font-bold text-center text-sm mb-1">{type.toUpperCase()}</p>
                <div className="flex justify-between">
                    <span>AMOUNT:</span>
                    <span>${amount.toFixed(2)}</span>
                </div>
                 <div className="flex justify-between font-bold mt-1">
                    <span>NEW BALANCE:</span>
                    <span>${newBalance.toFixed(2)}</span>
                </div>
            </div>
             <div className="text-center border-t border-dashed border-gray-400 pt-1 mt-1">
                <p>Thank you for your transaction!</p>
            </div>
        </div>
    );
};

export default Receipt;