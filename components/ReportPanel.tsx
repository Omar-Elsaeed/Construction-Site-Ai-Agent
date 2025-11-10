import React, { useRef, useState, useEffect } from 'react';
import { Project, Task, TaskPriority, TaskStatus, SyncStatus } from '../types';
import { generateSpeech } from '../services/geminiService';


declare var jspdf: any;
declare var html2canvas: any;

const SkeletonLoader = () => (
    <div className="space-y-8 animate-pulse p-4">
        <div className="flex space-x-4">
            <div className="h-12 bg-slate-700 rounded-lg w-1/3"></div>
            <div className="h-12 bg-slate-700 rounded-lg w-1/3"></div>
            <div className="h-12 bg-slate-700 rounded-lg w-1/3"></div>
        </div>
        <div className="space-y-4">
            <div className="h-6 bg-slate-700 rounded w-1/4"></div>
            <div className="h-20 bg-slate-700 rounded w-full"></div>
        </div>
        <div className="space-y-4">
            <div className="h-6 bg-slate-700 rounded w-1/4"></div>
            <div className="h-32 bg-slate-700 rounded w-full"></div>
        </div>
    </div>
);

const CompletedIcon = () => <svg className="w-5 h-5 text-teal-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg>;
const InProgressIcon = () => <svg className="w-5 h-5 text-cyan-400 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>;
const PendingIcon = () => <svg className="w-5 h-5 text-slate-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"></path></svg>;
const PlayIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg>;
const StopIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h12v12H6z"></path></svg>;

const getStatusIndicator = (status: TaskStatus) => {
    switch (status) {
        case 'completed': return <CompletedIcon />;
        case 'in_progress': return <InProgressIcon />;
        case 'pending': return <PendingIcon />;
        default: return null;
    }
};

const getPriorityColor = (priority: TaskPriority) => {
    switch (priority) {
        case 'high': return 'bg-pink-500/10 text-pink-400 border border-pink-500/20';
        case 'medium': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
        case 'low': return 'bg-teal-500/10 text-teal-400 border border-teal-500/20';
        default: return 'bg-slate-700/50 text-slate-400 border border-slate-700';
    }
};

// Audio decoding helpers
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

interface ReportPanelProps {
  project: Project | null | undefined;
  isLoading: boolean;
  error: string | null;
  onSyncToSalesforce: (project: Project) => void;
  syncStatus: SyncStatus;
  syncError: string | null;
  onAddTask: (projectId: string, task: Task) => void;
}

export const ReportPanel: React.FC<ReportPanelProps> = ({ project, isLoading, error, onSyncToSalesforce, syncStatus, syncError, onAddTask }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'issues'>('overview');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all');
  const [showSyncConfirm, setShowSyncConfirm] = useState<boolean>(false);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState<boolean>(false);
  const [newTaskDescription, setNewTaskDescription] = useState<string>('');
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>('medium');
  const [newTaskStatus, setNewTaskStatus] = useState<TaskStatus>('pending');
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  
  const reportContentRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowSyncConfirm(false);
        setIsAddTaskModalOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

   // Effect to stop audio when component unmounts or project changes
    useEffect(() => {
        return () => {
            if (audioSourceRef.current) {
                audioSourceRef.current.stop();
            }
            setIsPlayingAudio(false);
        };
    }, [project?.id]);


  const handleExportPDF = async () => {
    if (!reportContentRef.current || !project?.report) return;
    try {
      const canvas = await html2canvas(reportContentRef.current, { scale: 2, useCORS: true, backgroundColor: '#111c33' });
      const imgData = canvas.toDataURL('image/png');
      const { jsPDF } = jspdf;
      const pdf = new jsPDF({ orientation: 'p', unit: 'px', format: [canvas.width, canvas.height] });
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`Site-Report-${project.name}-${project.report.date}.pdf`);
    } catch (e) {
      console.error("Failed to generate PDF:", e);
    }
  };

  const handleSaveTask = () => {
    if (!newTaskDescription.trim() || !project) return;
    onAddTask(project.id, {
      id: `task-${Date.now()}`,
      description: newTaskDescription,
      priority: newTaskPriority,
      status: newTaskStatus,
    });
    setIsAddTaskModalOpen(false);
    setNewTaskDescription('');
    setNewTaskPriority('medium');
    setNewTaskStatus('pending');
  };

  const handlePlaySummary = async () => {
    if (isPlayingAudio && audioSourceRef.current) {
        audioSourceRef.current.stop();
        setIsPlayingAudio(false);
        return;
    }
    
    if (!project?.report?.summary || isGeneratingAudio) return;

    setIsGeneratingAudio(true);
    try {
        const base64Audio = await generateSpeech(project.report.summary);
        if (base64Audio) {
            if (!audioContextRef.current) {
                audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            }
            const ctx = audioContextRef.current;
            const audioBytes = decode(base64Audio);
            const audioBuffer = await decodeAudioData(audioBytes, ctx, 24000, 1);
            
            const source = ctx.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(ctx.destination);
            source.onended = () => {
                setIsPlayingAudio(false);
                audioSourceRef.current = null;
            };
            source.start();
            audioSourceRef.current = source;
            setIsPlayingAudio(true);
        }
    } catch (e) {
        console.error("Failed to play audio summary:", e);
        alert(e instanceof Error ? e.message : "An unknown error occurred while generating audio.");
    } finally {
        setIsGeneratingAudio(false);
    }
  };
  
  const filteredTasks = project?.report?.tasks.filter(task => statusFilter === 'all' || task.status === statusFilter) ?? [];

  const renderContent = () => {
    if (!project) {
        return (
          <div className="flex items-center justify-center h-full text-slate-500">
            <p>Select a project from the list to view its details, or create a new one.</p>
          </div>
        );
      }
    
      if (isLoading) return <SkeletonLoader />;
      if (error && !project.report) return <div className="text-red-400 p-4 bg-red-500/10 rounded-lg">{error}</div>;
      if (!project.report) {
        return (
          <div className="flex items-center justify-center h-full text-slate-500">
            <p>This project does not have a report yet. Generate one to get started.</p>
          </div>
        );
      }

      const { report } = project;
  
      const StatCard = ({ label, value }: {label: string, value: string}) => (
        <div className="bg-slate-800/50 p-4 rounded-lg">
          <p className="text-sm text-slate-400">{label}</p>
          <p className="text-xl font-bold text-white">{value}</p>
        </div>
      );
    
      return (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center border border-slate-700 rounded-full p-1 bg-[#111c33]">
              {(['overview', 'tasks', 'issues'] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-2 text-sm font-semibold rounded-full transition capitalize ${activeTab === tab ? 'bg-slate-700 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex items-center space-x-3">
              <button onClick={() => setShowSyncConfirm(true)} className="px-4 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition">Sync to Salesforce</button>
              <button onClick={handleExportPDF} className="px-4 py-2 text-sm font-semibold bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition">Export PDF</button>
            </div>
          </div>
          
          <div ref={reportContentRef} className="p-6 bg-[#111c33] border border-slate-800 rounded-2xl">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <StatCard label="Report Date" value={report.date} />
                  <StatCard label="Tasks Completed" value={`${report.tasks.filter(t => t.status === 'completed').length} / ${report.tasks.length}`} />
                  <StatCard label="Weather" value={report.weather_conditions} />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-lg text-white">Daily Summary</h3>
                    <button 
                        onClick={handlePlaySummary} 
                        disabled={isGeneratingAudio}
                        className="flex items-center px-3 py-1.5 text-xs font-semibold bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition disabled:bg-slate-800 disabled:cursor-not-allowed">
                        {isGeneratingAudio ? <InProgressIcon /> : isPlayingAudio ? <StopIcon className="w-4 h-4 mr-1"/> : <PlayIcon className="w-4 h-4 mr-1"/>}
                        {isGeneratingAudio ? 'Generating...' : isPlayingAudio ? 'Stop' : 'Play Summary'}
                    </button>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{report.summary}</p>
                </div>
                 <div>
                  <h3 className="font-bold text-lg text-white mb-2">Crew Details</h3>
                  <ul className="list-disc list-inside text-slate-300 space-y-1">
                    {report.crew_details.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
              </div>
            )}
    
            {activeTab === 'tasks' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                   <div role="group" className="flex items-center gap-1 rounded-lg p-1 bg-slate-800/50">
                      {(['all', 'pending', 'in_progress', 'completed'] as const).map(s => (
                          <button key={s} onClick={() => setStatusFilter(s)} aria-pressed={statusFilter === s} className={`px-3 py-1 text-xs font-medium rounded-md transition capitalize ${ statusFilter === s ? 'bg-cyan-500 text-white shadow' : 'text-slate-300 hover:bg-slate-700' }`}>
                              {s.replace('_', ' ')}
                          </button>
                      ))}
                  </div>
                  <button onClick={() => setIsAddTaskModalOpen(true)} className="px-4 py-2 text-sm font-semibold bg-cyan-600 text-white rounded-lg hover:bg-cyan-500 transition">+ Add Task</button>
                </div>
                <ul className="space-y-3 mt-4">
                  {filteredTasks.length > 0 ? (
                    filteredTasks.map(task => (
                      <li key={task.id} className="flex items-center space-x-4 bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                        <div className="flex-shrink-0" title={`Status: ${task.status}`}>{getStatusIndicator(task.status)}</div>
                        <span className="flex-grow text-slate-300">{task.description}</span>
                        <span className={`flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-full capitalize ${getPriorityColor(task.priority)}`}>{task.priority}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-center text-slate-500 py-8 italic">No tasks match the current filters.</li>
                  )}
                </ul>
              </div>
            )}
            
            {activeTab === 'issues' && (
              <div>
                 <h3 className="font-bold text-lg text-white mb-2">Issues & Incidents</h3>
                 <p className="text-slate-300 leading-relaxed bg-slate-800/50 p-4 rounded-lg">{report.issues_or_incidents || 'None reported.'}</p>
              </div>
            )}
          </div>
        </div>
      );
  }

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
      {renderContent()}
       {showSyncConfirm && project && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-xl p-6 w-full max-w-md mx-4">
                <h3 className="text-lg font-bold text-white">Confirm Sync</h3>
                <p className="text-slate-400 mt-2">Push report data for '{project.name}' to Salesforce?</p>
                <div className="mt-6 flex justify-end space-x-3">
                    <button onClick={() => setShowSyncConfirm(false)} className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 transition">Cancel</button>
                    <button onClick={() => { setShowSyncConfirm(false); onSyncToSalesforce(project); }} className="px-4 py-2 text-sm font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition">Confirm & Sync</button>
                </div>
            </div>
        </div>
      )}

      {isAddTaskModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-xl p-6 w-full max-w-lg mx-4">
                <h3 className="text-lg font-bold text-white">Add New Task</h3>
                <div className="mt-4 space-y-4">
                    <div>
                        <label htmlFor="task-description" className="block text-sm font-medium text-slate-400 mb-1">Description</label>
                        <textarea id="task-description" value={newTaskDescription} onChange={(e) => setNewTaskDescription(e.target.value)} rows={3} className="w-full p-2 border rounded-xl bg-slate-900/80 border-slate-600 focus:ring-2 focus:ring-cyan-500 transition" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                             <label htmlFor="task-priority" className="block text-sm font-medium text-slate-400 mb-1">Priority</label>
                             <select id="task-priority" value={newTaskPriority} onChange={(e) => setNewTaskPriority(e.target.value as TaskPriority)} className="w-full p-2 border rounded-xl bg-slate-900/80 border-slate-600 focus:ring-2 focus:ring-cyan-500 transition">
                                <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
                             </select>
                        </div>
                        <div>
                             <label htmlFor="task-status" className="block text-sm font-medium text-slate-400 mb-1">Status</label>
                             <select id="task-status" value={newTaskStatus} onChange={(e) => setNewTaskStatus(e.target.value as TaskStatus)} className="w-full p-2 border rounded-xl bg-slate-900/80 border-slate-600 focus:ring-2 focus:ring-cyan-500 transition">
                                <option value="pending">Pending</option><option value="in_progress">In Progress</option><option value="completed">Completed</option>
                             </select>
                        </div>
                    </div>
                </div>
                <div className="mt-6 flex justify-end space-x-3">
                    <button onClick={() => setIsAddTaskModalOpen(false)} className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-700 hover:bg-slate-600">Cancel</button>
                    <button onClick={handleSaveTask} className="px-4 py-2 text-sm font-medium rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition">Save Task</button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};