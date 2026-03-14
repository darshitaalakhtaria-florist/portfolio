import React from 'react'
import { Wrapper } from './Style'

const Backend = () => {
  return (
   <Wrapper>
        <div className="skills__content">
            <h3 className="skills__title">
                Advanced Practices
            </h3>

            <div className="skills__box">
                <div className="skills__group">
                    <div className="skills__data">
                        <i className='bx bx-badge-check'></i>

                        <div>
                            <h3 className="skills__name">
                                Cactus Grafting & Bonsai Techniques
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
                                Hydroponics Farming Basics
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
                                Terrarium Making
                            </h3>
                            <span className="skills__level">
                                Intermediate
                            </span>
                        </div>
                    </div>
                </div>

                <div className="skills__group">
                    <div className="skills__data">
                        <i className='bx bx-badge-check'></i>

                        <div>
                            <h3 className="skills__name">
                                Ornamental Plant Maintenance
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
                                Sustainable Urban Horticulture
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

export default Backend
