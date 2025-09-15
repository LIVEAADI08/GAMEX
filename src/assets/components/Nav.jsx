import React from 'react'
import './Nav.css'
import { Link } from 'react-router-dom'   

const Nav = () => {
  return (
    <div>
      <ul  className='navbar'>
        <li id='guessbx'>
            <Link to="/guess">Guess NO.</Link>   
        </li>

         <li id='guessbx'>
            <Link to="/SPS">RPS</Link>   
        </li>
          <li id='guessbx'>
            <Link to="/Dice">DICE </Link>   
        </li>

      </ul>
    </div>
  )
}

export default Nav
