import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import './Hero.css';
import Founder from '../assets/founder.jpg.png';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container hero-content">
                <motion.div
                    className="hero-text"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="badge">Automation & Systems Architect</span>
                    <h1 className="headline">
                        Automation systems that <br />
                        <span className="gradient-text">run your business.</span>
                    </h1>
                    <p className="subheadline">
                        Email workflow automation, CRM workflows, AI + n8n automations,
                        Notion systems, and conversion-focused websites.
                    </p>

                    <div className="cta-group">
                        <a
                            href="https://wa.me/2348068015510?text=Hi%20NEODIGITAL%2C%20I%20want%20help%20with%20automation%2C%20CRM%2C%20and%20systems."
                            className="primary-btn"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <MessageCircle size={20} /> Message on WhatsApp
                        </a>
                        <a href="#systems" className="secondary-btn">
                            See systems I build
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    {/* USER: Replace the src below with your actual photo path, e.g., /assets/your-photo.jpg */}
                    <div className="founder-card">
                        <div className=".img-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.img-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: contain; /* THIS IS THE KEY */
}
">
                            <img src={Founder} alt="NEODIGITAL Founder" />
                        </div>
                        <div className="founder-badge">
                            <span className="name">NEODIGITAL</span>
                            <span className="role">Automation Specialist</span>
                        </div>
                    </div>
                </motion.div>
            </div>
            <div className="bg-gradient"></div>
        </section>
    );
};

export default Hero;
