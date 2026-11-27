import React, { useRef, useState } from 'react'
import styled from 'styled-components'
import { motion, useInView } from 'framer-motion'
import { FaPhoneAlt, FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa'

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

const ContactContent = styled.div`
  width: 100%;
  max-width: 1100px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: start;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const ContactLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const ContactTitle = styled.h3`
  font-size: 24px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0 0 4px;
`;

const ContactSubtext = styled.p`
  font-size: 15px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.7;
  margin: 0 0 16px;
`;

const InfoCard = styled(motion.a)`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px 24px;
  background: ${({ theme }) => theme.card};
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 16px;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(108, 99, 255, 0.4);
    box-shadow: 0 12px 36px rgba(108, 99, 255, 0.12);
    transform: translateX(6px);
  }
`;

const IconBox = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: rgba(108, 99, 255, 0.12);
  border: 1px solid rgba(108, 99, 255, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.primary};
  font-size: 18px;
  flex-shrink: 0;
  transition: all 0.3s ease;

  ${InfoCard}:hover & {
    background: rgba(108, 99, 255, 0.2);
  }
`;

const InfoText = styled.div`
  flex: 1;
`;

const InfoLabel = styled.div`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 2px;
`;

const InfoValue = styled.div`
  font-size: 15px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
`;

/* Contact Form */
const ContactForm = styled(motion.form)`
  background: ${({ theme }) => theme.card};
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 24px;
  padding: 36px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FormLabel = styled.label`
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
  letter-spacing: 0.5px;
`;

const FormInput = styled.input`
  background: rgba(255, 255, 255, 0.04);
  border: 1.5px solid rgba(108, 99, 255, 0.15);
  border-radius: 12px;
  padding: 12px 16px;
  color: ${({ theme }) => theme.text_primary};
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  transition: all 0.3s ease;
  outline: none;

  &::placeholder { color: rgba(160, 174, 192, 0.4); }

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.1);
    background: rgba(108, 99, 255, 0.04);
  }
`;

const FormTextarea = styled.textarea`
  background: rgba(255, 255, 255, 0.04);
  border: 1.5px solid rgba(108, 99, 255, 0.15);
  border-radius: 12px;
  padding: 12px 16px;
  color: ${({ theme }) => theme.text_primary};
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  resize: vertical;
  min-height: 120px;
  transition: all 0.3s ease;
  outline: none;

  &::placeholder { color: rgba(160, 174, 192, 0.4); }

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.1);
    background: rgba(108, 99, 255, 0.04);
  }
`;

const SubmitBtn = styled(motion.button)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 32px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #6C63FF 0%, #43E6FC 100%);
  color: white;
  font-size: 15px;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
  cursor: pointer;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 20px rgba(108, 99, 255, 0.4);

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const SuccessMsg = styled.div`
  color: #22C55E;
  font-size: 14px;
  font-weight: 500;
  text-align: center;
  padding: 12px;
  background: rgba(34, 197, 94, 0.08);
  border: 1px solid rgba(34, 197, 94, 0.2);
  border-radius: 10px;
`;

const infoVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: (i) => ({
    opacity: 1, x: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: [0.4, 0, 0.2, 1] }
  })
};

const contactLinks = [
  {
    icon: <FaEnvelope />,
    label: 'Email',
    value: 'arunkumarb3509@gmail.com',
    href: 'mailto:arunkumarb3509@gmail.com'
  },
  {
    icon: <FaPhoneAlt />,
    label: 'Phone',
    value: '+91 6380186380',
    href: 'tel:+916380186380'
  },
  {
    icon: <FaLinkedin />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/arun95',
    href: 'https://www.linkedin.com/in/arun95/'
  },
  {
    icon: <FaGithub />,
    label: 'GitHub',
    value: 'github.com/arun95',
    href: 'https://github.com'
  },
  {
    icon: <FaMapMarkerAlt />,
    label: 'Location',
    value: 'Tamil Nadu, India',
    href: null
  },
];

const Contact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    await new Promise(r => setTimeout(r, 1200));
    setSubmitted(true);
    setSending(false);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <SectionWrapper id="contact" ref={ref}>
      <SectionHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionTag>Get In Touch</SectionTag>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <SectionTitle>Contact <span>Me</span></SectionTitle>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <SectionDesc>
            Feel free to reach out for collaboration, opportunities, or just to say hello!
          </SectionDesc>
        </motion.div>
      </SectionHeader>

      <ContactContent>
        <ContactLeft>
          <div>
            <ContactTitle>Let's work together</ContactTitle>
            <ContactSubtext>
              I'm currently open to new opportunities. Whether you have a project in mind,
              a question, or just want to connect — my inbox is always open!
            </ContactSubtext>
          </div>
          {contactLinks.map((item, i) => (
            <InfoCard
              key={i}
              custom={i}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={infoVariants}
              as={item.href ? motion.a : motion.div}
              href={item.href || undefined}
              target={item.href && item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href && item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              <IconBox>{item.icon}</IconBox>
              <InfoText>
                <InfoLabel>{item.label}</InfoLabel>
                <InfoValue>{item.value}</InfoValue>
              </InfoText>
            </InfoCard>
          ))}
        </ContactLeft>

        <ContactForm
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <FormTitle>Send a Message</FormTitle>
          <FormRow>
            <FormGroup>
              <FormLabel>Your Name</FormLabel>
              <FormInput
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Email Address</FormLabel>
              <FormInput
                type="email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </FormGroup>
          </FormRow>
          <FormGroup>
            <FormLabel>Subject</FormLabel>
            <FormInput
              type="text"
              name="subject"
              placeholder="What's this about?"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </FormGroup>
          <FormGroup>
            <FormLabel>Message</FormLabel>
            <FormTextarea
              name="message"
              placeholder="Tell me about your project or inquiry..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </FormGroup>
          {submitted && <SuccessMsg>✅ Message sent! I'll get back to you soon.</SuccessMsg>}
          <SubmitBtn
            type="submit"
            disabled={sending}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaPaperPlane size={14} />
            {sending ? 'Sending...' : 'Send Message'}
          </SubmitBtn>
        </ContactForm>
      </ContactContent>
    </SectionWrapper>
  )
}

export default Contact
