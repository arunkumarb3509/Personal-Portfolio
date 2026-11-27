import React, { useEffect, useRef } from 'react'
import {
  HeroContainer, HeroInnerContainer, HeroLeftContainer, HeroRightContainer,
  Title, TextLoop, Span, SubTitle, SocialRow, ResumeButton, LinkedInButton,
  ProfileImageWrapper, ProfileImageOrbit, ProfileImageOrbit2, ProfileImageGlow,
  Img, ScrollIndicator, ScrollLine, HeroBadge, Greeting, SocialIcon
} from './HeroStyle'
import HeroImg from '../../images/HeroImage.png'
import Typewriter from 'typewriter-effect';
import { Bio } from '../../data/constants';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaArrowDown } from 'react-icons/fa';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.4, 0, 0.2, 1] }
  })
};

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } }
};

const HeroSection = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.color = Math.random() > 0.5 ? '108, 99, 255' : '67, 230, 252';
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = `rgba(${this.color}, 1)`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < 80; i++) particles.push(new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });

      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 100) {
            ctx.save();
            ctx.globalAlpha = (1 - dist / 100) * 0.08;
            ctx.strokeStyle = `rgba(108, 99, 255, 1)`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
            ctx.restore();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div id="about" style={{ position: 'relative' }}>
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          pointerEvents: 'none', zIndex: 0
        }}
      />
      <HeroContainer>
        <HeroInnerContainer>
          {/* Left Side */}
          <HeroLeftContainer>
            <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUp}>
              <HeroBadge>
                <span className="dot" />
                Available for work
              </HeroBadge>
            </motion.div>

            <motion.div initial="hidden" animate="visible" custom={1} variants={fadeUp}>
              <Greeting>Hello, World!</Greeting>
            </motion.div>

            <motion.div initial="hidden" animate="visible" custom={2} variants={fadeUp}>
              <Title>
                I'm <span>{Bio.name}</span>
              </Title>
            </motion.div>

            <motion.div initial="hidden" animate="visible" custom={3} variants={fadeUp}>
              <TextLoop>
                <span>A</span>
                <Span>
                  <Typewriter
                    options={{
                      strings: [
                        'Full Stack Developer',
                        'Angular Developer',
                        'React Developer',
                        'MEAN Stack Developer',
                      ],
                      autoStart: true,
                      loop: true,
                      delay: 50,
                      deleteSpeed: 30,
                    }}
                  />
                </Span>
              </TextLoop>
            </motion.div>

            <motion.div initial="hidden" animate="visible" custom={4} variants={fadeUp}>
              <SubTitle>{Bio.description}</SubTitle>
            </motion.div>

            <motion.div initial="hidden" animate="visible" custom={5} variants={fadeUp}>
              <SocialRow>
                <ResumeButton href={Bio.resume} target="_blank">
                  <FaDownload size={14} /> Resume
                </ResumeButton>
                <LinkedInButton href={Bio.linkedin} target="_blank">
                  <FaLinkedin size={16} /> LinkedIn
                </LinkedInButton>
                <SocialIcon href={Bio.github} target="_blank" title="GitHub">
                  <FaGithub />
                </SocialIcon>
                <SocialIcon href="mailto:arunkumarb3509@gmail.com" title="Email">
                  <FaEnvelope />
                </SocialIcon>
              </SocialRow>
            </motion.div>
          </HeroLeftContainer>

          {/* Right Side - Profile Image */}
          <motion.div initial="hidden" animate="visible" variants={fadeRight}>
            <HeroRightContainer>
              <ProfileImageWrapper>
                <ProfileImageOrbit />
                <ProfileImageOrbit2 />
                <ProfileImageGlow />
                <Img src={HeroImg} alt="Arunkumar B" />
              </ProfileImageWrapper>
            </HeroRightContainer>
          </motion.div>
        </HeroInnerContainer>

        <ScrollIndicator>
          <ScrollLine />
          <FaArrowDown size={12} />
          <span>Scroll</span>
        </ScrollIndicator>
      </HeroContainer>
    </div>
  )
}

export default HeroSection
