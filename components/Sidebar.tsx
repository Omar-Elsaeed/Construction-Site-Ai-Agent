import React from 'react';
import { AppView } from '../types';

const HardHatIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.6,13.5c-0.8,0-1.5-0.3-2.1-0.9l-1-1c-0.6-0.6-1.3-0.9-2.1-0.9H8.6c-0.8,0-1.5-0.3-2.1-0.9l-1-1 C4.9,9.3,4.2,9,3.4,9H2v2h1.4c0.4,0,0.8,0.2,1.1,0.5l1,1c0.3,0.3,0.7,0.5,1.1,0.5h7.8c0.4,0,0.8,0.2,1.1,0.5l1,1 c0.3,0.3,0.7,0.5,1.1,0.5H22v-2H20.6z"/>
      <path d="M12,2C8.1,2,5,5.1,5,9v2.6c0,0.8,0.3,1.5,0.9,2.1l1,1C7.2,15.1,7.5,15,7.8,15h8.4c0.3,0,0.6,0.1,0.9,0.3l1-1 c0.6-0.6,0.9-1.3,0.9-2.1V9C19,5.1,15.9,2,12,2z M12,4c2.8,0,5,2.2,5,5s-2.2,5-5,5s-5-2.2-5-5S9.2,4,12,4z"/>
    </svg>
);
const DashboardIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M13 3v6h8V3h-8zM3 13v8h8v-8H3zm6 6H5v-4h4v4zm-6-8h8V3H3v8zm2-6h4v4H5V5zm10 8h8v8h-8v-8zm2 6h4v-4h-4v4z"></path></svg>;
const FolderIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"></path></svg>;
const SettingsIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"></path></svg>;
const SupportIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"></path></svg>;
const TemplatesIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M21.99 8c0-.55-.45-1-1-1h-8v10h8c.55 0 1-.45 1-1V8zM3 17h8V7H3c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1zm-1-9c0-.55.45-1 1-1h8v10H3c-.55 0-1-.45-1-1V8z"></path></svg>;
const AgentsIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg>;
const IntegrationsIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"></path></svg>;


interface NavItemProps {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    onClick: () => void;
}
const NavItem: React.FC<NavItemProps> = ({ icon, label, active = false, onClick }) => (
    <button onClick={onClick} className={`relative flex flex-col items-center justify-center p-3 rounded-lg transition-colors duration-200 group w-16 h-16 ${
        active 
        ? 'bg-cyan-500/10 text-cyan-400' 
        : 'text-slate-500 hover:bg-slate-800 hover:text-slate-300'
    }`} title={label}>
        {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-cyan-400 rounded-r-full"></div>}
        {icon}
        <span className="mt-1 text-xs font-medium">{label}</span>
    </button>
);

interface SidebarProps {
    activeView: AppView;
    setActiveView: (view: AppView) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
    return (
        <aside className="w-24 flex-shrink-0 bg-[#111c33] p-4 flex flex-col items-center justify-between border-r border-slate-800">
            <div>
                <div className="flex items-center justify-center h-16 w-16 mb-8">
                    <HardHatIcon className="h-10 w-10 text-cyan-400" />
                </div>
                <nav className="space-y-4">
                    <NavItem icon={<DashboardIcon className="w-6 h-6" />} label="Dashboard" active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
                    <NavItem icon={<FolderIcon className="w-6 h-6" />} label="Projects" active={activeView === 'projects'} onClick={() => setActiveView('projects')} />
                    <NavItem icon={<TemplatesIcon className="w-6 h-6" />} label="Templates" active={activeView === 'templates'} onClick={() => setActiveView('templates')} />
                    <NavItem icon={<AgentsIcon className="w-6 h-6" />} label="Agents" active={activeView === 'agents'} onClick={() => setActiveView('agents')} />
                    <NavItem icon={<IntegrationsIcon className="w-6 h-6" />} label="Integrations" active={activeView === 'integrations'} onClick={() => setActiveView('integrations')} />
                    <NavItem icon={<SupportIcon className="w-6 h-6" />} label="Support" active={activeView === 'support'} onClick={() => setActiveView('support')} />
                </nav>
            </div>
            <nav>
                <NavItem icon={<SettingsIcon className="w-6 h-6" />} label="Settings" active={activeView === 'settings'} onClick={() => setActiveView('settings')} />
            </nav>
        </aside>
    );
}