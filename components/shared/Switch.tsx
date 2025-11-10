import React from 'react';

interface SwitchProps {
    checked: boolean;
    onChange: () => void;
}

export const Switch: React.FC<SwitchProps> = ({ checked, onChange }) => {
    return (
        <button
            onClick={onChange}
            role="switch"
            aria-checked={checked}
            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 ${
                checked ? 'bg-cyan-600' : 'bg-slate-700'
            }`}
        >
            <span
                className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-300 ${
                    checked ? 'translate-x-6' : 'translate-x-1'
                }`}
            />
        </button>
    );
};
