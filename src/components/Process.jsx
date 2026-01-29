import React from 'react';
import { Search, PenTool, CheckSquare, Rocket } from 'lucide-react';
import './Process.css';

const steps = [
    {
        id: '01',
        title: 'Discover',
        desc: 'We map out your manual processes and identify high-value automation opportunities.',
        icon: <Search size={24} />
    },
    {
        id: '02',
        title: 'Build',
        desc: 'I configure the tools (CRM, Email, n8n) and connect them into a seamless system.',
        icon: <PenTool size={24} />
    },
    {
        id: '03',
        title: 'Test',
        desc: 'Rigorous testing to ensure data flows correctly and error handling is robust.',
        icon: <CheckSquare size={24} />
    },
    {
        id: '04',
        title: 'Handover',
        desc: 'You get the keys, documentation, and a training video on how to run your new machine.',
        icon: <Rocket size={24} />
    }
];

const Process = () => {
    return (
        <section id="process" className="page-section">
            <div className="container">
                <div className="section-header">
                    <h2>How I Work</h2>
                    <p>Simple, transparent, and focused on delivery.</p>
                </div>

                <div className="process-grid">
                    {steps.map((step, index) => (
                        <div key={index} className="process-step">
                            <div className="step-number">{step.id}</div>
                            <div className="step-icon glass-panel">{step.icon}</div>
                            <h3>{step.title}</h3>
                            <p>{step.desc}</p>
                            {index < steps.length - 1 && <div className="step-line"></div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
