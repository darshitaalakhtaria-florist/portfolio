import React, { useState } from 'react'
import { Wrapper } from './Style'

const Qualification = () => {

    const [toggle, setToggle] = useState(2);

    const toggleTab = (index) => {
        setToggle(index);
    }

    return (
        <Wrapper>
            <section className="qualification section" id="qualification">
                <h2 className="section__title">
                    Qualification
                </h2>
                <span className="section__subtitle">
                    Academic, Experience & Training Journey
                </span>

                <div className="qualification__container container">
                    <div className="qualification__tabs">
                        <div className={toggle === 1 ? "qualification__button qualification__active button--flex" : "qualification__button button--flex"}
                            onClick={() => { toggleTab(1) }}>
                            <i className="uil uil-graduation-cap qualification__icon"></i> Education
                        </div>

                        <div className={toggle === 2 ? "qualification__button qualification__active button--flex" : "qualification__button button--flex"}
                            onClick={() => { toggleTab(2) }}>
                            <i className="uil uil-briefcase-alt qualification__icon"></i> Experience & Training
                        </div>

                        <div className={toggle === 3 ? "qualification__button qualification__active button--flex" : "qualification__button button--flex"}
                            onClick={() => { toggleTab(3) }}>
                            <i className="uil uil-file-alt qualification__icon"></i> Publications
                        </div>
                    </div>

                    <div className="qualification__sections">
                        <div className={toggle === 1 ? "qualification__content qualification__content-active" : "qualification__content"}>
                            <div className="qualification__data">
                                <div>
                                    <h3 className="qualification__title">Master of Science in Horticulture Science & Garden Management</h3>
                                    <span className="qualification__subtitle">Gujarat University</span>
                                    <div className="qualification__calendar">
                                        <i className="uil uil-calendar-alt"></i>2024 - Current
                                    </div>
                                </div>

                                <div>
                                    <span className="qualification__rounder"></span>
                                    <span className="qualification__line"></span>
                                </div>
                            </div>

                            <div className="qualification__data">
                                <div></div>

                                <div>
                                    <span className="qualification__rounder"></span>
                                    <span className="qualification__line"></span>
                                </div>
                                <div>
                                    <h3 className="qualification__title">Bachelor of Science in Botany</h3>
                                    <span className="qualification__subtitle">Gujarat Arts & Science College</span>
                                    <div className="qualification__calendar">
                                        <i className="uil uil-calendar-alt"></i>2021 - 2024 (1st Class)
                                    </div>
                                </div>


                            </div>

                            <div className="qualification__data">
                                <div>
                                    <h3 className="qualification__title">Horticultural Field Research Visits</h3>
                                    <span className="qualification__subtitle">Sutara, Navsari, Surat (VNGU), Polo, Bonsai Art Gallery</span>
                                    <div className="qualification__calendar">
                                        <i className="uil uil-calendar-alt"></i>Ongoing Academic Engagement
                                    </div>
                                </div>

                                <div>
                                    <span className="qualification__rounder"></span>
                                    <span className="qualification__line"></span>
                                </div>
                            </div>



                        </div>

                        <div className={toggle === 2 ? "qualification__content qualification__content-active" : "qualification__content"}>


                            <div className="qualification__data">
                                <div>
                                    <h3 className="qualification__title">Horticulture Intern / Field Assistant</h3>
                                    <span className="qualification__subtitle">AMC (Ahmedabad Municipal Corporation) - 1 Month</span>
                                    <div className="qualification__calendar">
                                        <i className="uil uil-check-circle"></i> Urban tree census, species documentation, and plant health monitoring
                                    </div>
                                </div>

                                <div>
                                    <span className="qualification__rounder"></span>
                                    <span className="qualification__line"></span>
                                </div>
                            </div>

                            <div className="qualification__data">
                                <div></div>

                                <div>
                                    <span className="qualification__rounder"></span>
                                    <span className="qualification__line"></span>
                                </div>
                                <div>
                                    <h3 className="qualification__title">Horticulture Assistant</h3>
                                    <span className="qualification__subtitle">Beyond Green Horticulture - 1 Month</span>
                                    <div className="qualification__calendar">
                                        <i className="uil uil-check-circle"></i> Plant maintenance, consultancy support, client guidance, and pest management
                                    </div>
                                </div>



                            </div>

                            <div className="qualification__data">
                                <div>
                                    <h3 className="qualification__title">Horticulture Guide</h3>
                                    <span className="qualification__subtitle">Flower Show Event</span>
                                    <div className="qualification__calendar">
                                        <i className="uil uil-check-circle"></i> Guided visitors on plant varieties, care techniques, and ornamental gardening
                                    </div>
                                </div>

                                <div>
                                    <span className="qualification__rounder"></span>
                                    <span className="qualification__line"></span>
                                </div>
                            </div>

                            <div className="qualification__data">
                                <div></div>

                                <div>
                                    <span className="qualification__rounder"></span>
                                    <span className="qualification__line"></span>
                                </div>

                                <div>
                                    <h3 className="qualification__title">Workshops & Practical Training</h3>
                                    <span className="qualification__subtitle">Cactus Grafting, Kitchen Gardening, Terrace Gardening, Terrarium Making</span>
                                    <div className="qualification__calendar">
                                        <i className="uil uil-check-circle"></i> Hands-on exposure to grafting, urban gardening, and indoor ecosystem management
                                    </div>
                                </div>
                            </div>


                            <div className="qualification__data">



                                <div>
                                    <h3 className="qualification__title">Certified in The Desert Plants</h3>
                                    <span className="qualification__subtitle">Professional Certification</span>
                                    <div className="qualification__calendar">
                                        <i className="uil uil-calendar-alt"></i>2023
                                    </div>
                                </div>

                                <div>
                                    <span className="qualification__rounder"></span>
                                    <span className="qualification__line"></span>
                                </div>


                            </div>

                            <div className="qualification__data">
                                <div></div>

                                <div>
                                    <span className="qualification__rounder"></span>
                                    <span className="qualification__line"></span>
                                </div>
                                <div>
                                    <h3 className="qualification__title">Transforming Lives, Empowering Communities</h3>
                                    <span className="qualification__subtitle">Professional Certification</span>
                                    <div className="qualification__calendar">
                                        <i className="uil uil-calendar-alt"></i>2023
                                    </div>
                                </div>



                            </div>

                            <div className="qualification__data">
                                <div>
                                    <h3 className="qualification__title">Smart Urban Horticulture</h3>
                                    <span className="qualification__subtitle">Advanced Learning Program</span>
                                    <div className="qualification__calendar">
                                        <i className="uil uil-calendar-alt"></i>2025
                                    </div>
                                </div>

                                <div>
                                    <span className="qualification__rounder"></span>
                                    <span className="qualification__line"></span>
                                </div>
                            </div>

                            <div className="qualification__data">
                                <div></div>

                                <div>
                                    <span className="qualification__rounder"></span>
                                    <span className="qualification__line"></span>
                                </div>

                                <div>
                                    <h3 className="qualification__title">Rapid Assessment of Biodiversity</h3>
                                    <span className="qualification__subtitle">Field-Based Certification</span>
                                    <div className="qualification__calendar">
                                        <i className="uil uil-calendar-alt"></i>2025
                                    </div>
                                </div>
                            </div>

                            <div className="qualification__data">
                                <div>
                                    <h3 className="qualification__title">Natural Farming Based Terrace & Kitchen Garden</h3>
                                    <span className="qualification__subtitle">Applied Cultivation Certification</span>
                                    <div className="qualification__calendar">
                                        <i className="uil uil-calendar-alt"></i>2025
                                    </div>
                                </div>

                                <div>
                                    <span className="qualification__rounder"></span>
                                </div>
                            </div>
                        </div>

                        {/* Publications Tab */}
                        <div className={toggle === 3 ? "qualification__content qualification__content-active" : "qualification__content"}>
                            <div className="qualification__data">
                                <div>
                                    <h3 className="qualification__title">A Review on Sustainable Horticultural Pest Management in Ornamental Plants with the Help of Plant-Based Latex</h3>
                                    <span className="qualification__subtitle">Lakhtaria, D. (2025) &mdash; IJARESM</span>
                                    <div className="qualification__calendar">
                                        <i className="uil uil-calendar-alt"></i>2025
                                    </div>
                                    <a
                                        href="https://www.ijaresm.com/a-review-on-sustainable-horticultural-pest-management-in-ornamental-plants-with-the-help-of-plant-based-latex"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="qualification__subtitle"
                                        style={{ color: 'var(--first-color)', textDecoration: 'underline', display: 'inline-block', marginTop: '0.25rem' }}
                                    >
                                        View Publication <i className="uil uil-external-link-alt"></i>
                                    </a>
                                </div>

                                <div>
                                    <span className="qualification__rounder"></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Wrapper>
    )
}

export default Qualification
