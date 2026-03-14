import React from 'react'
import { Wrapper } from './Style'

const Info = () => {
  return (
    <Wrapper>
        <div className="about__info grid">
            <div className="about__box">
                <i className='bx bx-award about__icon'></i>
                <h3 className="about__title">
                    Academic Focus
                </h3>
                <span className="about__subtitle">
                    M.Sc. Horticulture
                </span>
            </div>

            <div className="about__box">
                <i className='bx bx-briefcase-alt about__icon'></i>
                <h3 className="about__title">
                    Core Interests
                </h3>
                <span className="about__subtitle">
                    Floriculture & Bonsai
                </span>
            </div>

            <div className="about__box">
            <i className='bx bx-support about__icon'></i>
                <h3 className="about__title">
                    Location
                </h3>
                <span className="about__subtitle">
                    Gujarat, India
                </span>
            </div>
        </div>
    </Wrapper>
  )
}

export default Info
