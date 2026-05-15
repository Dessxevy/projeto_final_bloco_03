import { Link } from "react-router-dom"

function Navbar() {
    return (
        <header
            className="
                absolute
                top-0
                left-0
                w-full
                z-50
                px-5
                lg:px-10
                pt-5
            "
        >
            <div
                className="
                    max-w-7xl
                    mx-auto
                    bg-linear-to-r
                    from-[#c9b88b]
                    via-green-950/35 
                    to-[#c9b88b]
                    rounded-[28px]
                    border
                    border-[#ffffff40]
                    shadow-2xl
                    px-8
                    py-2
                    flex
                    items-center
                    justify-between
                "
            >

                {/* LOGO */}
                <div>
                    <h1 className="text-[#264334] text-3xl font-black tracking-wide">
                        🌿 Grimório Verde
                    </h1>

                    <p className="text-[#5f6d62] text-sm text-center">
                        Cuidar é um ato de magia
                    </p>
                </div>

                {/* MENU */}
                <nav className="hidden lg:flex items-center gap-10 text-[#324d3f] font-medium">

                    <Link
                        to="/"
                        className="hover:text-[#1d3026] transition"
                    >
                        Início
                    </Link>

                    <Link
                        to="/categorias"
                        className="hover:text-[#1d3026] transition"
                    >
                        Categorias
                    </Link>

                </nav>

            </div>
        </header>
    )
}

export default Navbar