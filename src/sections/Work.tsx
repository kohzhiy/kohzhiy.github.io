import { projects } from '../data/projects'
import ProjectRow from '../components/projects/ProjectRow'
import './Work.css'
import { useRef, useState } from 'react'

function Work() {
    const featuredProjects = projects.filter(
        (project) => project.featured
    )

    const otherProjects = projects.filter(
        (project) => !project.featured
    )

    const [expandedId, setExpandedId] = useState<number | null>(null)

    const [showAll, setShowAll] = useState(false)

    const toggleProject = (id: number) => {
        setExpandedId((prevId) => {
            return prevId === id ? null : id
        })
    }

    const workRef = useRef<HTMLElement>(null)

    const handleShowAll = () => {
        if (showAll) {
            workRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            })
        }

        setShowAll((prev) => !prev)
    }

    return (
        <section className="work" id="work" ref={workRef}>

            <h2 className="work-heading">
                Selected work<span>.</span>
            </h2>

            <div className="project-list">
                {featuredProjects.map((project, index) => {
                    return (
                        <ProjectRow
                            key={project.id}
                            project={project}
                            index={index}
                            isExpanded={expandedId === project.id}
                            onToggle={toggleProject}
                        />
                    )
                })}

                <div
                    className={`additional-projects ${
                        showAll ? 'expanded' : ''
                    }`}
                    inert={!showAll}
                >
                    <div className="additional-projects-inner">

                        {otherProjects.map((project, index) => (
                            <ProjectRow
                            key={project.id}
                            project={project}
                            index={featuredProjects.length + index}
                            isExpanded={expandedId === project.id}
                            onToggle={toggleProject}
                        />
                        ))}

                    </div>
                </div>
            </div>

            <button
                type="button"
                className="view-all-button"
                onClick={handleShowAll}
                aria-expanded={showAll}
            >
                {showAll
                    ? 'Show less ↑'
                    : `View all projects (${String(projects.length).padStart(2, '0')}) ↓`
                }
            </button>

        </section>
    )
}

export default Work