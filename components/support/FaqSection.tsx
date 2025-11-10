import React, { useState } from 'react';

const faqs = [
    {
        q: 'How do I create a new report?',
        a: 'From the "Projects" view, click the "+ New Report" button. This will open a modal where you can enter the project name and provide site data via voice, text, or by uploading an image of a handwritten log.'
    },
    {
        q: 'What is "Analysis Mode"?',
        a: 'Analysis Mode lets you choose the AI model for your report. "Fast" is quickest for simple logs, "Standard" is recommended for most reports, and "Deep" uses our most powerful model for complex inputs, which may take longer.'
    },
    {
        q: 'Can I add a task manually?',
        a: 'Yes. In the "Tasks" tab of a project report, click the "+ Add Task" button. You can then fill in the description, priority, and status for the new task.'
    },
    {
        q: 'How do I export a report?',
        a: 'Once you have a report open, click the "Export PDF" button at the top right of the report panel. This will generate and download a PDF copy of the current report view.'
    },
    {
        q: 'What does "Sync to Salesforce" do?',
        a: 'This feature (currently a simulation) pushes the structured report data from ConestAI directly into your Salesforce instance, creating or updating records automatically to save you time on data entry.'
    }
];

const SearchIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path></svg>;

const FaqItem: React.FC<{ q: string, a: string }> = ({ q, a }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-slate-700/50">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-left p-4 hover:bg-slate-700/30">
                <span className="font-semibold text-white">{q}</span>
                <svg className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
            </button>
            {isOpen && (
                <div className="p-4 pt-0 text-slate-300">
                    <p className="text-sm">{a}</p>
                </div>
            )}
        </div>
    )
}

export const FaqSection: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredFaqs = faqs.filter(faq => 
        faq.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
        faq.a.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="h-full flex flex-col">
            <h3 className="text-lg font-bold text-white mb-4">Frequently Asked Questions</h3>
            <div className="relative mb-4">
                <SearchIcon className="absolute top-1/2 left-3 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input 
                    type="text" 
                    placeholder="Search FAQs..." 
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full h-10 bg-slate-900/80 border border-slate-700 rounded-lg pl-10 pr-4 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                />
            </div>
            <div className="flex-1 overflow-y-auto -mr-4 pr-4">
                {filteredFaqs.length > 0 ? (
                    filteredFaqs.map(faq => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)
                ) : (
                    <p className="text-center text-slate-500 mt-8">No results found.</p>
                )}
            </div>
        </div>
    )
}
