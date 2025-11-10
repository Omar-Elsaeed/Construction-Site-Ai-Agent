import React from 'react';
import { Project } from '../../types';

export const AttentionList: React.FC<{ projects: Project[] }> = ({ projects }) => {
    const attentionProjects = projects.filter(p => p.status === 'Needs Review').slice(0, 5); // Show top 5

    if (attentionProjects.length === 0) {
        return <div className="text-center text-slate-500 py-10">All clear! No projects need immediate review.</div>
    }

    return (
        <ul className="space-y-3">
            {attentionProjects.map(project => (
                <li key={project.id} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                    <div>
                        <p className="font-semibold text-white">{project.name}</p>
                        <p className="text-xs text-slate-400">Updated: {project.lastUpdated}</p>
                    </div>
                    <button className="px-3 py-1 text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full hover:bg-amber-500/20">
                        Review
                    </button>
                </li>
            ))}
        </ul>
    )
}
