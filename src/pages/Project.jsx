import { useEffect, useState } from 'react';
import styles from './Project.module.css';
import ProjectCard from '../components/ProjectCard';

const filters = ['All', 'MERN', 'Java / Spring Boot'];

const projects = [
    {
        id: 'banking',
        title: 'Intelligent Banking System',
        description: 'Full-stack enterprise banking engine featuring multi-tiered transaction validation, anomaly detection, and automated credit scoring.',
        technologies: ['Java', 'Spring Boot', 'React', 'MySQL'],
        category: 'Java / Spring Boot',
        github: 'https://github.com/GaganBabu1/Intelligent-Banking-System',
    },
    {
        id: 'eco-route',
        title: 'Eco-Route',
        description: 'Eco-friendly route recommendation system analyzing real-time air quality, EV charging station availability, and carbon emissions.',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
        category: 'MERN',
        github: 'https://github.com/GaganBabu1/eco-friendly-route-recommendation',
    },
    {
        id: 'ayur-health',
        title: 'Ayur Health Hub',
        description: 'Ayurvedic healthcare management platform with patient consultation scheduling, symptom-disease mapping, and doctor dashboard.',
        technologies: ['MERN', 'Tailwind CSS', 'Express', 'MongoDB'],
        category: 'MERN',
        github: 'https://github.com/GaganBabu1/ayur-health-hub',
    },
    {
        id: 'vehicle-detection',
        title: 'Vehicle Detection System',
        description: 'Computer vision and deep learning system for real-time vehicle detection, lane tracking, and obstacle avoidance.',
        technologies: ['Python', 'OpenCV', 'TensorFlow'],
        category: 'AI / ML',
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
