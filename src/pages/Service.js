import React from 'react';
import ServiceCard from '../components/ServiceCard';

const services = [
  {
    icon: 'https://img.icons8.com/color/96/000000/cloud.png',
    title: 'Cloud Solutions',
    description: 'Secure and scalable cloud infrastructure tailored for your business.'
  },
  {
    icon: 'https://img.icons8.com/color/96/000000/cyber-security.png',
    title: 'Cybersecurity',
    description: 'Protecting your digital assets with cutting-edge security solutions.'
  },
  {
    icon: 'https://img.icons8.com/color/96/000000/code.png',
    title: 'Software Development',
    description: 'Custom software built to streamline operations and enhance productivity.'
  },
  {
    icon: 'https://img.icons8.com/color/96/000000/server.png',
    title: 'IT Consulting',
    description: 'Expert advice to help you maximize your IT investments.'
  }
];

const Services = () => {
  return (
    <section className="services-section services-page">
      <h2>Our IT Services</h2>
      <div className="services-grid">
        {services.map(({ icon, title, description }) => (
          <ServiceCard
            key={title}
            icon={icon}
            title={title}
            description={description}
          />
        ))}
      </div>
    </section>
  );
};

export default Services;