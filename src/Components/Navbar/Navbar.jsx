import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import menu_icon from '../../assets/menu-icon.png'
import { Link } from 'react-scroll';


const Navbar = () => {

  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [mobileMenu, setMobileMenu] = useState(false)

  const toggleMenu = () => {
    setMobileMenu(!mobileMenu)
  }

  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''}`}>
      <img src={logo} alt="Logo" className='logo' />
      <ul className={mobileMenu ? '' : 'hide-mobile-menu'}>
        <li> <Link to="hero" spy={true} smooth={true} offset={0} duration={500}>Home</Link></li>
        <li> <Link to="program" spy={true} smooth={true} offset={-260} duration={500}>Program</Link></li>
        <li> <Link to="about" spy={true} smooth={true} offset={-150} duration={500}>About us</Link></li>
        <li> <Link to="campus" spy={true} smooth={true} offset={-260} duration={500}>Campus</Link></li>
        <li> <Link to="testimonials" spy={true} smooth={true} offset={-260} duration={500}>Testimonials</Link></li>
        <li><button className='btn'><Link to="contact" spy={true} smooth={true} offset={-260} duration={500}>Contact Us</Link></button></li>
      </ul>
      <img src={menu_icon} alt="" className='menu-icon' onClick={toggleMenu} />
    </nav>
  )
}

export default Navbar
