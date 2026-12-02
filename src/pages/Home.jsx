import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faArrowUpRightFromSquare, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import styles from './Home.module.css';

const experience = [
    {
        type: 'Experience',
        title: 'Machine Learning Intern',
        organization: 'Syslog Technologies',
        location: 'Bengaluru, India',
        period: 'Mar 2024 - Jun 2024',
    },
    {
        type: 'Education',
        title: 'Bachelor of Computer Applications',
        organization: 'Surana College',
        location: 'Bengaluru, India',
        period: '2021 — 2024',
    },
    {
        type: 'Education',
        title: 'Master of Computer Applications',
        organization: 'K.S. Institute of Technology',
        location: 'Bengaluru, India',
        period: '2024 — 2026',
    },
];

const projects = [
    {
        number: '01',
        title: 'Intelligent Banking System',
        description: 'A full-stack banking platform with validated transaction workflows and an explainable anomaly detection engine.',
        technologies: ['Java', 'Spring Boot', 'React', 'MySQL'],
        github: 'https://github.com/GaganBabu1/Intelligent-Banking-System',
    },
    {
        number: '02',
        title: 'Eco Route',
        description: 'A MERN application that helps people plan greener journeys with air quality and EV charging insights.',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
        github: 'https://github.com/GaganBabu1/eco-friendly-route-recommendation',
    },
];

function Home() {
    useEffect(() => {
        document.title = 'Home | Gagan Babu Portfolio';
    }, []);

    return (
        <main className={styles.page}>
            <section className={styles.hero} aria-labelledby="home-title">
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
                        Bengaluru, India <span className={styles.eyebrowDivider}>/</span> Software Engineer
                    </p>
                    <h1 id="home-title" className={`${styles.heroTitle} dark:text-[#f5f5f4]`}>
                        Building Clean,
                        <br />
                        Practical Web Products.
                    </h1>
                    <p className={`${styles.heroIntro} dark:text-[#a8a29e]`}>
                        I'm Gagan Babu, an MCA graduate and software engineer from Bengaluru
                        specializing in Java Spring Boot and the MERN stack.
                    </p>
                    <div className={styles.heroActions}>
                        <Link className={styles.primaryAction} to="/projects">
                            See Projects <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
                        </Link>
                        <Link className={styles.secondaryAction} to="/contact">
                            Get in Touch
                        </Link>
                    </div>
                </div>
                <div className={styles.availability}>
                    <span className={styles.availabilityDot} aria-hidden="true" />
                    Available for Roles
                </div>
                {/*<div className={styles.heroIndex} aria-hidden="true">
                    <span>01</span>
                    <span className={styles.indexLine} />
                    <span>03</span>
                </div>*/}
            </section>

            <section className={styles.section} aria-labelledby="experience-title">
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionEyebrow}>The path so far</p>
                        <h2 id="experience-title" className={`${styles.sectionTitle} dark:text-[#f5f5f4]`}>
                            Experience &amp; Education
                        </h2>
                    </div>
                    {/*<span className={styles.sectionCount}>01 — 02</span>*/}
                </div>

                <div className={styles.experienceGrid}>
                    {experience.map((item) => (
                        <article key={item.type} className={`${styles.experienceCard} dark:bg-[#1c1b19] dark:border-[#292524]`}>
                            <div className={styles.cardTopline}>
                                <span className={styles.cardType}>{item.type}</span>
                                <span className={styles.cardPeriod}>{item.period}</span>
                            </div>
                            <h3 className={`${styles.experienceTitle} dark:text-[#f5f5f4]`}>{item.title}</h3>
                            <p className={styles.organization}>{item.organization}</p>
                            <p className={`${styles.location} dark:text-[#a8a29e]`}>{item.location} </p>
                        </article>
                    ))}
                </div>
            </section>

            <section className={styles.section} id="featured-projects" aria-labelledby="projects-title">
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionEyebrow}>A few things I&apos;ve made</p>
                        <h2 id="projects-title" className={`${styles.sectionTitle} dark:text-[#f5f5f4]`}>
                            Featured Projects
                        </h2>
                    </div>
                    <Link className={styles.textLink} to="/projects">
                        All projects <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
                    </Link>
                </div>

                <div className={styles.projectGrid}>
                    {projects.map((project) => (
                        <article key={project.number} className={`${styles.projectCard} dark:bg-[#1c1b19] dark:border-[#292524]`}>
                            <div className={styles.projectTopline}>
                                <span className={styles.projectNumber}>{project.number}</span>
                                <a
                                    className={styles.iconLink}
                                    href={project.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`${project.title} on GitHub`}
                                >
                                    <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
                                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
                                </a>
                            </div>
                            <h3 className={`${styles.projectTitle} dark:text-[#f5f5f4]`}>{project.title}</h3>
                            <p className={`${styles.projectDescription} dark:text-[#a8a29e]`}>{project.description}</p>
                            <ul className={styles.technologyList} aria-label={`${project.title} technologies`}>
                                {project.technologies.map((technology) => (
                                    <li key={technology} className={`${styles.technology} dark:border-[#44403c]`}>
                                        {technology}
                                    </li>
                                ))}
                            </ul>
                            <div className={styles.projectFooter}>
                                <a href={project.github} target="_blank" rel="noreferrer">
                                    <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
                                    GitHub
                                </a>
                                <Link to="/projects">
                                    Project details <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}

export default Home;
