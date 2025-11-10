import React from 'react';
import { Integration } from '../../types';

interface IntegrationCardProps {
    integration: Integration;
    onToggle: () => void;
}

export const IntegrationCard: React.FC<IntegrationCardProps> = ({ integration, onToggle }) => {
    return (
        <div className="bg-slate-800/50 border border-slate-800 rounded-2xl p-6 flex flex-col group">
            <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-lg flex items-center justify-center bg-white/10 p-2 border border-slate-700">
                    <img src={integration.logoUrl} alt={`${integration.name} logo`} className="w-full h-full object-contain" />
                </div>
                <div className={`text-xs font-semibold px-3 py-1 rounded-full ${integration.connected ? 'bg-teal-500/10 text-teal-400' : 'bg-slate-700 text-slate-300'}`}>
                    {integration.connected ? 'Connected' : 'Not Connected'}
                </div>
            </div>
            <div className="mt-4 flex-grow">
                <h3 className="font-bold text-white text-lg">{integration.name}</h3>
                <p className="text-slate-400 text-sm mt-1">{integration.description}</p>
            </div>
            <div className="mt-6">
                 <button 
                    onClick={onToggle}
                    className={`w-full px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${
                        integration.connected 
                        ? 'bg-slate-700 text-slate-300 hover:bg-red-600/50 hover:text-red-300' 
                        : 'bg-cyan-600 text-white hover:bg-cyan-500'
                    }`}
                >
                    {integration.connected ? 'Disconnect' : 'Connect'}
                </button>
            </div>
        </div>
    );
};