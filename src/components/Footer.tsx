// components/Footer/Footer.tsx

function Footer() {
    return (
        <footer
            className="
                relative
                z-10
                mt-20
                border-t
                border-white/10
                bg-[#182922]/90
                backdrop-blur-xl
            "
        >

            <div
                className="
                    max-w-7xl
                    mx-auto
                    px-6
                    lg:px-10
                    py-14
                "
            >

                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        lg:grid-cols-4
                        gap-12
                    "
                >

                    <div>

                        <div className="flex items-center gap-4">

                            <div>
                                <h2 className="text-[#f5efdf] text-2xl font-black">
                                   Grimório Verde
                                </h2>

                                <p className="text-[#b8c5bc] text-sm">
                                    Cuidar é um ato de magia
                                </p>
                            </div>

                        </div>

                        <p
                            className="
                                mt-6
                                text-[#d6ddd8]
                                leading-relaxed
                            "
                        >
                            Produtos naturais, acolhimento
                            e bem-estar para tornar seu dia
                            mais leve e equilibrado.
                        </p>

                    </div>

                    {/* LINKS */}
                    <div>

                        <h3 className="text-[#f5efdf] font-bold text-lg">
                            Navegação
                        </h3>

                        <div className="flex flex-col gap-3 mt-5 text-[#c8d2cb]">

                            <a href="#" className="hover:text-white transition">
                                Início
                            </a>

                            <a href="#" className="hover:text-white transition">
                                Categorias
                            </a>

                        </div>

                    </div>

                </div>

                {/* LINHA */}
                <div className="w-full h-px bg-white/10 my-10" />

                {/* PARTE INFERIOR */}
                <div
                    className="
                        flex
                        flex-col
                        md:flex-row
                        items-center
                        justify-between
                        gap-4
                    "
                >

                    <p className="text-[#b8c5bc] text-sm">
                        © 2026 🌿 Grimório Verde— Todos os direitos reservados.
                    </p>

                    <div className="flex items-center gap-5 text-2xl text-[#d8e1db]">
                        <button className="hover:scale-110 transition">
                            🌿
                        </button>
                    </div>

                </div>

            </div>

        </footer>
    )
}

export default Footer