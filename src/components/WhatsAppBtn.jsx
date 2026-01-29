import React from 'react';
import { MessageCircle } from 'lucide-react';
import './WhatsAppBtn.css';

const WhatsAppBtn = () => {
    return (
        <a
            href="https://wa.me/2348068015510?text=Hi%20NEODIGITAL%2C%20I%20want%20help%20with%20automation%2C%20CRM%2C%20and%20systems."
            className="whatsapp-float"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message on WhatsApp"
        >
            <MessageCircle size={32} />
            <span className="whatsapp-tooltip">Message Me</span>
        </a>
    );
};

export default WhatsAppBtn;
