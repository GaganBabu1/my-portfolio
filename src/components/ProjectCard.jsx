import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';

function ProjectCard({ project, number }) {
    return (
        <article className="project-card">
            <div className="project-card-meta">
                <span className="project-number">{String(number).padStart(2, '0')}</span>
                <span className="project-category">{project.category}</span>
            </div>
            <h2>{project.title}</h2>
            <p className="project-description">{project.description}</p>
            <ul className="project-technologies" aria-label={`${project.title} technologies`}>
                {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                ))}
            </ul>
            <footer className="project-card-footer">
                {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                        GitHub <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
                    </a>
                )}
                {project.liveDemo && (
                    <a href={project.liveDemo} target="_blank" rel="noreferrer">
                        Live Demo <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
                    </a>
                )}
            </footer>
        </article>
    );
}

export default ProjectCard;
