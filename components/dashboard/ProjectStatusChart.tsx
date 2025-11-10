import React from 'react';
import { Project, ProjectStatus } from '../../types';

interface ChartData {
    name: ProjectStatus;
    value: number;
    color: string;
}

export const ProjectStatusChart: React.FC<{ projects: Project[] }> = ({ projects }) => {
    const statusCounts = projects.reduce((acc, project) => {
        acc[project.status] = (acc[project.status] || 0) + 1;
        return acc;
    }, {} as Record<ProjectStatus, number>);

    // FIX: The original one-liner caused a type error because TypeScript couldn't apply
    // the contextual type `ChartData[]` to the array literal before the `.filter()` call.
    // This led to the `name` property being widened to `string` instead of `ProjectStatus`.
    // By defining the typed array first, we provide the correct context.
    const dataItems: ChartData[] = [
        { name: 'In Progress', value: statusCounts['In Progress'] || 0, color: '#22d3ee' }, // cyan-400
        { name: 'Completed', value: statusCounts['Completed'] || 0, color: '#2dd4bf' }, // teal-400
        { name: 'Needs Review', value: statusCounts['Needs Review'] || 0, color: '#f59e0b' }, // amber-500
    ];
    const data = dataItems.filter(d => d.value > 0);

    const total = data.reduce((sum, item) => sum + item.value, 0);
    if (total === 0) {
        return <div className="flex items-center justify-center h-full text-slate-500">No project data available.</div>;
    }

    let accumulated = 0;
    const segments = data.map(item => {
        const percentage = (item.value / total) * 100;
        const dashArray = 2 * Math.PI * 20; // Circumference
        const dashOffset = dashArray * (1 - percentage / 100);
        const rotation = accumulated * 3.6; // 360/100
        accumulated += percentage;
        return { ...item, percentage, dashArray, dashOffset, rotation };
    });

    return (
        <div className="flex flex-col md:flex-row items-center justify-center h-full gap-6">
            <div className="relative w-48 h-48">
                {segments.map(seg => (
                    <svg key={seg.name} className="absolute top-0 left-0 w-full h-full" viewBox="0 0 44 44" style={{ transform: `rotate(${seg.rotation}deg)` }}>
                        <circle cx="22" cy="22" r="20" fill="transparent" stroke={seg.color} strokeWidth="4" strokeDasharray={seg.dashArray} strokeDashoffset={seg.dashOffset} transform="rotate(-90 22 22)" />
                    </svg>
                ))}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-white">{total}</span>
                    <span className="text-sm text-slate-400">Total</span>
                </div>
            </div>
            <div className="space-y-3">
                {data.map(item => (
                    <div key={item.name} className="flex items-center text-sm">
                        <div className="w-3 h-3 rounded-sm mr-2" style={{ backgroundColor: item.color }}></div>
                        <span className="text-slate-300">{item.name}</span>
                        <span className="ml-auto font-semibold text-white">{item.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
