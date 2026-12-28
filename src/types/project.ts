export type ProjectCategory = 
    | "Software Engineering"
    | "Web Development"
    | "Data Science"
    | "Artificial Intelligence"

export interface Project {
    id: number,
    title: string,
    slug: string,
    description: string,
    category: ProjectCategory,
    technologies: string[],
    year: number,
    role: string,
    featured: boolean,
    thumbnail?: string,
    gitUrl?: string,
    liveUrl?: string,
}