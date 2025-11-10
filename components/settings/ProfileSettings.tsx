import React from 'react';

export const ProfileSettings: React.FC = () => {
    return (
        <div>
            <h2 className="text-2xl font-bold text-white mb-1">Profile</h2>
            <p className="text-slate-400 mb-6">Manage your personal information and password.</p>
            <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                        <input type="text" id="fullName" defaultValue="John Doe" className="w-full p-3 bg-slate-900/80 border border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 transition" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                        <input type="email" id="email" defaultValue="john.doe@example.com" className="w-full p-3 bg-slate-900/80 border border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 transition" />
                    </div>
                </div>
                 <div>
                    <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                    <input type="password" id="password" placeholder="••••••••" className="w-full p-3 bg-slate-900/80 border border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 transition" />
                </div>
                <div className="pt-4 flex justify-end">
                    <button type="submit" className="px-6 py-2.5 font-semibold text-white bg-cyan-600 rounded-lg hover:bg-cyan-500 transition">Save Changes</button>
                </div>
            </form>
        </div>
    );
}