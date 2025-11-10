import React from 'react';
import { Agent } from '../types';
import { AgentCard } from './agents/AgentCard';

interface AgentsPageProps {
    agents: Agent[];
}

export const AgentsPage: React.FC<AgentsPageProps> = ({ agents }) => {
    const [agentList, setAgentList] = React.useState(agents);

    const handleToggleAgent = (agentId: string) => {
        setAgentList(prevAgents => 
            prevAgents.map(agent => 
                agent.id === agentId ? { ...agent, active: !agent.active } : agent
            )
        );
    };

    return (
        <div className="w-full">
             <div className="mb-6">
                <p className="text-slate-400">Activate or deactivate AI agents to tailor the analysis of your reports.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {agentList.map(agent => (
                    <AgentCard 
                        key={agent.id} 
                        agent={agent}
                        onToggle={() => handleToggleAgent(agent.id)}
                    />
                ))}
            </div>
        </div>
    );
};
