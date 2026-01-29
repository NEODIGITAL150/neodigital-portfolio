import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import './Systems.css';

const Systems = () => {
    return (
        <section id="systems" className="page-section systems-section">
            <div className="container">
                <div className="section-header">
                    <h2>Systems I Build</h2>
                    <p>Visualizing the workflows that save you 20+ hours a week.</p>
                </div>

                <div className="systems-visual">
                    {/* Example 1: Sales Pipeline */}
                    <div className="system-flow glass-panel">
                        <h3 className="flow-title">01. Automated Sales Pipeline</h3>
                        <div className="flow-row">
                            <div className="node start">
                                Lead Capture <br />(Typeform/Site)
                            </div>
                            <div className="connector"><ArrowRight /></div>
                            <div className="node process">
                                CRM Entry <br />(HubSpot/Pipedrive)
                            </div>
                            <div className="connector"><ArrowRight /></div>
                            <div className="node decision">
                                Enrich Data <br />(Clearbit/AI)
                            </div>
                            <div className="connector"><ArrowRight /></div>
                            <div className="node end">
                                Slack Alert <br />To Sales Team
                            </div>
                        </div>
                        <div className="flow-outcome">
                            <CheckCircle size={16} /> <span>Result: 0 Leads Lost, 5 min Response Time</span>
                        </div>
                    </div>

                    {/* Example 2: Client Onboarding */}
                    <div className="system-flow glass-panel">
                        <h3 className="flow-title">02. Client Onboarding</h3>
                        <div className="flow-row">
                            <div className="node start">
                                Contract Signed <br />(DocuSign)
                            </div>
                            <div className="connector"><ArrowRight /></div>
                            <div className="node process">
                                Generate Invoice <br />(Stripe/Xero)
                            </div>
                            <div className="connector"><ArrowRight /></div>
                            <div className="node process">
                                Create Project <br />(Notion/Asana)
                            </div>
                            <div className="connector"><ArrowRight /></div>
                            <div className="node end">
                                Welcome Email <br />(With Portal Link)
                            </div>
                        </div>
                        <div className="flow-outcome">
                            <CheckCircle size={16} /> <span>Result: Instant onboarding, professional impression</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Systems;
