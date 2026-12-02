import { useEffect } from 'react';
import styles from './Skills.module.css';

const skillLogos = {
    Java: 'Java.png',
    JavaScript: 'javascript.png',
    TypeScript: 'Typescript.webp',
    SQL: 'sql.png',
    Python: 'python.png',
    'Spring Boot': 'springboot.png',
    React: 'react.png',
    'Node.js': 'node.js.png',
    Express: 'express.png',
    'Tailwind CSS': 'tailwindcss.webp',
    MySQL: 'mysql.png',
    MongoDB: 'mongodb.png',
    PostgreSQL: 'Postgresql.png',
    Docker: 'docker.png',
    Git: 'git.png',
    'REST APIs': 'restapi-mark.png',
    Postman: 'postman.png',
    'CI/CD': 'cicd.webp',
};

const skillGroups = [
    {
        number: '01',
        title: 'Languages',
        skills: ['Java', 'JavaScript', 'TypeScript', 'SQL', 'Python'],
    },
    {
        number: '02',
        title: 'Frameworks & Libraries',
        skills: ['Spring Boot', 'React', 'Node.js', 'Express', 'Tailwind CSS'],
    },
    {
        number: '03',
        title: 'Databases & Cloud',
        skills: ['MySQL', 'MongoDB', 'PostgreSQL', 'Docker'],
    },
    {
        number: '04',
        title: 'Tools & Practices',
        skills: ['Git', 'REST APIs', 'Postman', 'CI/CD'],
    },
];

function Skills() {
    useEffect(() => {
        document.title = 'Skills | Gagan Babu Portfolio';
    }, []);

    return (
        <main className={styles.page}>
            <header className={styles.pageHeader}>
                <div className={styles.headerCopy}>
                    <p className={styles.eyebrow}>What I work with</p>
                    <h1 className={`${styles.title} dark:text-[#f5f5f4]`}>
                        Technical Skills &amp; Stack.
                    </h1>
                    <p className={`${styles.description} dark:text-[#a8a29e]`}>
                        A curated list of languages, frameworks, and tools I use to build
                        scalable web applications and AI-integrated systems.
                    </p>
                </div>
                <span className={styles.focusBadge}>
                    <span className={styles.badgeMark} aria-hidden="true" />
                    Focus: Full Stack
                </span>
            </header>

            <section className={styles.skillsGrid} aria-label="Skill categories">
                {skillGroups.map((group) => (
                    <article
                        className={`${styles.skillCard} dark:bg-[#1c1b19] dark:border-[#292524]`}
                        key={group.number}
                    >
                        <div className={styles.cardHeader}>
                            <h2 className={`${styles.categoryTitle} dark:text-[#f5f5f4]`}>
                                {group.title}
                            </h2>
                            <span className={styles.categoryNumber}>{group.number}</span>
                        </div>
                        <ul className={styles.skillList} aria-label={group.title}>
                            {group.skills.map((skill) => (
                                <li className={`${styles.skillPill} dark:border-[#292524]`} key={skill}>
                                    {skillLogos[skill] && (
                                        <img
                                            className={styles.skillLogo}
                                            src={`/programming_languages_logos/${skillLogos[skill]}`}
                                            alt=""
                                            aria-hidden="true"
                                            loading="lazy"
                                        />
                                    )}
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </section>
        </main>
    );
}

export default Skills;
