import React, { useState } from 'react';
import { ProfileSettings } from './settings/ProfileSettings';
import { BillingSettings } from './settings/BillingSettings';
import { TeamSettings } from './settings/TeamSettings';

type SettingsView = 'profile' | 'billing' | 'team';

const UserIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg>;
const CreditCardIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"></path></svg>;
const GroupIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"></path></svg>;

export const SettingsPage: React.FC = () => {
    const [activeView, setActiveView] = useState<SettingsView>('profile');

    const NavItem = ({ view, label, icon }: { view: SettingsView, label: string, icon: React.ReactNode }) => (
        <button
            onClick={() => setActiveView(view)}
            className={`flex items-center w-full text-left px-4 py-3 rounded-lg transition-colors ${
                activeView === view ? 'bg-slate-700/50 text-white' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
            }`}
        >
            {icon}
            <span className="ml-3 font-semibold">{label}</span>
        </button>
    );

    const renderContent = () => {
        switch (activeView) {
            case 'profile': return <ProfileSettings />;
            case 'billing': return <BillingSettings />;
            case 'team': return <TeamSettings />;
            default: return null;
        }
    }

    return (
        <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
                <nav className="space-y-2">
                    <NavItem view="profile" label="Profile" icon={<UserIcon className="w-5 h-5" />} />
                    <NavItem view="billing" label="Billing" icon={<CreditCardIcon className="w-5 h-5" />} />
                    <NavItem view="team" label="Team" icon={<GroupIcon className="w-5 h-5" />} />
                </nav>
            </div>
            <div className="md:col-span-3 bg-slate-800/50 border border-slate-800 rounded-2xl p-6 lg:p-8">
                {renderContent()}
            </div>
        </div>
    );
};