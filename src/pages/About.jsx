import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown, faArrowRight, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import styles from './About.module.css';

const timeline = [
    {
        type: 'Education',
        title: 'MCA — Master of Computer Applications',
        organization: 'K. S. Institute of Technology (VTU)',
        period: '2024 — 2026',
    },
    {
        type: 'Experience',
        title: 'Machine Learning Intern',
        organization: 'Syslog Technology · Bengaluru',
        period: 'Mar 2024 — Jun 2024',
        summary: 'Developed a vehicle detection system using Python, OpenCV, and TensorFlow.',
    },
    {
        type: 'Education',
        title: 'BCA — Bachelor of Computer Applications',
        organization: 'Surana College (Autonomous)',
        period: '2021 — 2024',
    },
];

function About() {
    useEffect(() => {
        document.title = 'About | Gagan Babu Portfolio';
    }, []);

    return (
        <main className={styles.page}>
            <section className={styles.bio} aria-labelledby="about-title">
                <p className={styles.eyebrow}>A little about me</p>
                <h1 id="about-title" className={`${styles.title} dark:text-[#f5f5f4]`}>
                    About Me.
                </h1>
                <span className={styles.roleBadge}>Full-Stack &amp; AI Engineer</span>
                <p className={`${styles.intro} dark:text-[#a8a29e]`}>
                    I&apos;m Gagan Babu, an MCA graduate and software engineer based in Bengaluru.
                    I specialize in building practical, high-performance web applications using
                    Java Spring Boot, the MERN stack, and modern AI integrations.
                </p>
                <p className={`${styles.secondaryIntro} dark:text-[#a8a29e]`}>
                    My focus is on creating clean, maintainable systems that solve real-world
                    problems—from database optimization and backend logic in Java to responsive
                    interfaces in React.
                </p>
                <div className={styles.actions}>
                    <details className={styles.resumeDropdown}>
                        <summary className={`${styles.primaryAction} ${styles.resumeTrigger}`}>
                            Download Resume
                            <FontAwesomeIcon icon={faChevronDown} aria-hidden="true" />
                        </summary>
                        <div className={styles.resumeOptions}>
                            <a
                                className={styles.resumeOption}
                                href="/resumes/Java%20+%20SpringBoot/Gagan_Babu_Resume_Java.pdf"
                                download="Gagan_Babu_Resume_Java.pdf"
                            >
                                Java / Spring Boot
                                <FontAwesomeIcon icon={faArrowDown} aria-hidden="true" />
                            </a>
                            <a
                                className={styles.resumeOption}
                                href="/resumes/MERN%20Stack/Gagan_Babu_Resume_MERN.pdf"
                                download="Gagan_Babu_Resume_MERN.pdf"
                            >
                                MERN Stack
                                <FontAwesomeIcon icon={faArrowDown} aria-hidden="true" />
                            </a>
                        </div>
                    </details>
                    <Link className={styles.secondaryAction} to="/contact">
                        Get in Touch
                        <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
                    </Link>
                </div>
                <div className={styles.socialLinks} aria-label="Social profiles">
                    <a
                        href="https://github.com/GaganBabu1"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub profile"
                    >
                        <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/gagan-babu-7a982b2b1/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn profile"
                    >
                        <FontAwesomeIcon icon={faLinkedinIn} aria-hidden="true" />
                    </a>
                </div>
            </section>

            <section className={styles.timelineSection} aria-labelledby="timeline-title">
                <div className={styles.timelineHeading}>
                    <p className={styles.eyebrow}>Where I&apos;ve been</p>
                    <h2 id="timeline-title" className={`${styles.sectionTitle} dark:text-[#f5f5f4]`}>
                        Education &amp; Experience
                    </h2>
                </div>
                <div className={styles.timeline}>
                    {timeline.map((item, index) => (
                        <article className={styles.timelineItem} key={item.title}>
                            <span className={styles.timelineMarker} aria-hidden="true" />
                            <div className={`${styles.timelineCard} dark:bg-[#1c1b19] dark:border-[#292524]`}>
                                <div className={styles.cardMeta}>
                                    <span className={styles.cardType}>{item.type}</span>
                                    <span className={styles.period}>{item.period}</span>
                                </div>
                                <h3 className={`${styles.cardTitle} dark:text-[#f5f5f4]`}>{item.title}</h3>
                                <p className={styles.organization}>{item.organization}</p>
                                {item.summary && (
                                    <p className={`${styles.summary} dark:text-[#a8a29e]`}>{item.summary}</p>
                                )}
                                <span className={styles.cardIndex} aria-hidden="true">
                                    0{index + 1}
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}

export default About;
