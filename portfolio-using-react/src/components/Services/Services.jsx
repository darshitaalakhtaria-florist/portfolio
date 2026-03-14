import React, { useState } from 'react'
import { Wrapper } from './Style'

const Services = () => {

    const [toggle,setToggle] = useState(false);

    const toggleTab = (index) =>{
        setToggle(index);
    }
  return (
    <Wrapper>
        <section className="services section" id="services">
        <h2 className="section__title">
                Expertise
            </h2>
            <span className="section__subtitle">
                What I Can Contribute
            </span>
            <div className="services__container container grid">
                <div className="services__content">
                    <div>
                        <i className='uil uil-flower services__icon'></i>
                        <h3 className="services__title">
                        Plant Care & Consultancy
                        </h3>
                    </div>
                    <span className="services__button" onClick={() => toggleTab(1)}>
                        View More<i className='uil uil-arrow-right services__button-icon'></i>
                    
                    </span>

                    <div className={toggle === 1 ? "services__modal active-modal" : "services__modal"}>
                        <div className="services__modal-content">
                            <i className='uil uil-times services__modal-close'
                            onClick={() => toggleTab(0)}></i>
                            <h3 className="services__modal-title"> Plant Care & Consultancy</h3>
                            <p className="services__modal-description">
                                Practical and research-backed support for home gardens, ornamental plants, and productive kitchen gardens.
                            </p>

                            <ul className="services__modal-services grid">
                                <li className="services__modal-service">
                                    <i className="uil uil-check-circle services__modal-icon">
                                    </i>
                                    <p className="services__modal-info">
                                        Plant selection guidance based on climate and maintenance level.
                                    </p>
                                </li>

                                <li className="services__modal-service">
                                    <i className="uil uil-check-circle services__modal-icon">
                                    </i>
                                    <p className="services__modal-info">
                                        Kitchen garden setup for seasonal vegetables and herbs.
                                    </p>
                                </li>

                                <li className="services__modal-service">
                                    <i className="uil uil-check-circle services__modal-icon">
                                    </i>
                                    <p className="services__modal-info">
                                        Soil enrichment and fertilizer planning.
                                    </p>
                                </li>

                                <li className="services__modal-service">
                                    <i className="uil uil-check-circle services__modal-icon">
                                    </i>
                                    <p className="services__modal-info">
                                                    Basic diagnosis support for pest and disease symptoms.
                                    </p>
                                </li>

                                <li className="services__modal-service">
                                    <i className="uil uil-check-circle services__modal-icon">
                                    </i>
                                    <p className="services__modal-info">
                                                    Care routines for flowering and ornamental species.
                                    </p>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="services__content">
                    <div>
                        <i className='uil uil-seedling services__icon'></i>
                        <h3 className="services__title">
                            Sustainable Cultivation
                        </h3>
                    </div>
                    <span className="services__button" onClick={() => toggleTab(2)}>
                        View More<i className='uil uil-arrow-right services__button-icon'></i>
                    
                    </span>

                    <div className={toggle === 2 ? "services__modal active-modal" : "services__modal"}>
                        <div className="services__modal-content">
                            <i className='uil uil-times services__modal-close' onClick={() => toggleTab(0)}></i>
                            <h3 className="services__modal-title">Sustainable Cultivation</h3>
                            <p className="services__modal-description">
                                Applied knowledge in modern and eco-conscious horticulture techniques through coursework, training, and field exposure.
                            </p>

                            <ul className="services__modal-services grid">
                                <li className="services__modal-service">
                                    <i className="uil uil-check-circle services__modal-icon">
                                    </i>
                                    <p className="services__modal-info">
                                        Greenhouse and hydroponic cultivation fundamentals.
                                    </p>
                                </li>

                                <li className="services__modal-service">
                                    <i className="uil uil-check-circle services__modal-icon">
                                    </i>
                                    <p className="services__modal-info">
                                        Cactus grafting and bonsai shaping techniques.
                                    </p>
                                </li>

                                <li className="services__modal-service">
                                    <i className="uil uil-check-circle services__modal-icon">
                                    </i>
                                    <p className="services__modal-info">
                                        Terrace and kitchen garden planning with natural farming principles.
                                    </p>
                                </li>

                                <li className="services__modal-service">
                                    <i className="uil uil-check-circle services__modal-icon">
                                    </i>
                                    <p className="services__modal-info">
                                                    Terrarium design and ornamental arrangements.
                                    </p>
                                </li>

                                <li className="services__modal-service">
                                    <i className="uil uil-check-circle services__modal-icon">
                                    </i>
                                    <p className="services__modal-info">
                                                    Biodiversity assessment awareness for sustainable ecosystems.
                                    </p>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </Wrapper>
  )
}

export default Services
