import styled from 'styled-components';
import { Link as LinkR } from 'react-router-dom';

export const Nav = styled.nav`
  background: ${({ scrolled }) =>
    scrolled
      ? 'rgba(10, 10, 15, 0.9)'
      : 'transparent'};
  backdrop-filter: ${({ scrolled }) => scrolled ? 'blur(20px)' : 'none'};
  -webkit-backdrop-filter: ${({ scrolled }) => scrolled ? 'blur(20px)' : 'none'};
  border-bottom: ${({ scrolled }) => scrolled ? '1px solid rgba(108, 99, 255, 0.15)' : 'none'};
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
`;

export const NavbarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  z-index: 1;
  width: 100%;
  padding: 0 32px;
  max-width: 1200px;
`;

export const NavLogo = styled(LinkR)`
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: ${({ theme }) => theme.text_primary};
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.5px;
`;

export const LogoSpan = styled.span`
  background: linear-gradient(135deg, #6C63FF 0%, #43E6FC 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

export const NavItems = styled.ul`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 36px;
  list-style: none;
  padding: 0;
  margin: 0;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

export const NavLink = styled.a`
  color: ${({ theme }) => theme.text_secondary};
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  position: relative;
  letter-spacing: 0.5px;

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(135deg, #6C63FF, #43E6FC);
    transition: width 0.3s ease;
    border-radius: 2px;
  }

  &:hover {
    color: ${({ theme }) => theme.text_primary};
    &::after { width: 100%; }
  }
`;

export const GitHubButton = styled.a`
  border: 1.5px solid rgba(108, 99, 255, 0.6);
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 24px;
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;
  padding: 8px 20px;
  font-weight: 500;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s ease;
  background: rgba(108, 99, 255, 0.1);
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba(108, 99, 255, 0.25);
    border-color: #6C63FF;
    box-shadow: 0 0 20px rgba(108, 99, 255, 0.3);
    transform: translateY(-1px);
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

export const MobileIcon = styled.div`
  display: none;
  cursor: pointer;
  color: ${({ theme }) => theme.text_primary};
  font-size: 1.5rem;
  transition: color 0.3s ease;

  @media screen and (max-width: 768px) {
    display: flex;
    align-items: center;
  }
`;

export const MobileMenu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  position: fixed;
  top: 70px;
  right: 0;
  width: 100%;
  padding: 24px 32px 32px;
  background: rgba(10, 10, 15, 0.97);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(108, 99, 255, 0.2);
  transform: ${({ isOpen }) => (isOpen ? 'translateY(0)' : 'translateY(-110%)')};
  opacity: ${({ isOpen }) => (isOpen ? '1' : '0')};
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 999;
`;

export const MobileLink = styled.a`
  color: ${({ theme }) => theme.text_secondary};
  font-weight: 500;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  padding: 8px 0;
  border-bottom: 1px solid rgba(108, 99, 255, 0.1);

  &:hover {
    color: ${({ theme }) => theme.primary};
    padding-left: 8px;
  }
`;
