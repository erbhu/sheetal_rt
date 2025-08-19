'use client'
import Link from 'next/link';
import React from 'react';
import { FloatingWhatsApp } from 'react-floating-whatsapp';

import ChatBot from 'react-simple-chatbot';
import { ThemeProvider } from 'styled-components';

/*import Chatbot from 'react-chatbot-kit';
import 'react-chatbot-kit/build/main.css';

import config from '../bot/config.js';
import ActionProvider from '../bot/ActionProvider.js';
import MessageParser from '../bot/MessageParser.js';
*/

const steps = [
    {
        id: '0',
        message: 'Hey User!',
  
        // This calls the next id
        // i.e. id 1 in this case
        trigger: '1',
    }, {
        id: '1',
  
        // This message appears in
        // the bot chat bubble
        message: 'Please write your username',
        trigger: '2'
    }, {
        id: '2',
  
        // Here we want the user
        // to enter input
        user: true,
        trigger: '3',
    }, {
        id: '3',
        message: " hi {previousValue}, how can I help you?",
        trigger: 4
    }, {
        id: '4',
        options: [
  
            // When we need to show a number of
            // options to choose we create alist
            // like this
            { value: 1, label: 'View Courses' },
            { value: 2, label: 'Read Articles' },
  
        ],
        end: true
    }
  ];
  
  // Creating our own theme
  const theme = {
    background: '#C9FF8F',
    headerBgColor: '#197B22',
    headerFontSize: '20px',
    botBubbleColor: '#0F3789',
    headerFontColor: 'white',
    botFontColor: 'white',
    userBubbleColor: '#FF5733',
    userFontColor: 'white',
  };
  
  // Set some properties of the bot
  const config = {
    botAvatar: "./images/3d_Astronaut_512.png",
    floating: true,
    reactStrictMode: false,
    swcMinify: true,
  };

const Footer = () => {
    return (
        <>

            <footer className="main-footer">
                <div className="bg-image zoom-two" style={{ backgroundImage: 'url(./images/background/4.jpg)' }} />
                {/*Widgets Section*/}
                <div className="widgets-section">
                    <div className="auto-container">
                        <div className="row">
                            {/*Footer Column*/}
                            <div className="footer-column col-xl-3 col-lg-12 col-md-6 col-sm-12">
                                <div className="footer-widget about-widget">
                                    <div className="logo"><Link href="/"><img src="images/logo-2.png" title="Shital" /></Link></div>
                                    <div className="text">Get 50 + best<br/> courses from us</div>
                                    <ul className="social-icon-two">
                                        <li><Link href="https://twitter.com/ShitalAcademy"><i className="fab fa-twitter" /></Link></li>
                                        <li><Link href="https://www.facebook.com/sheetal.bhavnagar"><i className="fab fa-facebook" /></Link></li>
                                        <li><Link href="https://www.instagram.com/sheetalacademybhv/?igshid=NTc4MTIwNjQ2YQ%3D%3D"><i className="fab fa-instagram" /></Link></li>
                                    </ul>
                                </div>
                            </div>
                            {/*Footer Column*/}
                            <div className="footer-column col-xl-2 col-lg-4 col-md-6 col-sm-12">
                                <div className="footer-widget">
                                    <h4 className="widget-title">Explore</h4>
                                    <ul className="user-links">
                                        <li><Link href="/page-gallery">Gallery</Link></li>
                                        <li><Link href="#">News &amp; Articles</Link></li>
                                        <li><Link href="/page-faq">FAQ's</Link></li>
                                        <li><Link href="/page-login">Sign In/Registration</Link></li>
                                        <li><Link href="/page-testimonial">Testimonial</Link></li>
                                        <li><Link href="/page-contact">Contacts</Link></li>
                                    </ul>
                                </div>
                            </div>
                            {/*Footer Column*/}
                            <div className="footer-column col-xl-2 col-lg-4 col-md-6 col-sm-12">
                                <div className="footer-widget">
                                    <h4 className="widget-title">Links</h4>
                                    <ul className="user-links">
                                        <li><Link href="/page-about">About</Link></li>
                                        <li><Link href="/page-courses">Courses</Link></li>
                                        <li><Link href="#">Instructor</Link></li>
                                        <li><Link href="/news-grid">Events</Link></li>
                                        <li><Link href="/page-team">Team</Link></li>
                                    </ul>
                                </div>
                            </div>
                            {/*Footer Column*/}
                            <div className="footer-column col-xl-5 col-lg-4 col-md-6 col-sm-12">
                                <div className="footer-widget contact-widget">
                                    <h4 className="widget-title">Contact</h4>
                                    <div className="widget-content">
                                        <ul className="contact-info">
                                            <li><i className="fa fa-phone-square" /> <Link href="tel:+919328090700">+91 93280 90700</Link></li>
                                            <li><i className="fa fa-envelope" /> <Link href="mailto:admin@shitalacademy.com">admin@shitalacademy.com</Link></li>
                                            <li><i className="fa fa-map-marker-alt" />2212/C, HILL Drive, next to Sun Haemony Flat Opp. Solanki Restaurant, Sanskarmandal 364002    </li>
                                        </ul>
                                        <div className="subscribe-form">
                                            <form method="post" action="#">
                                                <div className="form-group">
                                                    <input type="email" name="email" className="email" placeholder="Email Address" required />
                                                    <button type="button" className="theme-btn btn-style-one"><i className="fa fa-long-arrow-alt-right" /></button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='container-fluid'>
                    <div className='row'>
                    <hr/>
                    <h4 class="card-title text-center py-2">OUR BRANCH</h4>
                    <div className='col-lg-12'>
                            <div class="card text-center">
                                <div class="card-body">
                                    <h5 class="card-title">HEAD OFFICE</h5>
                                    <p class="card-text">2212/C,Hill Drive,Next to Skyline Square,Opp. Solanki Restaurant, Sanskarmandal 364002<br/>
                                   <small class="text-muted">+91 93280 90700</small></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <div className='container-fluid'>
                    <div className='row'>
                        <div className='col-lg-6'>
                            <div class="card text-center">
                            <div class="card-body">
                                    <h5 class="card-title">BHAVNAGAR</h5>
                                    <p class="card-text">3rd Floor, Hardik Complex, Above Suraj Sofa, Beside Hotel White Rose, Shashtrinagar.<br/>
                                   <small class="text-muted">+91 93280 90700</small></p>
                                </div>
                            </div>
                        </div>
                        <div className='col-lg-6'>
                            <div class="card text-center">
                                <div class="card-body">
                                    <h5 class="card-title">VADODARA</h5>
                                    <p class="card-text">210/C, Manubhai Tower, Opp.<br/>  M. S. University, Sayajiganj.<br/>
                                    <small class="text-muted">+91 63588 21400</small></p>
                                </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
                {/*Footer Bottom*/}
                <div className="footer-bottom">
                    <div className="auto-container">
                        <div className="inner-container">
                            <div className="copyright-text">© Copyright 2023 by  <Link href="/">shitalacademy.com</Link></div>
                        </div>
                    </div>
                </div>

                <div suppressHydrationWarning={true}>
            <FloatingWhatsApp suppressHydrationWarning={true}
                    phoneNumber="919328090700"
                    accountName="Shital Academy"
                />
            </div>

            {/*<div>
                <Chatbot
                    config={config}
                    messageParser={MessageParser}
                    actionProvider={ActionProvider}
                />
    </div>*/}
            <div suppressHydrationWarning={true}>
            <ThemeProvider theme={theme} suppressHydrationWarning={true}>
              <ChatBot suppressHydrationWarning={true}

                  // This appears as the header
                  // text for the chat bot
                  headerTitle="Sheetal Academy"
                  steps={[
                    {
                      id: '1',
                      message: 'What Is Your Query About Us?',
                      trigger: '2',
                    },
                    {
                      id: '2',
                      options: [
                        { value: 1, label: 'Class Timing', trigger: '3' },
                        { value: 2, label: 'Course Duration', trigger: '4' },
                        { value: 3, label: 'Details About Other Cources', trigger: '5' },
                      ],
                    },
                    {
                      id: '3',
                      message: 'We are open from 8 am to 8 pm. Our class timings are available in the course schedule, which can be provided upon registration.',
                      trigger: '6',
                    },
                    {
                      id: '4',
                      message: 'The course duration varies depending on the specific program/course.',
                      trigger: '6',
                    },
                    {
                        id: '5',
                        message: 'In addition to English courses, we offer all IT courses. Please check our course catalog or contact us for more information.',
                        trigger: '6',
                    },
                    {
                        id: '6',
                        options: [
                          { value: 1, label: 'Back To Previous Options', trigger: '2' },
                        ],
                      },
                  ]}

                  {...config}

              />
          </ThemeProvider>
            </div>
                
            </footer>
            



        </>
    );
};

export default Footer;