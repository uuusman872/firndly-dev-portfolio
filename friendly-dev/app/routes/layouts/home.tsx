import { Outlet } from "react-router"
import Hero
 from "~/components/Hero"
const HomeLayout = ()=> {
    return <>
        <Hero name={"Bard"} text={"I make friendly web and help others become confident, modern developers"}/>
        <section className="max-w-6xl px-6 my-8 mx-auto">
            <Outlet />
        </section>
    </>
}

export default HomeLayout   