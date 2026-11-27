import React, { useRef, useState } from 'react'
import styled from 'styled-components'
import { motion, useInView } from 'framer-motion'
import { projects } from '../../data/constants'
import { FaGithub, FaExternalLinkAlt, FaExpand } from 'react-icons/fa'

const SectionWrapper = styled.section`
  padding: 100px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: ${({ theme }) => theme.bg};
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

const ProjectsGrid = styled.div`
  width: 100%;
  max-width: 1200px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 28px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled(motion.div)`
  background: ${({ theme }) => theme.card};
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
  cursor: pointer;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    border-color: rgba(108, 99, 255, 0.4);
    box-shadow: 0 20px 60px rgba(108, 99, 255, 0.15);
  }
`;

const CardGradient = styled.div`
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, #6C63FF, #43E6FC, #FF6584);
  opacity: 0;
  transition: opacity 0.3s ease;

  ${ProjectCard}:hover & {
    opacity: 1;
  }
`;

const CardBody = styled.div`
  padding: 28px;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 16px;
`;

const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const TechTag = styled.span`
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.primary};
  background: rgba(108, 99, 255, 0.1);
  border: 1px solid rgba(108, 99, 255, 0.2);
  padding: 3px 10px;
  border-radius: 6px;
`;

const CardTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
  line-height: 1.3;
`;

const CardDesc = styled.p`
  font-size: 14px;
  line-height: 1.8;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
`;

const CardActions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
`;

const ActionBtn = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 10px;
  transition: all 0.3s ease;
  cursor: pointer;

  ${({ primary }) => primary
    ? `
    background: linear-gradient(135deg, #6C63FF, #43E6FC);
    color: white;
    &:hover { opacity: 0.85; transform: translateY(-2px); }
  `
    : `
    color: #A0AEC0;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    &:hover { color: white; border-color: rgba(255,255,255,0.2); transform: translateY(-2px); }
  `}
`;

const ViewMoreBtn = styled(motion.button)`
  margin-top: 56px;
  padding: 14px 40px;
  border-radius: 50px;
  border: 1.5px solid rgba(108, 99, 255, 0.5);
  background: transparent;
  color: ${({ theme }) => theme.text_primary};
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Poppins', sans-serif;

  &:hover {
    background: rgba(108, 99, 255, 0.1);
    border-color: #6C63FF;
    box-shadow: 0 0 24px rgba(108, 99, 255, 0.3);
  }
`;

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.4, 0, 0.2, 1] }
  })
};

const Projects = ({ openModal, setOpenModal }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionWrapper id="projects" ref={ref}>
      <SectionHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionTag>My Work</SectionTag>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <SectionTitle>Featured <span>Projects</span></SectionTitle>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <SectionDesc>
            A collection of real-world projects I've built using modern web technologies.
          </SectionDesc>
        </motion.div>
      </SectionHeader>

      <ProjectsGrid>
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            custom={i}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={cardVariants}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
          >
            <CardGradient />
            <CardBody>
              <TagRow>
                {project.tags?.slice(0, 3).map((tag, j) => (
                  <TechTag key={j}>{tag}</TechTag>
                ))}
              </TagRow>

              <CardTitle>{project.title}</CardTitle>
              <CardDesc>{project.description}</CardDesc>

              <CardActions>
                {project.github && (
                  <ActionBtn href={project.github} target="_blank" onClick={e => e.stopPropagation()}>
                    <FaGithub size={14} /> Code
                  </ActionBtn>
                )}
                {project.webapp && (
                  <ActionBtn href={project.webapp} target="_blank" primary onClick={e => e.stopPropagation()}>
                    <FaExternalLinkAlt size={12} /> Live Demo
                  </ActionBtn>
                )}
                <ActionBtn
                  as="button"
                  style={{ marginLeft: 'auto', cursor: 'pointer', border: 'none' }}
                  onClick={() => setOpenModal({ state: true, project })}
                >
                  <FaExpand size={12} /> Details
                </ActionBtn>
              </CardActions>
            </CardBody>
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </SectionWrapper>
  )
}

export default Projects
