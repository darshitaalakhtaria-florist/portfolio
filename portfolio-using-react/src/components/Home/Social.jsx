import React from 'react'
import { Socialcss } from './Style'


const Social = () => {
  return (

    <Socialcss>
    
    <div className='home__social'>
      <a href="mailto:lakhtariyadarshita@gmail.com" className='home__social-icon' aria-label="Email Darshita">
      <i className="uil uil-envelope"></i>
        </a>
      <a href="tel:+91769894310" className='home__social-icon' aria-label="Call Darshita">
      <i className="uil uil-phone"></i>
        </a>
      
      <a href="https://api.whatsapp.com/send?phone=91769894310&text=Hello%20Darshita" className='home__social-icon' target="_blank" rel="noreferrer" aria-label="WhatsApp Darshita">
      <i className="uil uil-whatsapp"></i>
        </a>
    </div>
    </Socialcss>
  )
}

export default Social
