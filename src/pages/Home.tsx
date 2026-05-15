import { useState } from "react";
import FormCategorias from "../components/categorias/FormCategorias";
import ModalCategorias from "../components/categorias/ModalCategorias";
import Navbar from "../components/Navbar"

function Home() {
    const [modal, setModal] = useState(false);

    return (
        <section className="relative w-full min-h-screen overflow-hidden">

            <Navbar abrirModal={() => setModal(true)} />

            <ModalCategorias
                abrir={modal}
                fechar={() => setModal(false)}
            >
                <FormCategorias
                    buscarMedicamentos={() => {}}
                    fechar={() => setModal(false)}
                />
            </ModalCategorias>

            {/* FUNDO */}
            <img
                src="/Fundo.png"
                alt=""
                className="
                    absolute
                    inset-0
                    w-full
                    h-full
                    object-cover
                    object-[72%]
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
                "
            >

                <div
                    className="
                        w-full
                        px-8
                        md:px-16
                        lg:px-24
                        xl:px-32
                    "
                >

                    <div
                        className="
                            w-full
                            lg:w-[65%]
                            2xl:w-[55%]
                            ml-4
                            md:ml-10
                            lg:ml-16
                        "
                    >

                        {/* TITULO */}
                        <h1
                            className="
                                text-5xl
                                md:text-6xl
                                lg:text-7xl
                                xl:text-8xl
                                leading-[0.95]
                                font-extrabold
                                tracking-[-3px]
                                text-[#2d4638]
                            "
                        >
                            Bem-estar

                            <span className="block">
                                que vem da
                            </span>

                            <span className="block text-[#718c68]">
                                natureza
                            </span>
                        </h1>

                        {/* LINHA */}
                        <div
                            className="
                                w-40
                                h-1
                                rounded-full
                                bg-linear-to-r
                                from-[#78a06d]
                                to-[#d8e3b8]
                                mt-8
                            "
                        />

                        <p
                            className="
                                mt-8
                                text-lg
                                md:text-xl
                                lg:text-2xl
                                leading-relaxed
                                text-[#526056]
                                max-w-3xl
                            "
                        >
                            Produtos naturais, vitaminas e cuidados
                            feitos para trazer leveza, equilíbrio
                            e tranquilidade para o seu dia.
                        </p>

                        <div
                            className="
                                flex
                                flex-wrap
                                gap-10
                                mt-16
                            "
                        >

                            <div>
                                <h3 className="text-[#0e351b] font-bold text-lg">
                                    🌿 Natural
                                </h3>

                                <p className="text-[#0e351b] font-semibold mt-1">
                                    Ingredientes leves
                                    e confiáveis.
                                </p>
                            </div>


                            <div>
                                <h3 className="text-[#0e351b] font-bold text-lg">
                                    🌿 Acolhedor
                                </h3>

                                <p className="text-[#0e351b] font-semibold mt-1">
                                    Bem-estar pensado
                                    com carinho.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default Home