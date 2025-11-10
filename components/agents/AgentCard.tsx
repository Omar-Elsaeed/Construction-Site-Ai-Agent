import React from 'react';
import { Agent } from '../../types';
import { Switch } from '../shared/Switch';

interface AgentCardProps {
    agent: Agent;
    onToggle: () => void;
}

export const AgentCard: React.FC<AgentCardProps> = ({ agent, onToggle }) => {
    return (
        <div className={`bg-slate-800/50 border border-slate-800 rounded-2xl p-5 transition-all duration-300 ${agent.active ? 'shadow-lg shadow-cyan-500/10' : ''}`}>
            <div className="flex justify-between items-start">
                <div className="w-16 h-16 rounded-full p-1 bg-gradient-to-br from-slate-700 to-slate-900">
                    <img src={agent.avatarUrl} alt={agent.name} className="w-full h-full rounded-full bg-slate-600" />
                </div>
                 <Switch
                    checked={agent.active}
                    onChange={onToggle}
                />
            </div>
            <div className="mt-4">
                <h3 className="font-bold text-white">{agent.name}</h3>
                <p className="text-sm text-slate-400">{agent.specialty}</p>
            </div>
        </div>
    );
};
