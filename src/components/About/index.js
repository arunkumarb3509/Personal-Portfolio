import React, { useRef } from 'react'
import styled from 'styled-components'
import { motion, useInView } from 'framer-motion'
import { Bio } from '../../data/constants'
import HeroImg from '../../images/HeroImage.png'
import { FaBriefcase, FaCode, FaGraduationCap } from 'react-icons/fa'

const SectionWrapper = styled.section`
  padding: 100px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: ${({ theme }) => theme.bgLight};
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(108, 99, 255, 0.4), transparent);
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 64px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;

const SectionTag = styled.span`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.primary};
  background: rgba(108, 99, 255, 0.1);
  border: 1px solid rgba(108, 99, 255, 0.3);
  padding: 6px 20px;
  border-radius: 50px;
`;

const SectionTitle = styled.h2`
  font-size: clamp(28px, 4vw, 44px);
  font-weight: 800;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
  span {
    background: linear-gradient(135deg, #6C63FF 0%, #43E6FC 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const AboutContent = styled.div`
  width: 100%;
  max-width: 1100px;
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 64px;
  align-items: center;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const AboutImage = styled.div`
  display: flex;
  justify-content: center;
  position: relative;
`;

const ImgWrapper = styled.div`
  width: 300px;
  height: 350px;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    inset: -12px;
    border-radius: 24px;
    border: 1px dashed rgba(108, 99, 255, 0.3);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -20px;
    right: -20px;
    width: 80px;
    height: 80px;
    background: rgba(108, 99, 255, 0.1);
    border-radius: 50%;
    filter: blur(20px);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 20px;
    border: 2px solid rgba(108, 99, 255, 0.3);
    box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(108, 99, 255, 0.15);
  }
`;

const AboutText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const AboutTitle = styled.h2`
  font-size: clamp(24px, 3vw, 36px);
  font-weight: 800;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
  line-height: 1.2;
  span {
    background: linear-gradient(135deg, #6C63FF 0%, #43E6FC 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const AboutDesc = styled.p`
  font-size: 15px;
  line-height: 1.9;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 500px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const StatCard = styled(motion.div)`
  background: ${({ theme }) => theme.card};
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 16px;
  padding: 20px 16px;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(108, 99, 255, 0.3);
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(108, 99, 255, 0.12);
  }
`;

const StatNumber = styled.div`
  font-size: 28px;
  font-weight: 800;
  background: linear-gradient(135deg, #6C63FF, #43E6FC);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 4px;
`;

const StatLabel = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.text_secondary};
  font-weight: 500;
`;

const StatIcon = styled.div`
  font-size: 20px;
  margin-bottom: 8px;
  color: ${({ theme }) => theme.primary};
`;

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionWrapper ref={ref}>
      <SectionHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionTag>Who I Am</SectionTag>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <SectionTitle>About <span>Me</span></SectionTitle>
        </motion.div>
      </SectionHeader>

      <AboutContent>
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          <AboutImage>
            <ImgWrapper>
              <img src={HeroImg} alt="Arunkumar B" />
            </ImgWrapper>
          </AboutImage>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
        >
          <AboutText>
            <AboutTitle>
              Building <span>digital experiences</span> that matter
            </AboutTitle>
            <AboutDesc>
              I'm a passionate Full Stack Developer with 3+ years of experience building
              scalable web applications. I specialize in Angular, React, Node.js, and modern
              web technologies. I love creating clean, efficient code and delivering exceptional
              user experiences.
            </AboutDesc>
            <AboutDesc>
              Currently working as an Angular Developer at Cal4Care Software Corporation, where
              I build enterprise-grade web applications. I'm driven by clean architecture,
              performance optimization, and continuous learning.
            </AboutDesc>

            <StatsGrid>
              {[
                { icon: <FaBriefcase />, number: '3+', label: 'Years Experience' },
                { icon: <FaCode />, number: '10+', label: 'Technologies' },
                { icon: <FaGraduationCap />, number: '8.11', label: 'CGPA (B.E.)' },
              ].map((stat, i) => (
                <StatCard
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <StatIcon>{stat.icon}</StatIcon>
                  <StatNumber>{stat.number}</StatNumber>
                  <StatLabel>{stat.label}</StatLabel>
                </StatCard>
              ))}
            </StatsGrid>
          </AboutText>
        </motion.div>
      </AboutContent>
    </SectionWrapper>
  )
}

export default About
