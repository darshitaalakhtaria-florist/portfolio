import styled from 'styled-components'

export const Wrapper = styled.div`

.qualification__container {
    max-width: 768px;
}

.qualification__tabs {
    display: flex;
    justify-content: center;
    margin-bottom: var(--mb-2);
    background-color: var(--container-color);
    border-radius: 2rem;
    padding: 0.35rem;
    gap: 0.25rem;
    width: fit-content;
    margin-left: auto;
    margin-right: auto;
    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}

.qualification__button {
    font-size: var(--small-font-size);
    font-weight: var(--font-medium);
    color: var(--text-color);
    cursor: pointer;
    padding: 0.5rem 1.25rem;
    border-radius: 1.5rem;
    transition: background 0.3s, color 0.3s, box-shadow 0.3s;
    white-space: nowrap;
}

.qualification__button:hover {
    color: var(--title-color);
}

.qualification__icon{
    font-size: 1.1rem;
    margin-right: 0.4rem;
    vertical-align: middle;
}

.qualification__active{
    background-color: var(--title-color);
    color: #fff !important;
    box-shadow: 0 2px 10px rgba(30, 90, 45, 0.25);
}

.qualification__active:hover {
    color: #fff !important;
}

.qualification__sections {
    display: grid;
    grid-template-columns: 0.5fr;
    justify-content: center;
}

.qualification__content {
    display: none;
}

.qualification__content-active {
    display: block;
}

.qualification__data {
    display: grid;
    grid-template-columns: 1fr max-content 1fr;
    column-gap: 1.5rem;
}

.qualification__title {
    font-size: var(--normal-font-size);
    font-weight: var(--font-medium);
}

.qualification__subtitle {
    display: inline-block;
    font-size : var(--small-font-size);
    margin-bottom: var(--mb-1);
}

.qualification__calendar{
    font-size : var(--small-font-size);
}

.qualification__rounder{
    display: inline-block;
    width: 13px;
    height: 13px;
    background-color: var(--text-color);
    border-radius: 50%;
}

.qualification__line{
    display: block;
    width: 1px;
    height: 100%;
    background-color: var(--text-color);
    transform: translate(6px, -7px);
}

@media screen and (max-width: 992px) {
    .qualification__container{
        margin-left: auto;
        margin-right: auto;
    }
   
  }
  
  /* For medium devices */
  @media screen and (max-width: 768px) {
        .qualification__container{
            margin-left: var(--mb-1-5);
            margin-right: var(--mb-1-5);
        }
  }
  
  @media screen and (max-width: 576px) {
        .qualification__sections{
            grid-template-columns: initial;
        }

        .qualification__button{
            margin: 0 var(--mb-0-75);
        }
  }
  

`