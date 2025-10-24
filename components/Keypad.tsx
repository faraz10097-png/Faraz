import React from 'react';
import { playSound, SoundType } from '../utils/sound';

interface KeypadButtonProps {
    onClick: () => void;
    children: React.ReactNode;
    className?: string;
    ariaLabel: string;
}

const KeypadButton: React.FC<KeypadButtonProps> = ({ onClick, children, className = '', ariaLabel }) => {
    const handleClick = () => {
        playSound(SoundType.CLICK);
        onClick();
    };

    return (
        <button
            onClick={handleClick}
            aria-label={ariaLabel}
            className={`bg-slate-600 hover:bg-slate-500 active:bg-slate-700 text-white font-bold text-2xl rounded-lg shadow-md flex items-center justify-center transition-all duration-150 border-b-4 border-slate-800 active:border-b-2 active:mt-0.5 h-16 ${className}`}
        >
            {children}
        </button>
    );
};


interface KeypadProps {
    onKeyPress: (key: string) => void;
    onBackspace: () => void;
    onClear: () => void;
    onSubmit: () => void;
}

const Keypad: React.FC<KeypadProps> = ({ onKeyPress, onBackspace, onClear, onSubmit }) => {
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

    return (
        <div className="grid grid-cols-3 gap-3">
            {keys.map(key => (
                <KeypadButton key={key} onClick={() => onKeyPress(key)} ariaLabel={key}>
                    {key}
                </KeypadButton>
            ))}
            <KeypadButton onClick={onClear} className="bg-amber-500 hover:bg-amber-400 border-amber-700 active:border-amber-700 text-black text-lg font-extrabold" ariaLabel="Clear">
                CLEAR
            </KeypadButton>
            <KeypadButton onClick={() => onKeyPress('0')} ariaLabel="0">
                0
            </KeypadButton>
            <KeypadButton onClick={onBackspace} className="bg-red-600 hover:bg-red-500 border-red-800 active:border-red-800 text-lg font-extrabold" ariaLabel="Backspace">
                DEL
            </KeypadButton>
            <KeypadButton onClick={onSubmit} className="col-span-3 bg-cyan-600 hover:bg-cyan-500 border-cyan-800 active:border-cyan-800 text-white text-lg font-extrabold" ariaLabel="Enter">
                ENTER
            </KeypadButton>
        </div>
    );
};

export default Keypad;