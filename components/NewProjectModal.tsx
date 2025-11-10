import React, { useState, useRef, useEffect, useCallback } from 'react';
import { AnalysisMode } from '../types';
import { transcribeAudio } from '../services/geminiService';

interface NewProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onGenerate: (
        projectName: string,
        inputText: string,
        image: { base64: string, mimeType: string } | null,
        mode: AnalysisMode
    ) => void;
    isGenerating: boolean;
    initialText?: string;
}

type InputType = 'voice' | 'text' | 'image';

const analysisDescriptions: Record<AnalysisMode, {title: string, description: string}> = {
  fast: { title: "Fast", description: "Quickest analysis using a lightweight model. Good for simple, clear-cut logs." },
  standard: { title: "Standard", description: "Balanced performance and accuracy. Recommended for most daily reports." },
  deep: { title: "Deep", description: "Most thorough analysis using our most powerful model. Best for complex inputs." }
};

export const NewProjectModal: React.FC<NewProjectModalProps> = ({ isOpen, onClose, onGenerate, isGenerating, initialText }) => {
    const [projectName, setProjectName] = useState('');
    const [activeTab, setActiveTab] = useState<InputType>('voice');
    const [text, setText] = useState('');
    const [image, setImage] = useState<{ base64: string, mimeType: string } | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [analysisMode, setAnalysisMode] = useState<AnalysisMode>('standard');
    const [isRecording, setIsRecording] = useState(false);
    const [isTranscribing, setIsTranscribing] = useState(false);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);

    useEffect(() => {
        if (isOpen && initialText) {
            setText(initialText);
            setActiveTab('text');
        } else if (!isOpen) {
            // Reset state on close
            setProjectName('');
            setText('');
            setImage(null);
            setImagePreview(null);
            setActiveTab('voice');
        }
    }, [isOpen, initialText]);


    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
        }
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    const handleStartRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            mediaRecorderRef.current.ondataavailable = (event) => {
                audioChunksRef.current.push(event.data);
            };
            mediaRecorderRef.current.start();
            setIsRecording(true);
        } catch (err) {
            console.error("Error accessing microphone:", err);
            alert("Could not access microphone. Please ensure permission is granted.");
        }
    };

    const handleStopRecording = () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            mediaRecorderRef.current.onstop = async () => {
                setIsRecording(false);
                setIsTranscribing(true);
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                audioChunksRef.current = [];
                
                const reader = new FileReader();
                reader.readAsDataURL(audioBlob);
                reader.onloadend = async () => {
                    const base64Audio = reader.result?.toString().split(',')[1];
                    if (base64Audio) {
                        try {
                            const transcribedText = await transcribeAudio({ base64: base64Audio, mimeType: 'audio/webm' });
                            setText(prev => prev ? `${prev}\n\n--- Transcribed Audio ---\n${transcribedText}` : transcribedText);
                        } catch (e) {
                            console.error(e);
                            alert("Failed to transcribe audio.");
                        } finally {
                            setIsTranscribing(false);
                        }
                    } else {
                        setIsTranscribing(false);
                    }
                };
                 // Clean up the stream tracks
                mediaRecorderRef.current?.stream.getTracks().forEach(track => track.stop());
            };
        }
    };


    const handleMicClick = () => {
        if (isRecording) handleStopRecording();
        else handleStartRecording();
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            const result = event.target?.result as string;
            setImagePreview(result);
            const [header, base64Data] = result.split(',');
            const mimeType = header.match(/:(.*?);/)?.[1];
            if (base64Data && mimeType) setImage({ base64: base64Data, mimeType });
        };
        reader.readAsDataURL(file);
    };
    
    const handleGenerateClick = () => {
        if (!projectName.trim()) {
            alert("Please enter a project name.");
            return;
        }
        if (!text.trim() && !image) {
            alert("Please provide some input via voice, text, or image.");
            return;
        }
        onGenerate(projectName, text, image, analysisMode);
    };

    if (!isOpen) return null;

    // Icons and sub-components
    const MicIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m12 7.5v-1.5a6 6 0 00-6-6v-1.5a6 6 0 00-6 6v1.5m6 6.75v3.75m-3.75-3.75h7.5" /></svg>;
    const UploadIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>;
    const TextIcon = ({ className }: { className?: string }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" /></svg>;
    const TabButton = ({ type, icon, label }: { type: InputType; icon: React.ReactNode; label: string }) => (
        <button onClick={() => setActiveTab(type)} className={`relative flex-1 flex items-center justify-center p-4 text-sm font-semibold transition-colors duration-300 group ${activeTab === type ? 'text-cyan-400' : 'text-slate-400 hover:text-white'}`}>
            {icon} <span className="ml-2 hidden sm:inline">{label}</span>
            {activeTab === type && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500"></span>}
        </button>
    );
     const AnalysisModeCard = ({ mode, onClick }: { mode: AnalysisMode; onClick: () => void }) => (
        <button
            onClick={onClick}
            className={`text-left p-4 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#111c33] ${
                analysisMode === mode
                    ? 'bg-slate-700/50 border-cyan-500 shadow-lg'
                    : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800 hover:border-slate-600'
            }`}
        >
            <h4 className={`font-bold text-white ${analysisMode === mode ? 'text-cyan-400' : 'text-white'}`}>{analysisDescriptions[mode].title}</h4>
            <p className="text-xs text-slate-400 mt-1">{analysisDescriptions[mode].description}</p>
        </button>
    );

    const VoiceRecorderUI = () => (
        <div className="flex flex-col items-center justify-center h-full text-center">
             <button
                onClick={handleMicClick}
                disabled={isTranscribing}
                className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 border-4 ${isRecording ? 'border-red-500 bg-red-500/10' : 'border-cyan-500 bg-cyan-500/10 hover:bg-cyan-500/20'}`}
            >
                <MicIcon className={`w-12 h-12 ${isRecording ? 'text-red-400' : 'text-cyan-400'}`} />
            </button>
            <p className="mt-4 font-semibold text-slate-300">
                {isRecording ? "Recording..." : isTranscribing ? "Transcribing..." : "Tap to Record"}
            </p>
            <p className="text-sm text-slate-500 mt-1">Your voice note will be automatically transcribed into text.</p>
        </div>
    );

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-[#111c33] border border-slate-700 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="p-6 border-b border-slate-800">
                    <h2 className="text-2xl font-bold text-white">Create New Project Report</h2>
                    <p className="text-slate-400">Provide project details and site data to generate an AI report.</p>
                </div>
                <div className="p-6 overflow-y-auto space-y-6">
                    <div>
                        <label htmlFor="project-name" className="block text-sm font-semibold text-slate-300 mb-2">Project Name</label>
                        <input type="text" id="project-name" value={projectName} onChange={e => setProjectName(e.target.value)} placeholder="e.g., Downtown Tower, Phase 2" className="w-full p-3 border rounded-xl bg-slate-800/50 border-slate-700 focus:ring-2 focus:ring-cyan-500 transition text-slate-200" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-300 mb-2">Site Data Input</label>
                        <div className="bg-slate-900/50 border border-slate-700 rounded-xl overflow-hidden">
                            <div className="flex border-b border-slate-800">
                                <TabButton type="voice" icon={<MicIcon className="w-5 h-5" />} label="Voice Note" />
                                <TabButton type="text" icon={<TextIcon className="w-5 h-5" />} label="Text Log" />
                                <TabButton type="image" icon={<UploadIcon className="w-5 h-5" />} label="Upload Log" />
                            </div>
                            <div className="p-4 min-h-[250px]">
                                {activeTab === 'voice' && <VoiceRecorderUI />}
                                {activeTab === 'text' && <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste your daily log here..." className="w-full h-60 p-3 bg-transparent focus:outline-none" />}
                                {activeTab === 'image' && (
                                  <div className="flex flex-col items-center justify-center h-full text-center">
                                    <input type="file" id="image-upload" className="hidden" accept="image/*" onChange={handleImageUpload} />
                                    <label htmlFor="image-upload" className="cursor-pointer p-6 border-2 border-dashed border-slate-700 rounded-xl hover:bg-slate-800/50 hover:border-cyan-500 transition w-full h-60 flex flex-col items-center justify-center">
                                      {imagePreview ? <img src={imagePreview} alt="Upload preview" className="max-h-full w-auto mx-auto rounded-md object-contain" /> : <div className="text-slate-500"><UploadIcon className="w-12 h-12 mx-auto" /><p className="mt-2 font-semibold">Upload handwritten log</p></div>}
                                    </label>
                                  </div>
                                )}
                            </div>
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-semibold text-slate-300 mb-2">Analysis Mode</label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <AnalysisModeCard mode="fast" onClick={() => setAnalysisMode('fast')} />
                            <AnalysisModeCard mode="standard" onClick={() => setAnalysisMode('standard')} />
                            <AnalysisModeCard mode="deep" onClick={() => setAnalysisMode('deep')} />
                        </div>
                    </div>
                </div>
                <div className="p-6 border-t border-slate-800 flex justify-end items-center space-x-3 bg-slate-900/50 rounded-b-2xl">
                    <button onClick={onClose} className="px-5 py-3 text-sm font-semibold bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition">Cancel</button>
                    <button onClick={handleGenerateClick} disabled={isGenerating || isRecording || isTranscribing} className="px-8 py-3 text-sm font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-400 hover:to-blue-500 disabled:from-slate-600 disabled:to-slate-700 disabled:cursor-not-allowed transition flex items-center">
                        {(isGenerating || isTranscribing) && <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>}
                        {isGenerating ? 'Generating...' : isTranscribing ? 'Processing...' : 'Generate Report'}
                    </button>
                </div>
            </div>
        </div>
    );
};