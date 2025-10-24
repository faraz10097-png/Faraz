import React from 'react';

interface SideButtonProps {
    onClick?: () => void;
}

const SideButton: React.FC<SideButtonProps> = ({ onClick }) => {
    const hasAction = !!onClick;

    return (
        <button
            onClick={onClick}
            disabled={!hasAction}
            className={`w-12 h-8 bg-gray-600 rounded-md border-b-2 transition-all duration-150 ${
                hasAction
                    ? 'border-gray-900 hover:bg-gray-500 active:bg-gray-700 active:border-b-0 active:mt-0.5 cursor-pointer'
                    : 'border-gray-800'
            }`}
            aria-hidden={!hasAction}
        />
    );
};

export default SideButton;
