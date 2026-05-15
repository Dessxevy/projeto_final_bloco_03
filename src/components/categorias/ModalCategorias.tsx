interface ModalCategoriasProps {

    abrir: boolean
    fechar: () => void
    children: React.ReactNode
}

function ModalCategorias({
    abrir,
    fechar,
    children
}: ModalCategoriasProps) {

    if (!abrir) return null

    return (

        <div
            className="
                fixed
                inset-0
                bg-black/60
                backdrop-blur-sm
                z-50
                flex
                items-center
                justify-center
                p-4
            "
        >

            <div
                className="
                    relative
                    w-full
                    max-w-2xl
                    rounded-[30px]
                    bg-[#1a2b24]
                    border
                    border-white/10
                    p-10
                    shadow-2xl
                "
            >

                <button
                    onClick={fechar}
                    className="
                        absolute
                        top-5
                        right-5
                        text-white
                        text-xl
                    "
                >
                    ✕
                </button>

                {children}

            </div>
        </div>

    )
}

export default ModalCategorias