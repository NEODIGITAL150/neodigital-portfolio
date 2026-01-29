import React from 'react';
import { Mail, Database, Bot, Zap, Layout, Code2 } from 'lucide-react';
import './Services.css';

const services = [
    {
        icon: <Mail size={32} />,
        title: 'Email Workflow Automation',
        outcome: 'Recover lost leads and nurture prospects on autopilot.',
        deliverables: ['Drip Sequences', 'Segmented Lists', 'Behavioral Triggers'],
        useCase: 'Welcome series that converts new signups into buyers.'
    },
    {
        icon: <Database size={32} />,
        title: 'CRM Workflow Automation',
        outcome: 'Never lose track of a deal. Perfect pipeline visibility.',
        deliverables: ['Pipeline Architecture', 'Auto-Followups', 'Visual Dashboards'],
        useCase: 'Auto-moving leads to "Negotiation" when they book a call.'
    },
    {
        icon: <Bot size={32} />,
        title: 'AI Automation',
        outcome: 'Scale your output without hiring more staff.',
        deliverables: ['ChatGPT Integrations', 'Auto-Content Gen', 'Smart Replies'],
        useCase: 'AI bot that answers FAQs and books appointments 24/7.'
    },
    {
        icon: <Zap size={32} />,
        title: 'n8n Automation',
        outcome: 'Connect apps that don\'t talk to each other.',
        deliverables: ['Custom Webhooks', 'Complex Logic Flows', 'Error Handling'],
        useCase: 'Typeform submission → Notion Client DB → Slack Alert → Email.'
    },
    {
        icon: <Layout size={32} />,
        title: 'Notion Systems',
        outcome: 'One central operating system for your entire business.',
        deliverables: ['Team Knowledge Base', 'Project Trackers', 'SOP Libraries'],
        useCase: 'Project management portal with client-facing deliverables.'
    },
    {
        icon: <Code2 size={32} />,
        title: 'Website Development',
        outcome: 'A high-performance site built to convert traffic.',
        deliverables: ['Next.js/React', 'SEO Optimization', 'Speed Tuning'],
        useCase: 'Landing page that captures leads directly into your CRM.'
    }
];

const Services = () => {
    return (
        <section id="services" className="page-section">
            <div className="container">
                <div className="section-header">
                    <h2>Specialized Services</h2>
                    <p>Laser-focused on removing bottlenecks and increasing efficiency.</p>
                </div>

                <div className="services-grid">
                    {services.map((s, index) => (
                        <div key={index} className="service-card glass-panel">
                            <div className="card-header">
                                <div className="icon-box">{s.icon}</div>
                                <h3>{s.title}</h3>
                            </div>

                            <div className="card-body">
                                <div className="outcome">
                                    <span className="label">Outcome:</span>
                                    <p>{s.outcome}</p>
                                </div>

                                <div className="deliverables">
                                    <span className="label">Deliverables:</span>
                                    <ul>
                                        {s.deliverables.map((d, i) => (
                                            <li key={i}>• {d}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="use-case">
                                    <span className="label">Typical Use Case:</span>
                                    <p className="case-text">"{s.useCase}"</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
