import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="page-section">
            <div className="container about-container">
                <div className="about-content">
                    <div className="about-text">
                        <span className="section-label">The Operator</span>
                        <h2>Not an Agency. <br />A Strategic Partner.</h2>
                        <p>
                            Hi, I'm the founder of NEODIGITAL. Unlike bloated agencies where your project
                            gets passed to a junior developer, you work directly with me.
                        </p>
                        <p>
                            I specialize in <strong>Systems Architecture</strong> and <strong>Workflow Automation</strong>.
                            My background isn't just "coding" — it's operations. I understand that a pretty website
                            is useless if it doesn't feed leads into a working sales process.
                        </p>
                        <p>
                            My goal is simple: to build systems that let you scale your revenue without
                            scaling your stress.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
