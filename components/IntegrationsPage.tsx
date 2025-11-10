import React from 'react';
import { Integration } from '../types';
import { IntegrationCard } from './integrations/IntegrationCard';

interface IntegrationsPageProps {
    integrations: Integration[];
    onToggleIntegration: (id: string) => void;
}

export const IntegrationsPage: React.FC<IntegrationsPageProps> = ({ integrations, onToggleIntegration }) => {
    return (
        <div className="w-full">
            <div className="mb-6">
                <p className="text-slate-400">Connect ConestAI with your favorite tools to streamline your workflow.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {integrations.map(integration => (
                    <IntegrationCard
                        key={integration.id}
                        integration={integration}
                        onToggle={() => onToggleIntegration(integration.id)}
                    />
                ))}
            </div>
        </div>
    );
};