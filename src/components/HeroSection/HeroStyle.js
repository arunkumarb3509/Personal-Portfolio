import styled, { keyframes } from 'styled-components';

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(-15px) rotate(1deg); }
  66% { transform: translateY(-8px) rotate(-1deg); }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const ripple = keyframes`
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(108, 99, 255, 0.4); }
  70% { transform: scale(1); box-shadow: 0 0 0 20px rgba(108, 99, 255, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(108, 99, 255, 0); }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const blink = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`;

export const HeroContainer = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: 100px 32px 60px;
  background: ${({ theme }) => theme.bg};

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(ellipse at 20% 50%, rgba(108, 99, 255, 0.08) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 20%, rgba(67, 230, 252, 0.06) 0%, transparent 50%),
                radial-gradient(ellipse at 60% 80%, rgba(255, 101, 132, 0.05) 0%, transparent 50%);
    pointer-events: none;
  }
`;

export const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  gap: 60px;
  z-index: 1;

  @media (max-width: 960px) {
    flex-direction: column-reverse;
    gap: 40px;
    text-align: center;
  }
`;

export const HeroLeftContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (max-width: 960px) {
    align-items: center;
  }
`;

export const HeroRightContainer = styled.div`
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
`;

export const Greeting = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: ${({ theme }) => theme.primary};
  letter-spacing: 3px;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 12px;

  &::before {
    content: '';
    display: block;
    width: 40px;
    height: 2px;
    background: linear-gradient(90deg, #6C63FF, #43E6FC);
    border-radius: 2px;
  }

  @media (max-width: 960px) {
    justify-content: center;
    &::before { display: none; }
  }
`;

export const Title = styled.h1`
  font-size: clamp(40px, 6vw, 70px);
  font-weight: 800;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.1;
  margin: 0;

  span {
    background: linear-gradient(135deg, #6C63FF 0%, #43E6FC 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

export const TextLoop = styled.div`
  font-size: clamp(20px, 3vw, 32px);
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 12px;
  color: ${({ theme }) => theme.text_secondary};
  flex-wrap: wrap;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const Span = styled.span`
  color: ${({ theme }) => theme.accent};
  min-width: 200px;
`;

export const SubTitle = styled.p`
  font-size: clamp(14px, 1.6vw, 18px);
  line-height: 1.8;
  color: ${({ theme }) => theme.text_secondary};
  max-width: 540px;
  margin: 8px 0 24px;

  @media (max-width: 960px) {
    text-align: center;
  }
`;

export const SocialRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const ResumeButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  padding: 14px 32px;
  color: ${({ theme }) => theme.white};
  border-radius: 50px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.5px;
  background: linear-gradient(135deg, #6C63FF 0%, #43E6FC 100%);
  background-size: 200% 200%;
  animation: ${gradientShift} 4s ease infinite;
  box-shadow: 0 4px 24px rgba(108, 99, 255, 0.4);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 32px rgba(108, 99, 255, 0.6);
  }

  &:active {
    transform: translateY(-1px);
  }
`;

export const LinkedInButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  padding: 13px 28px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 50px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  border: 1.5px solid rgba(108, 99, 255, 0.5);
  background: rgba(108, 99, 255, 0.08);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(108, 99, 255, 0.2);
    border-color: #6C63FF;
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(108, 99, 255, 0.3);
  }
`;

export const SocialIcon = styled.a`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.text_secondary};
  border: 1.5px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.03);
  text-decoration: none;
  font-size: 18px;
  transition: all 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.primary};
    background: rgba(108, 99, 255, 0.1);
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(108, 99, 255, 0.3);
  }
`;

export const ProfileImageWrapper = styled.div`
  position: relative;
  width: 350px;
  height: 350px;
  animation: ${float} 6s ease-in-out infinite;

  @media (max-width: 768px) {
    width: 260px;
    height: 260px;
  }

  @media (max-width: 480px) {
    width: 220px;
    height: 220px;
  }
`;

export const ProfileImageOrbit = styled.div`
  position: absolute;
  inset: -20px;
  border-radius: 50%;
  border: 1.5px dashed rgba(108, 99, 255, 0.3);
  animation: ${spin} 20s linear infinite;

  &::after {
    content: '';
    position: absolute;
    top: -4px;
    left: 50%;
    transform: translateX(-50%);
    width: 8px;
    height: 8px;
    background: #6C63FF;
    border-radius: 50%;
    box-shadow: 0 0 10px #6C63FF;
  }
`;

export const ProfileImageOrbit2 = styled.div`
  position: absolute;
  inset: -40px;
  border-radius: 50%;
  border: 1px dashed rgba(67, 230, 252, 0.2);
  animation: ${spin} 30s linear infinite reverse;

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 50%;
    transform: translateX(-50%);
    width: 6px;
    height: 6px;
    background: #43E6FC;
    border-radius: 50%;
    box-shadow: 0 0 10px #43E6FC;
  }
`;

export const ProfileImageGlow = styled.div`
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(108, 99, 255, 0.3) 0%, transparent 70%);
  filter: blur(20px);
  z-index: -1;
  animation: ${ripple} 3s ease-in-out infinite;
`;

export const Img = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid rgba(108, 99, 255, 0.5);
  box-shadow:
    0 0 0 6px rgba(108, 99, 255, 0.1),
    0 0 40px rgba(108, 99, 255, 0.3),
    0 20px 60px rgba(0,0,0,0.5);
  position: relative;
  z-index: 1;
  transition: all 0.3s ease;

  &:hover {
    border-color: #43E6FC;
    box-shadow:
      0 0 0 6px rgba(67, 230, 252, 0.1),
      0 0 40px rgba(67, 230, 252, 0.4),
      0 20px 60px rgba(0,0,0,0.5);
  }
`;

export const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  animation: ${float} 2s ease-in-out infinite;

  @media (max-width: 600px) {
    display: none;
  }
`;

export const ScrollLine = styled.div`
  width: 1.5px;
  height: 50px;
  background: linear-gradient(to bottom, transparent, #6C63FF, transparent);
  border-radius: 2px;
`;

export const HeroBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  border-radius: 50px;
  background: rgba(108, 99, 255, 0.1);
  border: 1px solid rgba(108, 99, 255, 0.3);
  color: ${({ theme }) => theme.primary};
  font-size: 13px;
  font-weight: 500;
  width: fit-content;

  .dot {
    width: 7px;
    height: 7px;
    background: #22C55E;
    border-radius: 50%;
    animation: ${ripple} 2s ease-in-out infinite;
  }
`;
