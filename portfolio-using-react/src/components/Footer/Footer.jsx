import React from 'react'
import { Wrapper } from './Style'

const Footer = () => {
  return (
    <Wrapper>
        <footer className="footer">
            <div className="footer__container container">
                <h1 className="footer__title">
                    Darshita Lakhtaria
                </h1>

                <ul className="footer__list">
                    <li>
                        <a href="#about" className="footer__link">About</a>
                    </li>

                    <li>
                        <a href="#portfolio" className="footer__link">Highlights</a>
                    </li>

                    {/* <li>
                        <a href="#testimonials" className="footer__link">Testimonials</a>
                    </li> */}
                </ul>

                <div className="footer__social">
                    <a href="mailto:lakhtariyadarshita@gmail.com" className='footer__social-link' aria-label="Email">
                    <i className="uil uil-envelope"></i>
                    </a>
                    <a href="tel:+91769894310" className='footer__social-link' aria-label="Call">
                    <i className="uil uil-phone"></i>
                    </a>
                
                    <a href="https://api.whatsapp.com/send?phone=91769894310&text=Hello%20Darshita" className='footer__social-link' target="_blank" rel="noreferrer" aria-label="Whatsapp">
                    <i className="uil uil-whatsapp"></i>
                    </a>
                </div>

                <span className="footer__copy">&#169; Darshita Lakhtaria. All rights reserved.</span>
            </div>
        </footer>
    </Wrapper>
  )
}

export default Footer
