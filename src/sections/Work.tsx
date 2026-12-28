import { projects } from '../data/projects'
import ProjectRow from '../components/projects/ProjectRow'
import './Work.css'
import { useState } from 'react'

function Work() {
    const featuredProjects = projects.filter(
        (project) => project.featured
    )

    const [expandedId, setExpandedId] = useState<number | null>(null)

    const toggleProject = (id: number) => {
    setExpandedId((prevId) => {
        return prevId === id ? null : id
    })
}

    return (
        <section className="work" id="work">

            <h2 className="work-heading">
                Selected work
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
            </div>

        </section>
    )
}

export default Work