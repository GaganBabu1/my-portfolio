import { useEffect, useState } from 'react';
import styles from './Project.module.css';
import ProjectCard from '../components/ProjectCard';

const filters = ['All', 'MERN', 'Java / Spring Boot', 'Internship'];

const projects = [
    {
        id: 'portfolio',
        title: 'Portfolio Website',
        description: 'Personal portfolio website built with React, Tailwind CSS, and React Router, featuring a responsive design, dark mode toggle, and dynamic project filtering.',
        technologies: ['React', 'Tailwind CSS', 'React Router'],
        category: 'All',
        github: 'https://github.com/GaganBabu1/my-portfolio'
    },
    {
        id: 'banking',
        title: 'Intelligent Banking System',
        description: 'Full-stack banking engine featuring 4 transaction workflows, pessimistic locking to prevent concurrent transfer race conditions, a 4-heuristic anomaly detection engine, and an RBAC-protected admin queue.',
        technologies: ['Java', 'Spring Boot', 'React', 'MySQL'],
        category: 'Java / Spring Boot',
        github: 'https://github.com/GaganBabu1/Intelligent-Banking-System',
    },
    {
        id: 'eco-route',
        title: 'Eco-Route',
        description: 'Eco-friendly route recommendation platform integrating 4 external APIs to compute a 0–100 Green Score from distance, CO2 emissions, vehicle type, and AQI, with battery-aware EV charger filtering and SMS route sharing.',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
        category: 'MERN',
        github: 'https://github.com/GaganBabu1/eco-friendly-route-recommendation',
    },
    {
        id: 'journal-app',
        title: 'JournalFlow AI',
        description: 'Multi-user journaling service exposing 11 JWT-secured REST endpoints with a privacy-bounded AI reflection pipeline enforcing explicit consent, PII stripping, 30-entry/15,000-character caps, and timeout fallback.',
        technologies: ['Java', 'Spring Boot', 'React', 'MongoDB'],
        category: 'Java / Spring Boot',
        github: 'https://github.com/GaganBabu1/journal-app',
    },
    {
        id: 'ayur-health',
        title: 'Ayur Health Hub',
        description: 'Healthcare platform with 53 RBAC-secured REST endpoints, a weighted matching engine over 58 symptoms and 15 diseases with triage levels and rule-based fallback, and a dynamic 0–100 health score.',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
        category: 'MERN',
        github: 'https://github.com/GaganBabu1/ayur-health-hub',
    },
    {
        id: 'vehicle-detection',
        title: 'Vehicle Detection System',
        description: 'Computer vision pipeline built during my Syslog Technology internship for real-time vehicle detection on target hardware, paired with REST API integration for backend data processing.',
        technologies: ['Python', 'OpenCV', 'TensorFlow'],
        category: 'Internship',
    },
];

function Project() {
    const [activeFilter, setActiveFilter] = useState('All');

    useEffect(() => {
        document.title = 'Projects | Gagan Babu Portfolio';
    }, []);

    const visibleProjects = activeFilter === 'All'
        ? projects
        : projects.filter((project) => project.category === activeFilter);

    return (
        <main className={styles.page}>
            <header className={styles.pageHeader}>
                <p className={styles.eyebrow}>Selected work</p>
                <h1 className={`${styles.title} dark:text-[#f5f5f4]`}>Selected Projects.</h1>
                <p className={`${styles.description} dark:text-[#a8a29e]`}>
                    A curated collection of full-stack applications, distributed systems, and
                    machine learning solutions built with Java, Spring Boot, and MERN.
                </p>
            </header>

            <div className={styles.filters} role="group" aria-label="Filter projects">
                {filters.map((filter) => (
                    <button
                        key={filter}
                        className={`${styles.filterButton} ${activeFilter === filter ? styles.activeFilter : ''}`}
                        type="button"
                        aria-pressed={activeFilter === filter}
                        onClick={() => setActiveFilter(filter)}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            <section className={styles.projectsGrid} aria-label={`${activeFilter} projects`}>
                {visibleProjects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} number={index + 1} />
                ))}
            </section>
        </main>
    );
}

export default Project;
