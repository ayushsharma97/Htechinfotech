import React, { useState, useRef } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "E-Commerce Web App",
    description: "High-performance e-commerce platform with secure payments.",
    img: "https://images.unsplash.com/photo-1519337265831-281ec6cc8514?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Real Estate Listing",
    description: "Responsive property listings with maps and filters.",
    img: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Mobile Banking App",
    description: "Secure and user-friendly mobile banking experience.",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Social Media Platform",
    description: "Feature-rich social media app with real-time messaging.",
    img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80",
  },
];

// This component applies 3D tilt effect on mousemove/focus
const ProjectCard = ({ title, description, img }) => {
  const cardRef = useRef(null);
  const [rotation, setRotation] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // Mouse X within card
    const y = e.clientY - rect.top; // Mouse Y within card
    const rotateX = ((y / rect.height) - 0.5) * 15; // Range -7.5 to +7.5 deg
    const rotateY = ((x / rect.width) - 0.5) * -15; // Range -7.5 to +7.5 deg
    setRotation({ rotateX, rotateY });
  };

  const resetRotation = () => {
    setRotation({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      ref={cardRef}
      className="unique-project-card"
      style={{
        transform: `perspective(600px) rotateX(${rotation.rotateX}deg) rotateY(${rotation.rotateY}deg)`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetRotation}
      tabIndex={0}
      onFocus={() => { }}
      onBlur={resetRotation}
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 120, damping: 16 }}
      whileHover={{ scale: 1.06, boxShadow: "0 25px 50px rgba(0,170,255,0.5)" }}
    >
      <div className="image-wrapper" aria-label={`${title} screenshot`}>
        <img src={img} alt={title} loading="lazy" />
      </div>
      <div className="content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      {/* Layered shadows for depth */}
      <div className="shadow-layer shadow1"></div>
      <div className="shadow-layer shadow2"></div>
      <div className="shadow-layer shadow3"></div>
    </motion.article>
  );
};

const ProjectsSection = () => {
  return (
    <section className="unique-projects-section" aria-label="Our Projects">
      <motion.h2
        initial={{ opacity: 1 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Check Our Projects
      </motion.h2>
      
      <div className="unique-projects-grid">
        {projects.map(({ id, title, description, img }) => (
          <ProjectCard key={id} title={title} description={description} img={img} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;