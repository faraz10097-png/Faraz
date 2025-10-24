import React from 'react';
import Screen from '../Screen';
import { MAX_PIN_LENGTH } from '../../constants';
import CardIcon from '../icons/CardIcon';

interface PinScreenProps {
    pin: string;
    message: string | null;
    isLoading: boolean;
}

const PinScreen: React.FC<PinScreenProps> = ({ pin, message, isLoading }) => {
    return (
        <Screen>
            <div className="flex flex-col items-center justify-center h-full text-center">
                <CardIcon className="w-24 h-24 text-cyan-300 mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">Welcome</h2>
                <p className="text-lg text-blue-200 mb-6">Please enter your PIN</p>
                <div className="flex items-center justify-center space-x-3 h-16">
                    {isLoading ? (
                        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-cyan-300"></div>
                    ) : (
                        Array.from({ length: MAX_PIN_LENGTH }).map((_, index) => (
                            <div key={index} className={`w-6 h-6 rounded-full transition-colors duration-200 ${index < pin.length ? 'bg-cyan-400' : 'bg-slate-700 border border-blue-800'}`}></div>
                        ))
                    )}
                </div>
                {message && <p className={`mt-4 text-lg font-semibold ${message.includes('Invalid') ? 'text-red-400' : 'text-yellow-300'}`}>{message}</p>}
            </div>
        </Screen>
    );
};

export default PinScreen;