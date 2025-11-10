import React from 'react';

interface ContactCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export const ContactCard: React.FC<ContactCardProps> = ({ icon, title, description }) => {
    return (
        <div className="flex items-center p-4 bg-slate-800/50 border border-slate-800 rounded-2xl hover:bg-slate-800 transition-colors">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center bg-slate-700/50 text-cyan-400">
                {icon}
            </div>
            <div className="ml-4">
                <p className="font-semibold text-white">{title}</p>
                <p className="text-sm text-slate-400">{description}</p>
            </div>
        </div>
    );
};
