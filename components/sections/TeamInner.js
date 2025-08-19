import React from 'react';

const TeamOne = () => {
    const data = [
        {
            img: "team_minal.jpg",
            title: "Mrs. Minal Shah",
            edu: "MBA, MSC.IT",
            desig: "Founder"
        },
        {
            img: "team-2.jpg",
            title: "Mrs. Krima Gajera",
            edu: "MCA",
            desig: "Baroda - Center Head"
        },
        {
            img: "team-6.jpg",
            title: "Bharvi Bhatt",
            edu: "MBA",
            desig: "Bhavnagar - Center Head"
        },
        {
            img: "team-4.jpg",
            title: "Kasturi Kamdar",
            edu: "MSC.IT",
            desig: "Bhavnagar - Grammar Faculty"
        },
        {
            img: "team-5.jpg",
            title: "Jayshree Solanki ",
            edu: "B.Ed",
            desig: "Bhavnagar - Computer Head Faculty"
        },
        {
            img: "team-7.jpg",
            title: "Khyati Makawana",
            edu: "Electrical Engineer",
            desig: "Baroda - Spoken English Trainer"
        },
        {
            img: "team-8.jpg",
            title: "Dhruvi Patel",
            edu: "PGDSHRM",
            desig: "Baroda - Certified IELTS trainer"
        },
        {
            img: "team_niyati.jpg",
            title: "Miss.Niyati Andhariya",
            edu: "B.com (Accounting)",
            desig: "Accounting Faculty"
        },
        {
            img: "team_roohi.jpg",
            title: "Roohi Rathod",
            edu: "M.Sc. B.Ed",
            desig: "Ahemdabad - Center Head"
        },
        {
            img: "team_jaya.jpg",
            title: "Jaya Tindvani",
            edu: "LLB",
            desig: "Student Coordinator"
        },
        {
            img: "team_twinkle.jpg",
            title: "Parmar Twinkle",
            edu: "MBA",
            desig: "Spoken English Trainer"
        },
        {
            img: "team_khyati.jpg",
            title: "Trivedi Khyati",
            edu: "M.A.",
            desig: "Spoken English Trainer"
        },
        {
            img: "team_priti.jpg",
            title: "Priti Saglani",
            edu: "M.com ( Eng. Medium)",
            desig: "Ahmedabad - English Tutor"
        },
    ];
    return (
        <>
            <section className="team-section">
                <div className="auto-container">
                    <div className="row">
                        {data.map((item, i) => (
                            <div className="team-block col-xl-3 col-lg-6 col-md-6 col-sm-12 wow fadeInUp">
                                <div className="inner-box">
                                    <div className="image-box">
                                        <figure className="image"><img src={`images/resource/${item.img}`} title="Shital" /></figure>
                                        {/* <span className="share-icon fa fa-share-alt" />
                                        <div className="social-links">
                                            <a href="#"><i className="fab fa-twitter" /></a>
                                            <a href="#"><i className="fab fa-facebook-f" /></a>
                                            <a href="#"><i className="fab fa-pinterest-p" /></a>
                                            <a href="#"><i className="fab fa-instagram" /></a>
                                        </div> */}
                                    </div>
                                    <div className="info-box">
                                        <h4 className="name"><a href="#">{item.title}</a></h4>
                                        <h6 className="education">{item.edu}</h6>
                                        <span className="designation">{item.desig}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default TeamOne;