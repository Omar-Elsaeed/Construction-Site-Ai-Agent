import React from 'react';

export const BillingSettings: React.FC = () => {
    return (
        <div>
            <h2 className="text-2xl font-bold text-white mb-1">Billing</h2>
            <p className="text-slate-400 mb-6">Manage your subscription and payment details.</p>
            
            <div className="space-y-6">
                {/* Current Plan */}
                <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="font-semibold text-white">Pro Plan</h3>
                            <p className="text-sm text-slate-400">Next payment of $99 on Aug 1, 2024</p>
                        </div>
                        <button className="px-4 py-2 text-sm font-semibold bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition">Change Plan</button>
                    </div>
                </div>

                {/* Payment Method */}
                <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700">
                     <div className="flex justify-between items-center">
                        <div>
                            <h3 className="font-semibold text-white">Payment Method</h3>
                            <p className="text-sm text-slate-400">Visa ending in 1234</p>
                        </div>
                        <button className="px-4 py-2 text-sm font-semibold bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition">Update</button>
                    </div>
                </div>

                {/* Billing History */}
                <div>
                    <h3 className="font-semibold text-white mb-2">Billing History</h3>
                    <ul className="divide-y divide-slate-700">
                        <li className="py-3 flex justify-between items-center text-sm">
                            <span className="text-slate-300">July 1, 2024</span>
                            <span className="text-white">$99.00</span>
                            <a href="#" className="text-cyan-400 hover:underline">Download</a>
                        </li>
                         <li className="py-3 flex justify-between items-center text-sm">
                            <span className="text-slate-300">June 1, 2024</span>
                            <span className="text-white">$99.00</span>
                             <a href="#" className="text-cyan-400 hover:underline">Download</a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};