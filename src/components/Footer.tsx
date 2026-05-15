function Footer() {
    return (
        <footer
            className="
                relative
                z-10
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
                    py-6
                "
            >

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

                    {/* ESQUERDA */}
                    <div>
                        <h2 className="text-[#f5efdf] text-xl font-black">
                            🌿 Grimório Verde
                        </h2>

                        <p className="text-[#b8c5bc] text-sm">
                            © 2026 — Todos os direitos reservados.
                        </p>
                    </div>

                    {/* DIREITA */}
                    <button
                        className="
                            text-2xl
                            hover:scale-110
                            transition
                        "
                    >
                        🌿
                    </button>

                </div>

            </div>

        </footer>
    )
}

export default Footer