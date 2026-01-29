import React from 'react';
import './Work.css';
import { ArrowUpRight } from 'lucide-react';

const caseStudies = [
    {
        title: 'EdTech Newsletter & Funnel',
        category: 'MailerLite + Web',
        problem: 'Manual subscriber management and low conversion from blog.',
        build: 'Custom MailerLite integration with segmented welcome flows.',
        result: '40% incr. in signups, zero manual admin.'
    },
    {
        title: 'Real Estate CRM Pipeline',
        category: 'HubSpot + Automation',
        problem: 'Leads falling through cracks; no follow-up standardization.',
        build: 'Automated deal stages, task creation, and WhatsApp reminders.',
        result: '100% lead coverage, faster closing time.'
    },
    {
        title: 'Agency Ops Dashboard',
        category: 'Notion + n8n',
        problem: 'Project details scattered across Email/Slack/Drive.',
        build: 'Unified Notion portal syncs w/ forms & updates Slack.',
        result: 'Single source of truth, happy clients.'
    }
];

const Work = () => {
    return (
        <section id="work" className="page-section">
            <div className="container">
                <div className="section-header">
                    <h2>Recent Builds</h2>
                    <p>Real business problems solved with automation.</p>
                </div>

                <div className="work-grid">
                    {caseStudies.map((study, index) => (
                        <div key={index} className="case-study-card glass-panel">
                            <div className="case-header">
                                <span className="case-category">{study.category}</span>
                                <h3 className="case-title">{study.title}</h3>
                            </div>

                            <div className="case-body">
                                <div className="case-row">
                                    <span className="case-label">The Problem</span>
                                    <p>{study.problem}</p>
                                </div>
                                <div className="case-row">
                                    <span className="case-label">The Build</span>
                                    <p>{study.build}</p>
                                </div>
                                <div className="case-row highlight">
                                    <span className="case-label">The Result</span>
                                    <p>{study.result}</p>
                                </div>
                            </div>

                            {/* Optional: if there were links 
              <div className="case-footer">
                <a href="#" className="case-link">View Details <ArrowUpRight size={16} /></a>
              </div>
              */}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Work;
