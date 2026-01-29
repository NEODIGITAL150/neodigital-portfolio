import React from 'react';
import { MessageCircle, Github, Twitter, Linkedin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h2>NEODIGITAL<span className="dot">.</span></h2>
                        <p>Automation systems that run your business.</p>
                    </div>

                    <div className="footer-cta">
                        <h3>Ready to automate?</h3>
                        <a
                            href="https://wa.me/2348068015510?text=Hi%20NEODIGITAL%2C%20I%20want%20help%20with%20automation%2C%20CRM%2C%20and%20systems."
                            className="contact-btn"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Message on WhatsApp <MessageCircle size={18} />
                        </a>
                    </div>

                    <div className="footer-social">
                        <a href="#"><Github size={24} /></a>
                        <a href="#"><Twitter size={24} /></a>
                        <a href="#"><Linkedin size={24} /></a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Neodigital. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
