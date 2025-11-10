import React from 'react';
import { Template } from '../types';
import { TemplateCard } from './templates/TemplateCard';

interface TemplatesPageProps {
    templates: Template[];
    onUseTemplate: (content: string) => void;
}

const SearchIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path></svg>;

export const TemplatesPage: React.FC<TemplatesPageProps> = ({ templates, onUseTemplate }) => {
    const [searchTerm, setSearchTerm] = React.useState('');

    const filteredTemplates = templates.filter(t => 
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        t.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-6">
                <p className="text-slate-400">Select a template to quickly start a new report.</p>
                <div className="relative">
                    <SearchIcon className="absolute top-1/2 left-3 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input 
                        type="text" 
                        placeholder="Search templates..." 
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="bg-slate-800/50 border border-slate-700 rounded-full h-10 pl-10 pr-4 w-64 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition" 
                    />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTemplates.map(template => (
                    <TemplateCard 
                        key={template.id} 
                        template={template} 
                        onUse={() => onUseTemplate(template.content)}
                    />
                ))}
            </div>
        </div>
    );
}
