import type { Route } from "./+types/Home/index";
import FeaturedProjects from "~/components/FeaturedProjects";
import type { Post, Project, StrapiPost, StrapiResponse } from "~/types";
import AboutPreview from "~/components/AboutPreview";
import LatestPosts from "~/components/LatestPosts";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader({ request }: Route.LoaderArgs): Promise<{ projects: Project[]; posts: Post[] }> {
    const url = new URL(request.url)
    const [projectRes, postRes] = await Promise.all([
      fetch(`${import.meta.env.VITE_API_URL}/projects?filters[featured][$eq]=true&populate=*`),
      fetch(`${import.meta.env.VITE_API_URL}/posts?sort[0]=date:desc&populate=*`)
    ])
    
    if (!projectRes.ok || !postRes.ok){
      throw new Error("Failed to fetch project or posts")
    }

    const postJson: StrapiResponse<StrapiPost> = await postRes.json()
    const projectJson = await projectRes.json()

    const projects = projectJson.data.map((item)=> ({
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

    const posts = postJson.data.map((item)=> (
        {
            id: item.id,
            title: item.title,
            excerpt: item.excerpt,
            slug: item.slug,
            date: item.date,
            body: item.body,
            image: item.image?.url ? `${item.image.url}` : '/images/no-image.png',
        }
    ))

    return { projects,  posts }
}

export default function Home({loaderData}: Route.ComponentProps) {
  const { projects, posts } = loaderData

  return <>
      <FeaturedProjects Projects={projects} count={4}/>
      <AboutPreview />
      <LatestPosts posts={posts} />
  </>
}
