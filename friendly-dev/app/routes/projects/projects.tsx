import ProjectCard from "~/components/ProjectCard";
import type { Route } from "../Home/+types"
import type { Project } from "~/types";
import { useState } from "react";
import Pagination from "~/components/Pagination";
import { AnimatePresence, motion, } from "framer-motion";


export async function loader({ request }: Route.LoaderArgs): Promise<{ projects: Project[] }> {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/projects?populate=*`)
    if (!res.ok) throw new Error("Unable to fetch projects data");
    const json = await res.json()
    const projects = json.data.map((item:any)=> ({
        id: item.id,
        documentId: item.documentId,
        title: item.title,
        description: item.description,
        image: item.image?.url ? `${item.image.url}`: 'image/no-image.png',
        url: item.url,
        date: item.date,
        category: item.category,
        featured: item.featured

    }))

    return { projects }
}

const ProjectPage = ({ loaderData }: Route.ComponentProps) => {
    const { projects } = loaderData as { projects: Project[] }

    const [selectedCategory, setSelectedCategory] = useState("All")
    const filteredProjects = selectedCategory === 'All' ? projects : projects.filter((project) => project.category === selectedCategory)
    const categories = ['All', ...new Set(projects.map((project) => project.category))]

    const [currentPage, setCurrentPage] = useState(1)
    const projectsPerPage = 3
    const totalPages = Math.ceil(filteredProjects.length / projectsPerPage)

    const indexOfLast = currentPage * projectsPerPage
    const indexOfFirst = indexOfLast - projectsPerPage
    const currentProjects = filteredProjects.slice(indexOfFirst, indexOfLast)


    return <>
        <h2 className="text-3xl text-white font-bold mb-8"> Project </h2>
        <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
                <button key={category} onClick={() => {
                    setSelectedCategory(category)
                }}
                    className={`px-3 py-1 rounded text-sm cursor-pointer
                        ${selectedCategory === category
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-700 text-gray-200'
                        }`}>
                    {category}
                </button>
            ))}
        </div>
        <AnimatePresence mode="wait">
            <motion.div layout className="grid gap-6 sm:grid-cols-2">
                {currentProjects.map((project) => (
                    <motion.div key={project.id}>
                        <ProjectCard project={project} />
                    </motion.div>
                ))}
            </motion.div>
        </AnimatePresence>
        <Pagination onPageChage={setCurrentPage} totalPages={totalPages} currentPage={currentPage} />
    </>
}

export default ProjectPage




