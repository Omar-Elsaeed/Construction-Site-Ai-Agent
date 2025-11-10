import React from 'react';
import { Project } from '../types';
import { StatCard } from './dashboard/StatCard';
import { ProjectStatusChart } from './dashboard/ProjectStatusChart';
import { TaskPriorityChart } from './dashboard/TaskPriorityChart';
import { AttentionList } from './dashboard/AttentionList';
import { ActivityFeed } from './dashboard/ActivityFeed';

// Icons for Stat Cards
const FolderIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"></path></svg>;
const ClockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"></path></svg>;
const AlertIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"></path></svg>;
const ClipboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"></path></svg>;

interface DashboardProps {
    projects: Project[];
}

export const Dashboard: React.FC<DashboardProps> = ({ projects }) => {
    const totalProjects = projects.length;
    const activeProjects = projects.filter(p => p.status === 'In Progress').length;
    const needsReview = projects.filter(p => p.status === 'Needs Review').length;
    const overdueTasks = projects.flatMap(p => p.report?.tasks || []).filter(t => t.priority === 'high' && t.status !== 'completed').length;

    return (
        <div className="w-full space-y-6">
             {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={<FolderIcon />} title="Total Projects" value={totalProjects.toString()} color="cyan" />
                <StatCard icon={<ClockIcon />} title="Active Projects" value={activeProjects.toString()} color="blue" />
                <StatCard icon={<AlertIcon />} title="Needs Review" value={needsReview.toString()} color="amber" />
                <StatCard icon={<ClipboardIcon />} title="High-Prio Tasks" value={overdueTasks.toString()} color="pink" />
            </div>
            
            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-2 bg-slate-800/50 border border-slate-800 p-6 rounded-2xl">
                    <h3 className="text-lg font-bold text-white mb-4">Project Status</h3>
                    <ProjectStatusChart projects={projects} />
                </div>
                <div className="lg:col-span-3 bg-slate-800/50 border border-slate-800 p-6 rounded-2xl">
                    <h3 className="text-lg font-bold text-white mb-4">Task Workload by Priority</h3>
                    <TaskPriorityChart projects={projects} />
                </div>
            </div>

            {/* Lists */}
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-slate-800/50 border border-slate-800 p-6 rounded-2xl">
                    <h3 className="text-lg font-bold text-white mb-4">Needs Attention</h3>
                    <AttentionList projects={projects} />
                </div>
                <div className="bg-slate-800/50 border border-slate-800 p-6 rounded-2xl">
                    <h3 className="text-lg font-bold text-white mb-4">Recent Activity</h3>
                    <ActivityFeed projects={projects} />
                </div>
            </div>
        </div>
    )
}
