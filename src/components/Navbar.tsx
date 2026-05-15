function Navbar() {
    return (
        <>
            {/* NAVBAR */}
            <header className="px-5 lg:px-10 mt-5">
                <div
                    className="
                        max-w-7xl
                        mx-auto
                        bg-linear-to-r
             from- bg-[#c9b88b] via-green-950/35 to-[#c9b88b]
                        backdrop-blur-xl
                        rounded-[28px]
                        border border-[#ffffff40]
                        shadow-2xl
                        px-8
                        py-2
                        flex
                        items-center
                        justify-between
                    "
                >

                    {/* LOGO */}
                    <div className="flex items-center gap-4">
                        <div>
                            <h1 className="text-[#264334] text-3xl font-black tracking-wide">
                                🌿 Grimório Verde
                            </h1>

                            <p className="text-[#5f6d62] text-sm text-center">
                                Cuidar é um ato de magia
                            </p>
                        </div>

                    </div>

                    {/* MENU */}
                    <nav className="hidden lg:flex items-center gap-10 text-[#324d3f] font-medium">

                        <a
                            href="#"
                            className="hover:text-[#1d3026] transition"
                        >
                            Início
                        </a>

                        <a
                            href="#"
                            className="hover:text-[#1d3026] transition"
                        >
                            Categorias
                        </a>

                        <a
                            href="#"
                            className="hover:text-[#1d3026] transition"
                        >
                            Contato
                        </a>

                    </nav>

                </div>
            </header>
        </>
    )
}

export default Navbar