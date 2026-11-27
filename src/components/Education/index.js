import React, { useRef } from 'react'
import styled from 'styled-components'
import { motion, useInView } from 'framer-motion'
import { education } from '../../data/constants'
import { FaGraduationCap } from 'react-icons/fa'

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

const SectionDesc = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.text_secondary};
  max-width: 500px;
  line-height: 1.7;
  text-align: center;
`;

const EducationGrid = styled.div`
  width: 100%;
  max-width: 900px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const EduCard = styled(motion.div)`
  background: ${({ theme }) => theme.card};
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  padding: 28px 32px;
  display: flex;
  align-items: flex-start;
  gap: 24px;
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; bottom: 0;
    width: 3px;
    background: linear-gradient(to bottom, #6C63FF, #43E6FC);
    border-radius: 3px 0 0 3px;
    transform: scaleY(0);
    transform-origin: top;
    transition: transform 0.4s ease;
  }

  &:hover {
    border-color: rgba(108, 99, 255, 0.3);
    box-shadow: 0 16px 48px rgba(108, 99, 255, 0.12);
    transform: translateX(6px);
    &::before { transform: scaleY(1); }
  }

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 16px;
  }
`;

const SchoolLogo = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 16px;
  overflow: hidden;
  flex-shrink: 0;
  background: rgba(108, 99, 255, 0.08);
  border: 1px solid rgba(108, 99, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    padding: 8px;
  }
`;

const EduInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const EduTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  flex-wrap: wrap;
`;

const SchoolName = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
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
`;

const Degree = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.5;
`;

const GradeBadge = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.accent};
  background: rgba(67, 230, 252, 0.08);
  border: 1px solid rgba(67, 230, 252, 0.2);
  padding: 4px 14px;
  border-radius: 8px;
  width: fit-content;
  margin-top: 4px;
`;

const cardVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: (i) => ({
    opacity: 1, x: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.4, 0, 0.2, 1] }
  })
};

const Education = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionWrapper id="education" ref={ref}>
      <SectionHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionTag>Academic Background</SectionTag>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <SectionTitle>My <span>Education</span></SectionTitle>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <SectionDesc>
            My academic journey that shaped my technical foundation and problem-solving skills.
          </SectionDesc>
        </motion.div>
      </SectionHeader>

      <EducationGrid>
        {education.map((edu, i) => (
          <EduCard
            key={edu.id}
            custom={i}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={cardVariants}
            whileHover={{ scale: 1.01 }}
          >
            <SchoolLogo>
              {edu.img
                ? <img src={edu.img} alt={edu.school} />
                : <FaGraduationCap size={32} color="#6C63FF" />
              }
            </SchoolLogo>
            <EduInfo>
              <EduTop>
                <SchoolName>{edu.school}</SchoolName>
                <DateBadge>{edu.date}</DateBadge>
              </EduTop>
              <Degree>{edu.degree}</Degree>
              <GradeBadge>🎓 {edu.grade}</GradeBadge>
            </EduInfo>
          </EduCard>
        ))}
      </EducationGrid>
    </SectionWrapper>
  )
}

export default Education
