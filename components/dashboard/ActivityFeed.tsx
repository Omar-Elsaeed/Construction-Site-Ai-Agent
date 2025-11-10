import React from 'react';
import { Project } from '../../types';

export const ActivityFeed: React.FC<{ projects: Project[] }> = ({ projects }) => {
    // Simple sort by date for recent activity
    const recentProjects = [...projects].sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()).slice(0, 5);

    return (
         <ul className="space-y-4">
            {recentProjects.map((project, index) => (
                <li key={project.id} className="flex items-start">
                    <div className="flex-shrink-0">
                         <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ${index === 0 ? 'bg-cyan-400 ring-4 ring-cyan-500/20' : 'bg-slate-600'}`}></div>
                         {index < recentProjects.length - 1 && <div className="w-px h-10 bg-slate-700 mx-auto"></div>}
                    </div>
                    <div className="ml-4">
                        <p className="font-semibold text-white">{project.name} was updated</p>
                        <p className="text-xs text-slate-400">{project.lastUpdated}</p>
                    </div>
                </li>
            ))}
        </ul>
    )
}
