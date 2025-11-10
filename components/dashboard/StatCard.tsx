import React from 'react';

interface StatCardProps {
    icon: React.ReactNode;
    title: string;
    value: string;
    color: 'cyan' | 'blue' | 'amber' | 'pink';
}

const colorClasses = {
    cyan: 'from-cyan-500/20 to-cyan-500/0 text-cyan-400',
    blue: 'from-blue-500/20 to-blue-500/0 text-blue-400',
    amber: 'from-amber-500/20 to-amber-500/0 text-amber-400',
    pink: 'from-pink-500/20 to-pink-500/0 text-pink-400',
};


export const StatCard: React.FC<StatCardProps> = ({ icon, title, value, color }) => {
    return (
        <div className={`bg-slate-800/50 border border-slate-800 p-5 rounded-2xl flex items-center space-x-4`}>
            <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center bg-gradient-to-br ${colorClasses[color]}`}>
                {icon}
            </div>
            <div>
                <p className="text-sm text-slate-400">{title}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
            </div>
        </div>
    );
};
