import React from 'react';
import image from '../components/Logo.png'
import './Hpage.css'

const Hpage = () => {
  return (
    <div className='headpage'>
      <h1 id='logoname'>GAMEX</h1>
      <img src={image} alt="logoimg" id='Logoimg' />
    </div>
  )
}

export default Hpage
