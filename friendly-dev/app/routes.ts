import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    layout("routes/layouts/home.tsx", [
        index("routes/Home/index.tsx"),
    ]),
    layout("routes/layouts/main.tsx", [
        route("about", "routes/about/about.tsx"),
        route("contact", "routes/contact/contact.tsx"),
        route("projects", "routes/projects/projects.tsx"),
        route("projects/:id", "routes/projects/details.tsx"),
        route("blogs", "routes/blog/blogs.tsx"),
        route("blogs/:slug", "routes/blog/details.tsx"),
        route("*", "routes/errors/not-found.tsx")
    ])

] satisfies RouteConfig;