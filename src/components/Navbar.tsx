import { Link } from "react-router-dom";

interface NavbarProps {
    abrirModal?: () => void;
}

function Navbar({ abrirModal }: NavbarProps) {

    return (
        <header className="
            absolute
            top-0
            left-0
            w-full
            z-50
            px-5
            lg:px-10
            pt-5
        ">

            <div className="
                max-w-7xl
                mx-auto
                bg-linear-to-r
                from-[#c9b88b]
                via-[#1b2f27]/90
                to-[#c9b88b]
                rounded-[28px]
                border
                border-[#ffffff30]
                shadow-2xl
                px-8
                py-3
                flex
                items-center
                justify-between
                backdrop-blur-xl
            ">

                <div>
                    <h1 className="
                        text-[#264334]
                        text-3xl
                        font-black
                        tracking-wide
                    ">
                        🌿 Grimório Verde
                    </h1>

                    <p className="
                        text-[#5f6d62]
                        text-sm
                        text-center
                    ">
                        Cuidar é um ato de magia
                    </p>
                </div>

                <nav className="
                    flex
                    items-center
                    gap-6
                ">

                    <Link
                        to="/"
                        className="
                            text-[#efe5c8]
                            font-medium
                            hover:text-white
                            transition
                        "
                    >
                        Início
                    </Link>

                    <Link
                        to="/categorias"
                        className="
                            text-[#efe5c8]
                            font-medium
                            hover:text-white
                            transition
                        "
                    >
                        Categorias
                    </Link>

                    <button
                        type="button"
                        onClick={abrirModal}
                        className="
                            px-6
                            py-3
                            rounded-2xl
                            bg-[#264334]
                            text-[#efe5c8]
                            font-bold
                            shadow-lg
                            hover:scale-105
                            hover:bg-[#1c3126]
                            active:scale-95
                            transition
                            duration-300
                        "
                    >
                        Criar Categoria
                    </button>

                </nav>

            </div>

        </header>
    );
}

export default Navbar;