import { Link } from "react-router"

function Header() {
    return (
        <header className="bg-gray-800 text-gray-400 py-6 text-center text-sm">
            <h1>MY APP</h1>

            <Link to="/" className="text-gray-600 hover:text-blue-600">Inicio</Link>
            <Link to="/" className="text-gray-600 hover:text-blue-600">Sobre</Link>
            <Link to="/" className="text-gray-600 hover:text-blue-600">Contato</Link>
        </header>
    )
}
export default Header