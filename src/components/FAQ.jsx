import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import './FAQ.css';

const faqs = [
    {
        question: 'What tools do you specialize in?',
        answer: 'I primarily build with HubSpot, Pipedrive, MailerLite, ActiveCampaign, Notion, n8n, Make (Integromat), and Zapier. I can connect almost any modern API.'
    },
    {
        question: 'My current setup is a mess. Can you fix it?',
        answer: 'Yes. I love untangling "spaghetti" setups. I start by auditing your current workflows, identifying the break points, and rebuilding them for stability and simplicity.'
    },
    {
        question: 'Do you provide documentation?',
        answer: 'Absolutely. You receive a video walkthrough and a standard operating procedure (SOP) document for every system I build. You will know exactly how to manage it.'
    },
    {
        question: 'What happens if something breaks?',
        answer: 'I build error handling into every automation (e.g., Slack alerts if a step fails). I also offer a 30-day support window after handover to fix any bugs.'
    }
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <section id="faq" className="page-section">
            <div className="container fa-container">
                <div className="section-header">
                    <h2>FAQ</h2>
                    <p>Common questions about working with an automation expert.</p>
                </div>

                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`faq-item glass-panel ${openIndex === index ? 'open' : ''}`}
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        >
                            <div className="faq-question">
                                <h3>{faq.question}</h3>
                                {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                            </div>
                            <div className="faq-answer">
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
