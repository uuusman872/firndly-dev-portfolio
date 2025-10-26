import { Outlet } from "react-router"
const MainLayout = ()=> {
    return <>
        <section className="max-w-6xl px-6 my-8 mx-auto">
            <Outlet />
        </section>
    </>
}

export default MainLayout   