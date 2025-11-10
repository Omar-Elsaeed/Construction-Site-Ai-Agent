import React from 'react';

const teamMembers = [
    { name: 'John Doe', email: 'john.doe@example.com', role: 'Admin' },
    { name: 'Jane Smith', email: 'jane.smith@example.com', role: 'Member' },
    { name: 'Sam Wilson', email: 'sam.wilson@example.com', role: 'Member' },
];

export const TeamSettings: React.FC = () => {
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-1">Team Members</h2>
                    <p className="text-slate-400">Manage who has access to this workspace.</p>
                </div>
                 <button className="px-4 py-2.5 font-semibold text-sm text-white bg-cyan-600 rounded-lg hover:bg-cyan-500 transition">Invite Member</button>
            </div>

            <div className="bg-slate-900/50 rounded-xl border border-slate-700">
                <ul className="divide-y divide-slate-700">
                    {teamMembers.map((member, index) => (
                        <li key={index} className="p-4 flex justify-between items-center">
                            <div>
                                <p className="font-semibold text-white">{member.name}</p>
                                <p className="text-sm text-slate-400">{member.email}</p>
                            </div>
                            <div className="flex items-center space-x-4">
                                <span className="text-sm text-slate-400">{member.role}</span>
                                <button className="text-slate-500 hover:text-red-400 transition">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};