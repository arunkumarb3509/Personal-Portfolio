import React, { useRef } from 'react'
import styled, { keyframes } from 'styled-components'
import { skills } from '../../data/constants'
import { motion, useInView } from 'framer-motion'

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const SectionWrapper = styled.section`
  padding: 100px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  background: ${({ theme }) => theme.bg};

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
`;

const SkillsGrid = styled.div`
  width: 100%;
  max-width: 1100px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 28px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const SkillCard = styled(motion.div)`
  background: ${({ theme }) => theme.card};
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
  cursor: default;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, #6C63FF, #43E6FC);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s ease;
  }

  &:hover {
    border-color: rgba(108, 99, 255, 0.3);
    transform: translateY(-8px);
    box-shadow: 0 20px 60px rgba(108, 99, 255, 0.15);
    &::before { transform: scaleX(1); }
  }
`;

const SkillCardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const SkillIconBox = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: rgba(108, 99, 255, 0.1);
  border: 1px solid rgba(108, 99, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
`;

const SkillCardTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const SkillCardSubtitle = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;

const SkillTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const SkillTag = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.07);
  color: ${({ theme }) => theme.text_secondary};
  font-size: 13px;
  font-weight: 500;
  transition: all 0.25s ease;
  cursor: default;

  &:hover {
    background: rgba(108, 99, 255, 0.12);
    border-color: rgba(108, 99, 255, 0.4);
    color: ${({ theme }) => theme.text_primary};
    transform: scale(1.05);
  }

  img {
    width: 20px;
    height: 20px;
    object-fit: contain;
  }
`;

const categoryConfig = {
  'Frontend': { icon: '🖥️', subtitle: 'UI/UX Development' },
  'Backend': { icon: '⚙️', subtitle: 'Server-Side Development' },
  'Databases & Tools': { icon: '🗄️', subtitle: 'Data & DevOps' },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.4, 0, 0.2, 1] }
  })
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i) => ({
    opacity: 1, scale: 1,
    transition: { delay: i * 0.05, duration: 0.3 }
  })
};

const Skills = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionWrapper id="skills" ref={ref}>
      <SectionHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionTag>What I Know</SectionTag>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <SectionTitle>Technical <span>Skills</span></SectionTitle>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <SectionDesc>
            Technologies I've worked with over the past 3+ years building production-grade applications.
          </SectionDesc>
        </motion.div>
      </SectionHeader>

      <SkillsGrid>
        {skills.map((category, i) => {
          const config = categoryConfig[category.title] || { icon: '⚡', subtitle: '' };
          return (
            <SkillCard
              key={category.title}
              custom={i}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={cardVariants}
              whileHover={{ scale: 1.01 }}
            >
              <SkillCardHeader>
                <SkillIconBox>{config.icon}</SkillIconBox>
                <div>
                  <SkillCardTitle>{category.title}</SkillCardTitle>
                  <SkillCardSubtitle>{config.subtitle}</SkillCardSubtitle>
                </div>
              </SkillCardHeader>
              <SkillTags>
                {category.skills.map((skill, j) => (
                  <SkillTag
                    key={skill.name}
                    custom={j}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    variants={tagVariants}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <img src={skill.image} alt={skill.name} />
                    {skill.name}
                  </SkillTag>
                ))}
              </SkillTags>
            </SkillCard>
          );
        })}
      </SkillsGrid>
    </SectionWrapper>
  )
}

export default Skills
