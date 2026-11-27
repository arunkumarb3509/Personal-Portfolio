import React, { useState, useEffect } from 'react'
import {
  Nav, NavLink, NavbarContainer, LogoSpan, NavLogo,
  NavItems, GitHubButton, ButtonContainer, MobileIcon, MobileMenu, MobileLink
} from './NavbarStyledComponent'
import { FaBars, FaTimes, FaGithub } from 'react-icons/fa';
import { Bio } from '../../data/constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Nav scrolled={scrolled}>
      <NavbarContainer>
        <NavLogo to='/'>
          <LogoSpan>{'<'}</LogoSpan>
          Arun
          <LogoSpan>{'/>'}</LogoSpan>
        </NavLogo>

        <MobileIcon onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </MobileIcon>

        <NavItems>
          <NavLink href="#about">About</NavLink>
          <NavLink href='#skills'>Skills</NavLink>
          <NavLink href='#experience'>Experience</NavLink>
          <NavLink href='#projects'>Projects</NavLink>
          <NavLink href='#education'>Education</NavLink>
          <NavLink href='#contact'>Contact</NavLink>
        </NavItems>

        <ButtonContainer>
          <GitHubButton href={Bio.github} target="_blank">
            <FaGithub size={16} /> GitHub
          </GitHubButton>
        </ButtonContainer>

        <MobileMenu isOpen={isOpen}>
          {['about','skills','experience','projects','education','contact'].map(section => (
            <MobileLink
              key={section}
              href={`#${section}`}
              onClick={() => setIsOpen(false)}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </MobileLink>
          ))}
          <GitHubButton
            style={{ marginTop: '8px', justifyContent: 'center' }}
            href={Bio.github}
            target="_blank"
          >
            <FaGithub size={16} /> GitHub Profile
          </GitHubButton>
        </MobileMenu>
      </NavbarContainer>
    </Nav>
  )
}

export default Navbar
