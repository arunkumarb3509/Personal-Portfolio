import { CloseRounded, GitHub, OpenInNew } from '@mui/icons-material';
import { Modal } from '@mui/material';
import React from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 20px;
  overflow-y: auto;
`;

const ModalCard = styled(motion.div)`
  max-width: 700px;
  width: 100%;
  background: ${({ theme }) => theme.card};
  border: 1px solid rgba(108, 99, 255, 0.2);
  border-radius: 24px;
  padding: 36px;
  position: relative;
  box-shadow: 0 40px 100px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(108, 99, 255, 0.1);
  margin: auto;
`;

const TopBar = styled.div`
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, #6C63FF, #43E6FC, #FF6584);
  border-radius: 24px 24px 0 0;
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.text_secondary};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: ${({ theme }) => theme.text_primary};
  }
`;

const ModalTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0 0 8px;
  padding-right: 48px;
`;

const DateText = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 20px;
`;

const TagsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
`;

const Tag = styled.span`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.primary};
  background: rgba(108, 99, 255, 0.1);
  border: 1px solid rgba(108, 99, 255, 0.25);
  padding: 4px 12px;
  border-radius: 8px;
`;

const Description = styled.p`
  font-size: 15px;
  line-height: 1.8;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0 0 28px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const ActionBtn = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  padding: 12px 24px;
  border-radius: 12px;
  transition: all 0.3s ease;
  cursor: pointer;

  ${({ primary }) => primary
    ? `
    background: linear-gradient(135deg, #6C63FF, #43E6FC);
    color: white;
    box-shadow: 0 4px 20px rgba(108, 99, 255, 0.4);
    &:hover { opacity: 0.85; transform: translateY(-2px); }
  `
    : `
    color: #A0AEC0;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.1);
    &:hover { color: white; border-color: rgba(255,255,255,0.25); transform: translateY(-2px); }
  `}
`;

const ProjectDetails = ({ openModal, setOpenModal }) => {
  const project = openModal?.project;
  if (!project) return null;

  const handleClose = () => setOpenModal({ state: false, project: null });

  return (
    <Overlay onClick={handleClose}>
      <ModalCard
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <TopBar />
        <CloseBtn onClick={handleClose}><CloseRounded style={{ fontSize: 18 }} /></CloseBtn>

        <ModalTitle>{project.title}</ModalTitle>
        {project.date && <DateText>{project.date}</DateText>}

        <TagsRow>
          {project.tags?.map((tag, i) => <Tag key={i}>{tag}</Tag>)}
        </TagsRow>

        <Description>{project.description}</Description>

        <ButtonGroup>
          {project.github && (
            <ActionBtn href={project.github} target="_blank">
              <GitHub style={{ fontSize: 16 }} /> View Code
            </ActionBtn>
          )}
          {project.webapp && (
            <ActionBtn href={project.webapp} target="_blank" primary="true">
              <OpenInNew style={{ fontSize: 16 }} /> Live Demo
            </ActionBtn>
          )}
        </ButtonGroup>
      </ModalCard>
    </Overlay>
  )
}

export default ProjectDetails
