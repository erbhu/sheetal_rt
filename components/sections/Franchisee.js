import axios from 'axios';
import Link from 'next/link';
import React from 'react';
import { useState } from 'react';

const ContactInner = () => {
    const [data, setdata] = useState({
        name: "",
        email: "",
        subject: "",
        phone: "",
        message: ""
    });
    const myHandler = (e) => {
        setdata({ ...data, [e.target.name]: e.target.value })
    }

    const mySubmit = (e) => {
        e.preventDefault()
        axios.post("https://desert-sand-reindeer-wrap.cyclic.app/api/onlineinquiry", data)
            .then(r => {
                console.log(r.data);

            })
        setdata({
            name: "",
            email: "",
            subject: "",
            phone: "",
            message: ""
        })

    }

    return (
        <>
            <section className="contact-details">
                <div className="container ">
                    <div className="row">
                        <div className="col-xl-7 col-lg-6">
                            <div className="sec-title">
                                <span className="sub-title">Send us email</span>
                                <h2>Feel free to write</h2>
                            </div>

                            <form id="contact_form" name="contact_form" className="" action="#" method="post" onSubmit={mySubmit}>
                                <div className="row">
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <input name="name" className="form-control" type="text" onChange={myHandler} placeholder="Enter Your Name" value={data.name} />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <input name="phone" className="form-control" type="phone" onChange={myHandler} placeholder="Enter Phone" value={data.phone} />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <input name="email" className="form-control required email" type="email" onChange={myHandler} placeholder="Enter Email ID" value={data.email} />
                                        </div>
                                    </div>
                                    <h6>How Much You Can Invest? (In Lakhs)</h6>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <input name="email" className="form-control " type="text" onChange={myHandler} placeholder="XX" value={data.investment} />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <input name="state" className="form-control" type="text" onChange={myHandler} placeholder="Enter State Name" value={data.state} />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <input name="city" className="form-control" type="text" onChange={myHandler} placeholder="Enter City Name" value={data.city} />
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="mb-3">
                                    <textarea name="message" className="form-control required" rows="7" onChange={myHandler} placeholder="Enter Message" value={data.message}></textarea>
                                </div>
                                <div className="mb-3">
                                    <input name="form_botcheck" className="form-control" type="hidden" value="" />
                                    <button type="submit" className="theme-btn btn-style-one me-3 mt-3" data-loading-text="Please wait..."><span className="btn-title">Send message</span></button>
                                    <button type="reset" className="theme-btn btn-style-one bg-theme-color5 mt-3"><span className="btn-title">Reset</span></button>
                                </div>
                            </form>

                        </div>
                        
                    </div>
                </div>
            </section>

            




        </>
    );
};

export default ContactInner;