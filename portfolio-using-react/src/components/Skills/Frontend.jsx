import React from 'react'
import { Wrapper } from './Style'

const Frontend = () => {
  return (
    <Wrapper>
        <div className="skills__content">
            <h3 className="skills__title">
                Cultivation & Plant Care
            </h3>

            <div className="skills__box">
                <div className="skills__group">
                    <div className="skills__data">
                        <i className='bx bx-badge-check'></i>

                        <div>
                            <h3 className="skills__name">
                                Plant Cultivation & Propagation
                            </h3>
                            <span className="skills__level">
                                Advanced
                            </span>
                        </div>
                    </div>

                    <div className="skills__data">
                        <i className='bx bx-badge-check'></i>

                        <div>
                            <h3 className="skills__name">
                                Gardening & Kitchen Gardening
                            </h3>
                            <span className="skills__level">
                                Advanced
                            </span>
                        </div>
                    </div>

                    <div className="skills__data">
                        <i className='bx bx-badge-check'></i>

                        <div>
                            <h3 className="skills__name">
                                Floriculture & Ornamental Plant Care
                            </h3>
                            <span className="skills__level">
                                Advanced
                            </span>
                        </div>
                    </div>
                </div>

                <div className="skills__group">
                    <div className="skills__data">
                        <i className='bx bx-badge-check'></i>

                        <div>
                            <h3 className="skills__name">
                                Terrace & Kitchen Garden Management
                            </h3>
                            <span className="skills__level">
                                Advanced
                            </span>
                        </div>
                    </div>

                    <div className="skills__data">
                        <i className='bx bx-badge-check'></i>

                        <div>
                            <h3 className="skills__name">
                                Pest & Disease Management
                            </h3>
                            <span className="skills__level">
                                Intermediate
                            </span>
                        </div>
                    </div>

                    <div className="skills__data">
                        <i className='bx bx-badge-check'></i>

                        <div>
                            <h3 className="skills__name">
                                Plant Consultancy & Plant Health Care
                            </h3>
                            <span className="skills__level">
                                Intermediate
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>   
            
     </Wrapper>
  )
}

export default Frontend
