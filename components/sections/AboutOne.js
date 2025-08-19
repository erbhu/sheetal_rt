import Link from 'next/link';
import React from 'react';

const AboutOne = () => {
    return (
        <>
            <section className="about-section">
                <div className="anim-icons">
                    <span className="icon icon-dotted-map" />
                </div>
                <div className="auto-container">
                    <div className="row">
                        <div className="content-column col-lg-6 col-md-12 order-2 wow fadeInRight" data-wow-delay="600ms">
                            <div className="inner-column">
                                <div className="sec-title">
                                    <span className="sub-title">Get to know us</span>
                                    <h2>Why Shital Academy ?</h2>
                                    <div className="text" style={{textAlign: "justify",textJustify: "inter-word"}}>A Decade-Long Odyssey of Linguistic Empowerment In 2006, Shital Academy emerged as a beacon of hope for spoken English enthusiasts in Gujarat. What began as a humble venture has evolved into a premier institution with many branches, leaving an indelible mark on the linguistic landscape. Driven by the founder unwavering commitment and entrepreneurial spirit, Shital Academy stands tall, a testament to the belief that dreams can be realized with tenacity. The academy's journey is not just about language transformation but also a narrative of empowerment and limitless possibilities. As we look ahead, Shital Academy, built on a legacy of excellence, remains committed to shaping confident communicators. Join us in celebrating this odyssey—a story echoing triumph, vision realization, and the promise of a linguistically empowered tomorrow with Minal Shah and Vaibhav Shah.</div>
                                </div>
                                <ul className="list-style-one two-column">
                                    <li><i className="icon fa fa-check" /> Expert trainers</li>
                                    <li><i className="icon fa fa-check" /> Online learning</li>
                                    <li><i className="icon fa fa-check" /> Great results</li>
                                </ul>
                                <div className="btn-box">
                                    <Link href="/page-about" className="theme-btn btn-style-one"><span className="btn-title">Discover more</span></Link>
                                </div>
                            </div>
                        </div>
                        {/* Image Column */}
                        <div className="image-column col-lg-6 col-md-12">
                            <div className="anim-icons">
                                <span className="icon icon-dotted-map-2" />
                                <span className="icon icon-paper-plan" />
                                <span className="icon icon-dotted-line" />
                            </div>
                            <div className="inner-column wow fadeInLeft">
                                <figure className="image-1 overlay-anim wow fadeInUp"><img src="images/resource/about-1.png" title="Shital" /></figure>
                                <figure className="image-2 overlay-anim wow fadeInRight"><img src="images/resource/about-2.jpg" title="Shital" /></figure>
                                <div className="experience bounce-y"><span className="count">16</span> Years of Experience</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default AboutOne;