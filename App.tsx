import React from 'react';
import { Sidebar } from './components/Sidebar';
import { ProjectListView } from './components/ProjectListView';
import { Header } from './components/Header';
import { ReportPanel } from './components/ReportPanel';
import { NewProjectModal } from './components/NewProjectModal';
import { Dashboard } from './components/Dashboard';
import { SupportPage } from './components/SupportPage';
import { TemplatesPage } from './components/TemplatesPage';
import { AgentsPage } from './components/AgentsPage';
import { IntegrationsPage } from './components/IntegrationsPage';
import { SettingsPage } from './components/SettingsPage';
import { Project, SiteReport, Task, SyncStatus, AnalysisMode, AppView, Template, Agent, Integration } from './types';
import { generateReport, syncToSalesforce } from './services/geminiService';

const ClipboardIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"></path></svg>;
const SafetyIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"></path></svg>;
const ListIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"></path></svg>;
const QualityIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"></path></svg>;
const RFIIcon = ({className}: {className?: string}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1zm-4 6V4c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v13l4-4h9c1.1 0 2-.9 2-2z"></path></svg>;


const MOCK_TEMPLATES: Template[] = [
    { id: 'temp-01', name: 'Daily Site Log', description: 'A standard template for daily progress, crew, and incidents.', icon: ClipboardIcon, content: `Date: [YYYY-MM-DD]\nCrew on Site:\n- [Number] [Trade] (e.g., 5 Electricians)\nWork Completed:\n- \nMaterials Received:\n- \nIssues or Delays:\n- \nSafety Observations:\n- ` },
    { id: 'temp-02', name: 'Safety Inspection', description: 'A checklist for weekly site safety audits and compliance checks.', icon: SafetyIcon, content: `Inspection Date: [YYYY-MM-DD]\nInspector: [Your Name]\nArea Inspected: [e.g., Scaffolding on Level 3]\n\nChecklist:\n- PPE Compliance: [Pass/Fail]\n- Fall Protection in Place: [Pass/Fail]\n\nCorrective Actions Required:\n- ` },
    { id: 'temp-03', name: 'Punch List', description: 'Track remaining tasks and deficiencies before project handover.', icon: ListIcon, content: `Project: [Project Name]\nPunch List Date: [YYYY-MM-DD]\nInspector: [Your Name]\n\nItems to Address:\n- Location: [e.g., Room 101], Issue: [Description of deficiency], Trade: [e.g., Painting]` },
    { id: 'temp-04', name: 'Quality Control Report', description: 'Document QA checks and ensure work meets project standards.', icon: QualityIcon, content: `QC Report Date: [YYYY-MM-DD]\nArea: [e.g., Concrete Slab, 2nd Floor]\nSpecification Reference: [e.g., Spec 03300]\n\nInspection Results:\n- [Check]: [Pass/Fail/N/A]\n- [Check]: [Pass/Fail/N/A]\n\nRemarks:\n-` },
    { id: 'temp-05', name: 'RFI Log', description: 'Log and track all Requests for Information from the field.', icon: RFIIcon, content: `RFI #: [Number]\nDate: [YYYY-MM-DD]\nTo: [e.g., Architect/Engineer]\nFrom: [Your Name]\n\nQuestion:\n[Clearly state your question or the information needed]\n\nRelevant Drawing/Spec:\n-` }
];

const MOCK_AGENTS: Agent[] = [
    { id: 'agent-1', name: 'SiteLog Sentinel', specialty: 'Daily Reporting', avatarUrl: `https://api.dicebear.com/8.x/bottts-neutral/svg?seed=sitelog`, active: true },
    { id: 'agent-2', name: 'Safety Supervisor', specialty: 'Hazard Detection', avatarUrl: `https://api.dicebear.com/8.x/bottts-neutral/svg?seed=safety`, active: true },
    { id: 'agent-3', name: 'QA Validator', specialty: 'Quality Assurance', avatarUrl: `https://api.dicebear.com/8.x/bottts-neutral/svg?seed=qa`, active: false },
    { id: 'agent-4', name: 'Logistics Leo', specialty: 'Material Tracking', avatarUrl: `https://api.dicebear.com/8.x/bottts-neutral/svg?seed=logistics`, active: false },
    { id: 'agent-5', name: 'Compliance Core', specialty: 'Regulatory Checks', avatarUrl: `https://api.dicebear.com/8.x/bottts-neutral/svg?seed=compliance`, active: true },
    { id: 'agent-6', name: 'Schedule Scout', specialty: 'Progress Monitoring', avatarUrl: `https://api.dicebear.com/8.x/bottts-neutral/svg?seed=schedule`, active: false },
];

const MOCK_INTEGRATIONS: Integration[] = [
    { id: 'int-01', name: 'Procore', description: 'Sync reports, tasks, and issues directly with your Procore projects.', logoUrl: 'https://cdn.worldvectorlogo.com/logos/procore-1.svg', connected: true },
    { id: 'int-02', name: 'Autodesk', description: 'Connect with Autodesk Construction Cloud for seamless document management.', logoUrl: 'https://cdn.worldvectorlogo.com/logos/autodesk-construction-cloud.svg', connected: false },
    { id: 'int-03', name: 'Salesforce', description: 'Push project data to Salesforce for CRM and client management.', logoUrl: 'https://cdn.worldvectorlogo.com/logos/salesforce-2.svg', connected: true },
    { id: 'int-04', name: 'Slack', description: 'Get notifications for important report updates and approvals in Slack.', logoUrl: 'https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg', connected: false },
    { id: 'int-05', name: 'Google Drive', description: 'Automatically back up all your PDF reports to a Google Drive folder.', logoUrl: 'https://cdn.worldvectorlogo.com/logos/google-drive-2.svg', connected: false },
    { id: 'int-06', name: 'QuickBooks', description: 'Sync project data for easier invoicing and financial tracking.', logoUrl: 'https://cdn.worldvectorlogo.com/logos/quickbooks-6.svg', connected: false }
];

const MOCK_REPORT: SiteReport = {
    date: '2024-07-29',
    crew_details: ['5 Electricians (Team A)', '3 Plumbers (Team B)', '1 Site Manager (John Doe)'],
    tasks: [
        { id: 'task-1', description: 'Install electrical wiring on the first floor.', priority: 'high', status: 'in_progress' },
        { id: 'task-2', description: 'Complete plumbing rough-in for second-floor bathrooms.', priority: 'high', status: 'completed' },
        { id: 'task-3', description: 'Inspect safety harnesses and scaffolding.', priority: 'medium', status: 'completed' },
        { id: 'task-4', description: 'Schedule concrete pour for the foundation.', priority: 'low', status: 'pending' },
    ],
    issues_or_incidents: 'Minor delay due to late material delivery. No safety incidents reported.',
    weather_conditions: 'Sunny, 28°C, light winds from the southwest.',
    summary: 'Productive day on site. Electrical work on the first floor is well underway, and plumbing rough-in on the second floor is complete. A minor delay was caused by a late material delivery, but the schedule remains on track. All safety inspections passed without issue.'
};

const initialProjects: Project[] = [
    { id: 'proj-001', name: 'Downtown Tower', lastUpdated: '2024-07-29', status: 'In Progress', report: MOCK_REPORT, },
    { id: 'proj-002', name: 'Greenwood Mall', lastUpdated: '2024-07-28', status: 'Completed', report: { ...MOCK_REPORT, date: '2024-07-28', tasks: MOCK_REPORT.tasks.map(t => ({...t, status: 'completed'})) } },
    { id: 'proj-003', name: 'Coastal Bridge', lastUpdated: '2024-07-27', status: 'Needs Review', report: { ...MOCK_REPORT, date: '2024-07-27', tasks: MOCK_REPORT.tasks.slice(0,2)} },
    { id: 'proj-004', name: 'Residential Complex', lastUpdated: '2024-07-26', status: 'In Progress', report: { ...MOCK_REPORT, date: '2024-07-26', tasks: [{id: 'task-5', description: 'Foundation work started.', priority: 'high', status: 'in_progress'}]} }
];

function App() {
    const [projects, setProjects] = React.useState<Project[]>(initialProjects);
    const [selectedProjectId, setSelectedProjectId] = React.useState<string | null>(initialProjects[0]?.id || null);
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [isGenerating, setIsGenerating] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const [activeView, setActiveView] = React.useState<AppView>('dashboard');
    const [initialModalText, setInitialModalText] = React.useState<string | undefined>(undefined);
    const [integrations, setIntegrations] = React.useState<Integration[]>(MOCK_INTEGRATIONS);

    // Salesforce Sync State
    const [syncStatus, setSyncStatus] = React.useState<SyncStatus>('idle');
    const [syncError, setSyncError] = React.useState<string | null>(null);

    const selectedProject = projects.find(p => p.id === selectedProjectId);

    const handleGenerateReport = async (
        projectName: string,
        inputText: string,
        image: { base64: string; mimeType: string } | null,
        mode: AnalysisMode
    ) => {
        setIsGenerating(true);
        setError(null);
        setIsModalOpen(false);
        setActiveView('projects'); 
        setInitialModalText(undefined);

        const newProjectId = `proj-${Date.now()}`;
        const newProject: Project = {
            id: newProjectId,
            name: projectName,
            lastUpdated: new Date().toISOString().split('T')[0],
            status: 'In Progress',
            report: null,
        };

        setProjects(prev => [newProject, ...prev]);
        setSelectedProjectId(newProjectId);

        try {
            const result = await generateReport(projectName, inputText, image, mode);
            if (result) {
                setProjects(prev => prev.map(p =>
                    p.id === newProjectId ? { ...p, report: result, status: 'Needs Review' } : p
                ));
            } else {
                throw new Error("The AI model returned an empty report.");
            }
        } catch (e) {
            console.error(e);
            setError(e instanceof Error ? e.message : 'An unknown error occurred.');
            setProjects(prev => prev.map(p =>
                p.id === newProjectId ? { ...p, status: 'Needs Review' } : p
            ));
        } finally {
            setIsGenerating(false);
        }
    };

    const handleSyncToSalesforce = React.useCallback(async (projectToSync: Project) => {
        if (!projectToSync) {
            setSyncError("Cannot sync: No project selected.");
            setSyncStatus('error');
            return;
        }

        setSyncStatus('syncing');
        setSyncError(null);

        try {
            const result = await syncToSalesforce(projectToSync);
            if (result.success) {
                setSyncStatus('success');
                setTimeout(() => setSyncStatus('idle'), 3000);
            } else {
                setSyncStatus('error');
                setSyncError(result.message);
            }
        } catch (e) {
            console.error("Salesforce sync error:", e);
            const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred during sync.";
            setSyncStatus('error');
            setSyncError(errorMessage);
        }
    }, []);

    const handleAddTask = (projectId: string, newTask: Task) => {
        setProjects(prevProjects => prevProjects.map(p => {
            if (p.id === projectId && p.report) {
                return {
                    ...p,
                    report: {
                        ...p.report,
                        tasks: [...p.report.tasks, newTask]
                    }
                };
            }
            return p;
        }));
    };
    
    const handleUseTemplate = (content: string) => {
        setInitialModalText(content);
        setIsModalOpen(true);
    };

    const handleToggleIntegration = (integrationId: string) => {
        setIntegrations(prev => prev.map(int => 
            int.id === integrationId ? { ...int, connected: !int.connected } : int
        ));
    };

    const renderContent = () => {
        switch (activeView) {
            case 'dashboard':
                return <Dashboard projects={projects} />;
            case 'support':
                return <SupportPage />;
            case 'templates':
                return <TemplatesPage templates={MOCK_TEMPLATES} onUseTemplate={handleUseTemplate} />;
            case 'agents':
                return <AgentsPage agents={MOCK_AGENTS} />;
            case 'integrations':
                return <IntegrationsPage integrations={integrations} onToggleIntegration={handleToggleIntegration} />;
            case 'settings':
                 return <SettingsPage />;
            case 'projects':
            default:
                return (
                    <>
                        <ProjectListView
                            projects={projects}
                            selectedProjectId={selectedProjectId}
                            onSelectProject={setSelectedProjectId}
                            onNewProject={() => {
                                setInitialModalText(undefined);
                                setIsModalOpen(true);
                            }}
                        />
                        <div className="flex-1 flex flex-col min-w-0">
                             <ReportPanel
                                project={selectedProject}
                                isLoading={isGenerating && selectedProject?.report === null}
                                error={error}
                                onSyncToSalesforce={handleSyncToSalesforce}
                                syncStatus={syncStatus}
                                syncError={syncError}
                                onAddTask={handleAddTask}
                            />
                        </div>
                    </>
                );
        }
    }
    
    return (
        <div className="flex h-screen w-full bg-[#0d172a] text-slate-300 font-sans">
            <Sidebar activeView={activeView} setActiveView={setActiveView} />
            <main className="flex-1 flex flex-col min-w-0">
                <Header project={selectedProject} activeView={activeView} />
                <div className={`flex-grow overflow-y-auto ${activeView !== 'projects' ? 'p-4 md:p-6 lg:p-8' : ''} ${activeView === 'projects' ? 'flex' : ''}`}>
                    {renderContent()}
                </div>
            </main>
            <NewProjectModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onGenerate={handleGenerateReport}
                isGenerating={isGenerating}
                initialText={initialModalText}
            />
        </div>
    );
}

export default App;