import type { Project } from '../../types/project'
import './ProjectRow.css'

interface ProjectRowProps {
    project: Project
    index: number
    isExpanded: boolean
    onToggle: (id: number) => void
}

function ProjectRow({
    project,
    index,
    isExpanded,
    onToggle
}: ProjectRowProps) {
    return (
        <article className="project-item">

            <h3 className="project-heading">
                <button
                    type="button"
                    className="project-row"
                    onClick={() => onToggle(project.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`project-details-${project.id}`}
                >

                    <span className="project-num">
                        {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="project-title">
                        {project.title}
                    </span>

                    <span className="project-category">
                        {project.category}
                    </span>

                    <span className="project-year">
                        {project.year}
                    </span>

                    <span className="project-arrow" aria-hidden="true">
                        +
                    </span>

                </button>
            </h3>

            <div
                id={`project-details-${project.id}`}
                className={`project-details ${
                    isExpanded ? 'expanded' : ''
                }`}
                inert={!isExpanded}
            >
                <div className="project-details-inner">
                    <div className="project-details-content">

                        <p className="project-description">
                            {project.description}
                        </p>

                        <div className="project-meta">
                            {project.role}
                        </div>

                        <div className="project-meta">
                            {project.technologies.join(' ・ ')}
                        </div>

                        <div className="project-links">
                            {project.gitUrl && (
                                <a
                                    className="project-link"
                                    href={project.gitUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    GitHub ↗
                                </a>
                            )}

                            {project.liveUrl && (
                                <a
                                    className="project-link"
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Website ↗
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>

        </article>
    )
}

export default ProjectRow