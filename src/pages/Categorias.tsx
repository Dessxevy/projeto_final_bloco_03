function Categorias() {
    return (
        <section className="relative min-h-screen overflow-hidden">

            {/* IMAGEM DE FUNDO */}
            <img
                src="/Fundo.png"
                alt=""
                className="
                    absolute
                    inset-0
                    w-full
                    h-full
                    object-cover
                    blur-md
                    scale-110
                    brightness-40
                "
            />
            <div
                className="
                    absolute
                    inset-0
                    bg-[#0f1c17]/60
                "
            />

            {/* CONTEÚDO */}
            <div
                className="
                    relative
                    z-10
                    min-h-screen
                    flex
                    items-center
                    justify-center
                    text-white
                    px-6
                "
            >

            </div>

        </section>
    )
}

export default Categorias