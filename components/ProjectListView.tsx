import React from 'react';
import { Project, ProjectStatus } from '../types';

const getStatusIndicatorColor = (status: ProjectStatus) => {
    switch (status) {
        case 'Completed': return 'bg-teal-500';
        case 'In Progress': return 'bg-cyan-500';
        case 'Needs Review': return 'bg-amber-500';
        default: return 'bg-slate-500';
    }
};

interface ProjectCardProps {
    project: Project;
    isSelected: boolean;
    onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, isSelected, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-[#111c33] ${
            isSelected 
                ? 'bg-slate-700/50 border-cyan-500 shadow-lg' 
                : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800 hover:border-slate-600'
        }`}
    >
        <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-white truncate">{project.name}</h3>
            <div className={`flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${
                isSelected ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-700 text-slate-300'
            }`}>
                <div className={`w-2 h-2 rounded-full mr-2 ${getStatusIndicatorColor(project.status)}`}></div>
                {project.status}
            </div>
        </div>
        <p className="text-sm text-slate-400">Last updated: {project.lastUpdated}</p>
    </button>
);

interface ProjectListViewProps {
    projects: Project[];
    selectedProjectId: string | null;
    onSelectProject: (id: string) => void;
    onNewProject: () => void;
}

export const ProjectListView: React.FC<ProjectListViewProps> = ({ projects, selectedProjectId, onSelectProject, onNewProject }) => {
    return (
        <div className="w-[380px] flex-shrink-0 bg-[#111c33] border-r border-slate-800 flex flex-col">
            <div className="p-6 h-24 border-b border-slate-800 flex justify-end items-center">
                <button 
                    onClick={onNewProject} 
                    className="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-400 hover:to-blue-500 transition-all transform hover:scale-105"
                >
                    + New Report
                </button>
            </div>
            <div className="flex-grow overflow-y-auto p-4 space-y-3">
                {projects.map(p => (
                    <ProjectCard
                        key={p.id}
                        project={p}
                        isSelected={p.id === selectedProjectId}
                        onClick={() => onSelectProject(p.id)}
                    />
                ))}
            </div>
        </div>
    );
};
