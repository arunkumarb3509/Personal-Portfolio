import React, { useRef } from 'react'
import styled from 'styled-components'
import { motion, useInView } from 'framer-motion'
import { experiences } from '../../data/constants'
import { FaBriefcase } from 'react-icons/fa'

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
    top: 0;
    left: 0;
    right: 0;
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

const SectionDesc = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.text_secondary};
  max-width: 500px;
  line-height: 1.7;
  text-align: center;
`;

const Timeline = styled.div`
  width: 100%;
  max-width: 900px;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0;

  &::before {
    content: '';
    position: absolute;
    left: 44px;
    top: 0;
    bottom: 0;
    width: 1.5px;
    background: linear-gradient(to bottom, #6C63FF, #43E6FC, transparent);

    @media (max-width: 600px) {
      left: 24px;
    }
  }
`;

const TimelineItem = styled(motion.div)`
  display: flex;
  gap: 32px;
  position: relative;
  padding-bottom: 48px;

  &:last-child { padding-bottom: 0; }

  @media (max-width: 600px) {
    gap: 20px;
  }
`;

const TimelineDotWrapper = styled.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 1;
`;

const TimelineDot = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: rgba(108, 99, 255, 0.1);
  border: 2px solid rgba(108, 99, 255, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  transition: all 0.3s ease;

  img {
    width: 36px;
    height: 36px;
    object-fit: contain;
    border-radius: 8px;
  }

  @media (max-width: 600px) {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    img { width: 26px; height: 26px; }
  }
`;

const ExperienceCard = styled(motion.div)`
  flex: 1;
  background: ${({ theme }) => theme.card};
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  padding: 28px;
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(to bottom, #6C63FF, #43E6FC);
    border-radius: 3px 0 0 3px;
    transform: scaleY(0);
    transform-origin: top;
    transition: transform 0.4s ease;
  }

  &:hover {
    border-color: rgba(108, 99, 255, 0.3);
    box-shadow: 0 20px 60px rgba(108, 99, 255, 0.12);
    transform: translateX(6px);
    &::before { transform: scaleY(1); }
  }
`;

const CardTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
  flex-wrap: wrap;
`;

const RoleInfo = styled.div`
  flex: 1;
`;

const Role = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0 0 4px;
`;

const Company = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 2px;
`;

const DateBadge = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.text_secondary};
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 4px 12px;
  border-radius: 50px;
  white-space: nowrap;
  flex-shrink: 0;
  height: fit-content;
`;

const Description = styled.p`
  font-size: 14px;
  line-height: 1.8;
  color: ${({ theme }) => theme.text_secondary};
  margin: 12px 0 16px;
  white-space: pre-line;
`;

const SkillTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const SkillBadge = styled.span`
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme }) => theme.accent};
  background: rgba(67, 230, 252, 0.08);
  border: 1px solid rgba(67, 230, 252, 0.2);
  padding: 4px 12px;
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(67, 230, 252, 0.15);
    border-color: rgba(67, 230, 252, 0.4);
  }
`;

const itemVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: (i) => ({
    opacity: 1, x: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: [0.4, 0, 0.2, 1] }
  })
};

const Experience = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionWrapper id="experience" ref={ref}>
      <SectionHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionTag>My Journey</SectionTag>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <SectionTitle>Work <span>Experience</span></SectionTitle>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <SectionDesc>
            My professional journey building real-world applications.
          </SectionDesc>
        </motion.div>
      </SectionHeader>

      <Timeline>
        {experiences.map((exp, i) => (
          <TimelineItem key={i} custom={i} initial="hidden" animate={inView ? "visible" : "hidden"} variants={itemVariants}>
            <TimelineDotWrapper>
              <TimelineDot>
                {exp.img
                  ? <img src={exp.img} alt={exp.company} />
                  : <FaBriefcase size={18} color="#6C63FF" />
                }
              </TimelineDot>
            </TimelineDotWrapper>

            <ExperienceCard whileHover={{ scale: 1.01 }}>
              <CardTop>
                <RoleInfo>
                  <Role>{exp.role}</Role>
                  <Company>{exp.company}</Company>
                </RoleInfo>
                <DateBadge>{exp.date}</DateBadge>
              </CardTop>

              {exp.desc && <Description>{exp.desc}</Description>}

              {exp.skills && (
                <SkillTags>
                  {exp.skills.map((skill, j) => (
                    <SkillBadge key={j}>{skill}</SkillBadge>
                  ))}
                </SkillTags>
              )}
            </ExperienceCard>
          </TimelineItem>
        ))}
      </Timeline>
    </SectionWrapper>
  )
}

export default Experience
