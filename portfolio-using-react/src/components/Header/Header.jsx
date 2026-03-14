import React, { useState, useEffect } from 'react';
import { Wrapper } from './Style';

const Header = () => {
  const [toggle, setToggle] = useState(false);
  const [activeNav, setActiveNav] = useState("#home");

  useEffect(() => {
    window.addEventListener("scroll", function(){
      const header = document.querySelector('.header');
      if(this.scrollY >= 80) header.classList.add("scroll-header");
      else header.classList.remove("scroll-header");
    });
  }, []);

  const toggleVisibility = () => {
    setToggle(!toggle);
  }

  return (
    <Wrapper>
      <header className="header">
        <nav className="nav container">
          <a href="#home" className="nav__logo">Darshita.</a>

          <div className={toggle ? "nav__menu show-menu" : "nav__menu"}>
            <ul className="nav__list grid">
              <li className="nav__item">
                <a href="#home" 
                  className={activeNav === "#home" ? "nav__link active-link" : "nav__link"}
                  onClick={() => setActiveNav("#home")}>
                  <i className='uil uil-estate nav__icon'></i>Home
                </a>
              </li>

              <li className="nav__item">
                <a href="#about" className={activeNav === "#about"? "nav__link active-link" : "nav__link"}
                  onClick={() => setActiveNav("#about")}>
                  <i className='uil uil-user nav__icon'></i>About
                </a>
              </li>

              <li className="nav__item">
                <a href="#skills" className={activeNav === "#skills"? "nav__link active-link" : "nav__link"}
                  onClick={() => setActiveNav("#skills")}>
                  <i className='uil uil-file-alt nav__icon'></i>Skills
                </a>
              </li>

              <li className="nav__item">
                <a href="#services" className={activeNav === "#services"? "nav__link active-link" : "nav__link"}
                  onClick={() => setActiveNav("#services")}>
                  <i className='uil uil-leaf nav__icon'></i>Expertise
                </a>
              </li>

              <li className="nav__item">
                <a href="#qualification" className={activeNav === "#qualification"? "nav__link active-link" : "nav__link"}
                  onClick={() => setActiveNav("#qualification")}>
                  <i className='uil uil-graduation-cap nav__icon'></i>Education
                </a>
              </li>

              <li className="nav__item">
                <a href="#portfolio" className={activeNav === "#portfolio"? "nav__link active-link" : "nav__link"}
                  onClick={() => setActiveNav("#portfolio")}>
                  <i className='uil uil-flower nav__icon'></i>Highlights
                </a>
              </li>

              <li className="nav__item">
                <a href="#contact" className={activeNav === "#contact"? "nav__link active-link" : "nav__link"}
                  onClick={() => setActiveNav("#contact")}>
                  <i className='uil uil-message nav__icon'></i>Contact
                </a>
              </li>
            </ul>

            <i className='uil uil-times nav__close' onClick={toggleVisibility}></i>
          </div>

          <div className='nav__toggle'>
            <i className='uil uil-apps' onClick={toggleVisibility}></i>
          </div>
        </nav>
      </header>
    </Wrapper>
  );
}

export default Header;
