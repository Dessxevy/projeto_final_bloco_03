import { useState } from "react"
import type Categorias from "../../models/Categorias"
import ModalCategorias from "./ModalCategorias"
import DeletarCategorias from "./DeletarCategorias"

interface CardCategoriasProps {
    medicamento: Categorias
    buscarMedicamentos: () => void
    editarMedicamento: (medicamento: Categorias) => void
}

function CardCategorias({
    medicamento,
    buscarMedicamentos,
    editarMedicamento
}: CardCategoriasProps) {

    const [modal, setModal] = useState(false)

    return (

        <>
            <div
                className="
                    bg-[#d7c79f10]
                    backdrop-blur-xl
                    border
                    border-[#ffffff20]
                    rounded-[30px]
                    p-8
                    transition
                    hover:scale-[1.02]
                "
            >

                <span
                    className="
                        px-4
                        py-1
                        rounded-full
                        text-sm
                        bg-[#d8c79c]
                        text-[#24392f]
                        font-semibold
                    "
                >
                    {medicamento.categoria}
                </span>

                <h2
                    className="
                        text-3xl
                        font-black
                        text-[#efe5c8]
                        mt-6
                    "
                >
                    {medicamento.nome_medicamento}
                </h2>

                <div className="mt-6 space-y-3">

                    <p className="text-[#d2d8d3]">
                        📦 Estoque:
                        <span className="ml-2 font-bold">
                            {medicamento.quantidade_estoque}
                        </span>
                    </p>

                    <p className="text-[#d2d8d3]">
                        💰 Preço:
                        <span className="ml-2 font-bold">
                            R$ {medicamento.preco}
                        </span>
                    </p>

                    <p className="text-[#d2d8d3]">
                        📅 Validade:
                        <span className="ml-2 font-bold">
                            {medicamento.data_vencimento}
                        </span>
                    </p>

                    <p className="text-[#d2d8d3]">
                        🧾 Receita:
                        <span className="ml-2 font-bold">
                            {medicamento.precisa_receita ? "Sim" : "Não"}
                        </span>
                    </p>

                </div>

                <div className="flex gap-4 mt-8">

                    <button
                        onClick={() => editarMedicamento(medicamento)}
                        className="
                            flex-1
                            py-3
                            rounded-2xl
                            bg-[#264334]
                            text-[#efe5c8]
                            font-bold"
                    >
                        Editar
                    </button>
                    <button
                        onClick={() => setModal(true)}
                        className="
                            flex-1
                            py-3
                            rounded-2xl
                            bg-red-700
                            text-white
                            font-bold
                        "
                    >
                        Deletar
                    </button>

                </div>

            </div>

            <ModalCategorias
                abrir={modal}
                fechar={() => setModal(false)}
            >

                <DeletarCategorias
                    id={medicamento.id!}
                    nome={medicamento.nome_medicamento}
                    fechar={() => setModal(false)}
                    buscarMedicamentos={buscarMedicamentos}
                />

            </ModalCategorias>
        </>
    )
}

export default CardCategorias