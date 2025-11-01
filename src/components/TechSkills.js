import React, { useState } from "react";
import { motion } from "framer-motion";

const skills = [
    { name: "React JS", icon: "https://img.icons8.com/color/96/000000/react-native.png" },
    { name: "React Native", icon: "https://img.icons8.com/color/96/000000/react-native.png" },
    {
        name: "Blockchain",
        icon: "https://img.icons8.com/color/48/blockchain.png",
    },
    { name: "Rust", icon: "https://img.icons8.com/color/96/000000/rust-programming-language.png" },
    { name: "Unity", icon: "https://img.icons8.com/color/96/000000/unity.png" },
    { name: "Node.js", icon: "https://img.icons8.com/color/96/000000/nodejs.png" },
    { name: "Kotlin", icon: "https://img.icons8.com/color/96/000000/kotlin.png" },
    { name: "Swift", icon: "https://img.icons8.com/color/96/000000/swift.png" },

    // Added skills
    { name: "Ruby", icon: "https://img.icons8.com/color/96/000000/ruby-programming-language.png" },
    { name: "PHP", icon: "https://img.icons8.com/officel/96/000000/php-logo.png" },
    { name: "Laravel", icon: "https://img.icons8.com/color/96/000000/laravel.png" },
    { name: "Java", icon: "https://img.icons8.com/color/96/000000/java-coffee-cup-logo.png" },
    { name: "WordPress", icon: "https://img.icons8.com/color/96/000000/wordpress.png" },
    { name: "Vue.js", icon: "https://img.icons8.com/color/96/000000/vue-js.png" },
];

const containerVariants = {
    visible: {
        transition: {
            staggerChildren: 0.18,
            delayChildren: 0.3,
        },
    },
};

const skillVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.7 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: "spring", bounce: 0.5, duration: 0.7 },
    },
};

const TechSkillCard = ({ name, icon }) => {
    const [offsetX, setOffsetX] = useState(0);
    const [offsetY, setOffsetY] = useState(0);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * 15;
        const rotateY = ((centerX - x) / centerX) * 15;
        setOffsetX(rotateX);
        setOffsetY(rotateY);
    };

    const resetOffset = () => {
        setOffsetX(0);
        setOffsetY(0);
    };

    return (
        <motion.div
            className="skill-card"
            variants={skillVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            tabIndex={0}
            onMouseMove={handleMouseMove}
            onMouseLeave={resetOffset}
            style={{
                rotateX: offsetX,
                rotateY: offsetY,
                transformPerspective: 600,
                transition: "transform 0.2s ease",
            }}
            whileHover={{
                scale: 1.12,
                boxShadow: "0 15px 30px rgba(0, 170, 255, 0.6)",
                rotateZ: 2,
            }}
            whileTap={{ scale: 0.95 }}
        >
            <motion.img
                src={icon}
                alt={`${name} icon`}
                className="skill-icon"
                animate={{
                    filter: [
                        "drop-shadow(0 0 1px #00aaff)",
                        "drop-shadow(0 0 10px #00aaff88)",
                        "drop-shadow(0 0 1px #00aaff)",
                    ],
                }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                loading="lazy"
            />
            <p>{name}</p>
        </motion.div>
    );
};

const TechSkills = () => {
    return (
        <section className="tech-skills-section" aria-label="Technical skills section">
            <h2>Our Technical Skills</h2>
            <motion.div className="skills-grid" variants={containerVariants} initial="hidden" animate="visible">
                {skills.map((skill) => (
                    <TechSkillCard key={skill.name} {...skill} />
                ))}
            </motion.div>
        </section>
    );
};

export default TechSkills;