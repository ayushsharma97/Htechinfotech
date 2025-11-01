import React from 'react';
import AnimatedSphereCanvas from '../components/AnimatedSphere';
import ServiceCard from '../components/ServiceCard';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';
import { useTypewriter, Cursor } from 'react-simple-typewriter';
import TechSkills from "../components/TechSkills";
import CompanyStats from "../components/CompanyStats";
import ProjectsSection from "../components/ProjectsSection";
import Contact from './Contact';

const services = [
  {
    icon: 'https://img.icons8.com/color/96/000000/cloud.png',
    title: 'Cloud Solutions',
    description: 'Secure and scalable cloud infrastructure tailored for your business.',
  },
  {
    icon: 'https://img.icons8.com/color/96/000000/cyber-security.png',
    title: 'Cybersecurity',
    description: 'Next-gen threat protection and monitoring.',
  },
  {
    icon: 'https://img.icons8.com/color/96/000000/code.png',
    title: 'Software Development',
    description: 'Custom software tailored to your needs.',
  },
  {
    icon: 'https://img.icons8.com/color/96/000000/server.png',
    title: 'IT Consulting',
    description: 'Strategic guidance for IT success.',
  },
];

const particlesInit = async (engine) => {
  await loadFull(engine);
};

const Home = () => {
  const navigate = useNavigate();
  const [text] = useTypewriter({
    words: ['Innovate.', 'Secure.', 'Scale.', 'Optimize.'],
    loop: 0,
    typeSpeed: 80,
    deleteSpeed: 50,
    delaySpeed: 1000,
  });

  return (
    <>
      {/* Animated Particles Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: false },
          background: { color: '#0e0e20' },
          fpsLimit: 60,
          interactivity: { events: { onHover: { enable: true, mode: 'repulse' }, resize: true }, modes: { repulse: { distance: 200 } } },
          particles: {
            color: { value: '#00aaff' },
            links: {
              color: '#00aaff',
              distance: 150,
              enable: true,
              opacity: 0.5,
              width: 2,
            },
            collisions: { enable: true },
            move: {
              directions: 'none',
              enable: true,
              outModes: { default: 'bounce' },
              random: true,
              speed: 2,
              straight: false,
            },
            number: { density: { enable: true, area: 800 }, value: 80 },
            opacity: { value: 0.5 },
            shape: { type: 'circle' },
            size: { value: { min: 1, max: 5 } },
          },
          detectRetina: true,
        }}
        style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '100%',
          height: '100vh',
          zIndex: 0,
        }}
      />

      {/* Hero Section */}
      <section className="hero-3d" style={{ position: 'relative', zIndex: 1 }}>
        <AnimatedSphereCanvas />
        <div className="hero-text-container">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Welcome to <span className="highlight">H-Tech Solution</span>
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="typewriter-text"
          >
            {text}
            <Cursor cursorStyle="|" />
          </motion.p>
          <motion.button
            className="cta-button"
            whileHover={{ scale: 1.1, backgroundColor: '#005f2e' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/services')}
            aria-label="Explore Services"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            Explore Services
          </motion.button>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="services-section" style={{ position: 'relative', zIndex: 1 }}>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Our Premier Services
        </motion.h2>

        <motion.div className="services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </motion.div>
      </section>

      <CompanyStats />

      <TechSkills />

      <ProjectsSection />

      <div id="contact">
        <Contact />
      </div>
    </>
  );
};

export default Home;