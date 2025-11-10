import React from 'react';
import { AiSupportChat } from './support/AiSupportChat';
import { FaqSection } from './support/FaqSection';
import { ContactCard } from './support/ContactCard';

export const SupportPage: React.FC = () => {
    return (
        <div className="w-full h-full grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="lg:col-span-2 flex flex-col space-y-6">
                {/* AI Support Chat */}
                <div className="flex-1 flex flex-col bg-slate-800/50 border border-slate-800 rounded-2xl overflow-hidden">
                   <AiSupportChat />
                </div>
            </div>
            <div className="flex flex-col space-y-6">
                {/* FAQ Section */}
                <div className="flex-1 bg-slate-800/50 border border-slate-800 rounded-2xl p-6">
                    <FaqSection />
                </div>
                 {/* Contact Cards */}
                <div className="flex-shrink-0">
                    <ContactCard 
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"></path></svg>}
                        title="Email Support"
                        description="support@conest.ai"
                    />
                </div>
                <div className="flex-shrink-0">
                     <ContactCard 
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M21 15.46l-5.27-.61-2.52 2.52c-2.83-1.44-5.15-3.75-6.59-6.59l2.53-2.53L8.54 3H3.03C2.45 13.18 10.82 21.55 21 21.97v-5.51z"></path></svg>}
                        title="Call Us (Soon)"
                        description="Phone support coming soon"
                    />
                </div>
            </div>
        </div>
    )
}
