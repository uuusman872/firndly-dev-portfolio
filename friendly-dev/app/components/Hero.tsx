import { Link } from "react-router"

type HeroProps = {
    name: string,
    text: string
}

const Hero: React.FC<HeroProps> = ({name="[Name]", text=""})=> {
    return <>
        <header className="bg-gray-900 text-center py-20 px-4
        text-white transition-colors duration-500">
            <h2 className="text-4xl font-bold mb-4">
                Hey, I am {name}
            </h2>
            <p className="text-lg text-gray-300 max-w-xl mx-auto mb-6 my-5">
                {text}
            </p>
            <div className="flex gap-4 justify-center">
                <Link to="/projects" className="bg-blue-600 rounded py-2 px-6 text-white text-lg font-semibold hover:bg-blue-700 transition-colors duration-300">View Projects</Link>
                <Link to='/contact' className="border border-blue-400 px-6 py-2 font-semibold text-lg transition hover:bg-blue-600 hover:text-white rounded text-blue-400"> Contact me</Link>
            </div>
        </header>
    </>
}

export default Hero