import React, { useRef, useEffect, useState } from "react";
import { motion, useInView, useAnimation } from "framer-motion";

const stats = [
    { label: "Year of Establishment", value: 7},
    { label: "Global Partners", value: 57 },
    { label: "Team Members", value: 49 },
    { label: "Successful Projects", value: 3661 },
];

// Hook: animated counter from 0 to target value when visible
function useCountUp(isInView, end, duration = 2) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;

        let start = 0;
        const increment = end / (duration * 60);
        let frameId;

        const updateCount = () => {
            start += increment;
            if (start >= end) {
                setCount(end);
                cancelAnimationFrame(frameId);
            } else {
                setCount(Math.floor(start));
                frameId = requestAnimationFrame(updateCount);
            }
        };

        updateCount();

        return () => cancelAnimationFrame(frameId);
    }, [isInView, end, duration]);

    return count;
}

const StatCard = ({ label, value, suffix, isInView }) => {
    const count = useCountUp(isInView, value);

    return (
        <motion.div
            className="stat-card"
            initial={{ opacity: 0, y: 50 }}
            // animate={controls} // triggered when in view to become visible
            transition={{ duration: 0.8, type: "spring", stiffness: 120, damping: 12 }}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px #00d7aa88" }} // only hover effect, not visibility
            whileFocus={{ scale: 1.05, boxShadow: "0 20px 40px #00d7aa88" }}
        >
            <p
                className="stat-value"
                id={`${label.toLowerCase().replace(/\s+/g, "-")}-value`}
                aria-live="polite"
            >
                {count}
                {suffix || ""}
            </p>
            <p className="stat-label" id={`${label.toLowerCase().replace(/\s+/g, "-")}-label`}>
                {label}
            </p>
        </motion.div>
    );
};

const CompanyStats = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-200px" });
    const controls = useAnimation();

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        }
    }, [isInView, controls]);

    return (
        <section ref={ref} className="company-stats-section" aria-label="Company statistics">
            <motion.div
                className="stats-grid"
                initial="hidden"
                animate={controls}
                variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.3 } },
                }}
            >
                {stats.map(({ label, value, suffix }) => (
                    <StatCard key={label} label={label} value={value} suffix={suffix} isInView={isInView} />
                ))}
            </motion.div>
        </section>
    );
};

export default CompanyStats;