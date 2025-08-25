/* eslint-disable no-unused-vars */
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.svg';
import '../Menu/Menu.css'
import { useEffect, useState } from 'react';
import {Menu, Moon, Sun, X} from 'lucide-react'

const MenuItem = () => {
 
  const [menu, setMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(false)

  const toggleMenu = () => {
    setMenu(!menu)
    setDarkMode(!darkMode)
  }

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark');
    }
  })

  return (
    <div className="menubar">
      <div className="logo">
        <img src={logo} alt="logo" />
      </div>
      <nav className="desktop-nav">
        <ul>
          <li>
            {' '}
            <Link to={'/'}>Home</Link>
          </li>
          <li>
            <Link to={'/about'}>About</Link>
          </li>
          <li>
            <Link to={'/service'}>Service</Link>
          </li>

          <li>
            <Link to={'/contact'}>Contact</Link>
          </li>
        </ul>
      </nav>

      <div className="btn-area">
        <button>Log in</button>
        <div className=''>
          {darkMode ? (
            <Sun width={20} height={20} onClick={toggleMenu} />
          ) : (
            <Moon width={20} height={20} onClick={toggleMenu} />
          )}
        </div>
        {menu ? (
          <X
            size={28}
            color="black"
            className="hamburger"
            onClick={toggleMenu}
          />
        ) : (
          <Menu
            size={28}
            color="black"
            className="hamburger"
            onClick={toggleMenu}
          />
        )}

        {menu && (
          <nav className="mobile-nav">
            <ul>
              <li>
                {' '}
                <Link to={'/'}>Home</Link>
              </li>
              <li>
                <Link to={'/about'}>About</Link>
              </li>
              <li>
                <Link to={'/service'}>Service</Link>
              </li>

              <li>
                <Link to={'/contact'}>Contact</Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}

export default MenuItem