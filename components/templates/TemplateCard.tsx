import React from 'react';
import { Template } from '../../types';

interface TemplateCardProps {
    template: Template;
    onUse: () => void;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({ template, onUse }) => {
    return (
        <div className="bg-slate-800/50 border border-slate-800 rounded-2xl p-6 flex flex-col hover:border-cyan-500/50 transition-colors duration-300 group">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center bg-slate-700/50 text-cyan-400 mb-4 group-hover:bg-cyan-500/10 transition-colors">
                <template.icon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white text-lg mb-2">{template.name}</h3>
            <p className="text-slate-400 text-sm flex-grow mb-4">{template.description}</p>
            <button 
                onClick={onUse}
                className="w-full mt-auto px-4 py-2 text-sm font-semibold bg-slate-700 text-slate-300 rounded-lg hover:bg-cyan-600 hover:text-white transition-colors"
            >
                Use Template
            </button>
        </div>
    );
}
