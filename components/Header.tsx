import React from 'react';
import { Project, AppView } from '../types';

const SearchIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path></svg>;
const BellIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"></path></svg>;

interface HeaderProps {
    project: Project | null | undefined;
    activeView: AppView;
}

export const Header: React.FC<HeaderProps> = ({ project, activeView }) => {
    const getTitle = () => {
        switch(activeView) {
            case 'dashboard': return 'Dashboard';
            case 'templates': return 'Report Templates';
            case 'agents': return 'Manage AI Agents';
            case 'integrations': return 'App Integrations';
            case 'support': return 'Help & Support';
            case 'settings': return 'Settings';
            case 'projects':
            default:
                return project?.name || 'Welcome';
        }
    }

    const getBreadcrumbs = () => {
        switch(activeView) {
            case 'dashboard': return <span className="text-cyan-400">Dashboard</span>;
            case 'templates': return <span className="text-cyan-400">Templates</span>;
            case 'agents': return <span className="text-cyan-400">Agents</span>;
            case 'integrations': return <span className="text-cyan-400">Integrations</span>;
            case 'support': return <span className="text-cyan-400">Help & Support</span>;
            case 'settings': return <span className="text-cyan-400">Settings</span>;
            case 'projects':
            default:
                return <>Projects / <span className="text-cyan-400">{project?.name || 'Select a Project'}</span></>
        }
    }

  return (
    <header className="bg-[#111c33]/80 backdrop-blur-sm sticky top-0 z-10 h-24 flex-shrink-0 flex items-center justify-between px-4 md:px-6 lg:px-8 border-b border-slate-800">
        <div>
            <p className="text-sm text-slate-400">{getBreadcrumbs()}</p>
            <h1 className="text-3xl font-bold text-white mt-1">{getTitle()}</h1>
        </div>
        <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
                <SearchIcon className="absolute top-1/2 left-3 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input type="text" placeholder="Search..." className="bg-slate-800/50 border border-slate-700 rounded-full h-10 pl-10 pr-4 w-64 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition" />
            </div>
            <button className="p-2 rounded-full hover:bg-slate-800 transition-colors">
                <BellIcon className="w-6 h-6 text-slate-400"/>
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 ring-2 ring-offset-2 ring-offset-[#111c33] ring-cyan-500">
                {/* Placeholder for user avatar */}
            </div>
        </div>
    </header>
  );
};