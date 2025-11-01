import React from 'react';
import { motion } from 'framer-motion';

const cardHover = {
  scale: 1.1,
  rotate: 3,
  boxShadow: '0 15px 30px rgba(0,0,0,0.25)',
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.8 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', bounce: 0.4, duration: 1 } },
};

const ServiceCard = ({ icon, title, description }) => (
  <motion.div
    className="service-card-advanced"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={cardVariants}
    whileHover={cardHover}
    whileTap={{ scale: 0.95 }}
    tabIndex={0}
  >
    <motion.img
      src={icon}
      alt={title}
      className="service-icon"
      whileHover={{ rotate: 15, scale: 1.15 }}
      transition={{ type: 'spring', stiffness: 200, damping: 12 }}
      loading="lazy"
    />
    <motion.h3>{title}</motion.h3>
    <motion.p>{description}</motion.p>
  </motion.div>
);

export default ServiceCard;