import React from 'react';
import { Project, TaskPriority } from '../../types';

export const TaskPriorityChart: React.FC<{ projects: Project[] }> = ({ projects }) => {
    const priorityCounts = projects
        .flatMap(p => p.report?.tasks || [])
        .reduce((acc, task) => {
            acc[task.priority] = (acc[task.priority] || 0) + 1;
            return acc;
        }, {} as Record<TaskPriority, number>);

    const data = [
        { name: 'High', value: priorityCounts.high || 0, color: 'bg-pink-500' },
        { name: 'Medium', value: priorityCounts.medium || 0, color: 'bg-amber-500' },
        { name: 'Low', value: priorityCounts.low || 0, color: 'bg-teal-500' },
    ];

    const maxValue = Math.max(...data.map(d => d.value), 1); // Avoid division by zero

    return (
        <div className="w-full h-full flex flex-col justify-end space-y-2">
            {data.map(item => (
                <div key={item.name} className="flex items-center gap-4">
                    <span className="text-sm text-slate-400 w-16 text-right">{item.name}</span>
                    <div className="flex-1 bg-slate-700/50 rounded-full h-6 flex items-center">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                            style={{ width: `${(item.value / maxValue) * 100}%` }}
                        ></div>
                    </div>
                    <span className="text-sm font-semibold text-white w-8">{item.value}</span>
                </div>
            ))}
        </div>
    );
};
