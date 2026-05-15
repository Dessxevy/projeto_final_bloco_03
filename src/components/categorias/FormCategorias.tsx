import { useEffect, useState } from "react"
import { cadastrar, atualizar } from "../../services/Service"
import type Categorias from "../../models/Categorias"

interface FormCategoriasProps {
    buscarMedicamentos: () => void
    fechar: () => void
    medicamentoEdit?: Categorias | null
}

function FormCategorias({
    buscarMedicamentos,
    fechar,
    medicamentoEdit
}: FormCategoriasProps) {

    const [medicamento, setMedicamento] = useState<Categorias>({
        nome_medicamento: "",
        categoria: "",
        preco: 0,
        quantidade_estoque: 10,
        precisa_receita: false,
        data_vencimento: "2027-12-31"
    })

    useEffect(() => {
        if (medicamentoEdit) {
            setMedicamento(medicamentoEdit)
        }
    }, [medicamentoEdit])

    function atualizarEstado(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value, type, checked } = e.target

        setMedicamento({
            ...medicamento,
            [name]:
                type === "checkbox"
                    ? checked
                    : type === "number"
                        ? Number(value)
                        : value
        })
    }

    async function salvarMedicamento(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        try {

            if (medicamentoEdit?.id) {
                await atualizar(
                    "/medicamentos",
                    medicamento,
                    buscarMedicamentos,
                    {}
                )
            }

            else {
                await cadastrar(
                    "/medicamentos/cadastrar",
                    medicamento,
                    buscarMedicamentos,
                    {}
                )
            }

            buscarMedicamentos()
            fechar()

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <form onSubmit={salvarMedicamento} className="space-y-6">

            <h2 className="text-4xl font-black text-[#efe5c8] mb-10">
                {medicamentoEdit ? "Editar Medicamento" : "Novo Medicamento"}
            </h2>

            <input
                type="text"
                name="nome_medicamento"
                placeholder="Nome do medicamento"
                value={medicamento.nome_medicamento}
                onChange={atualizarEstado}
                className="w-full bg-[#ffffff10] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
            />

            <input
                type="text"
                name="categoria"
                placeholder="Categoria"
                value={medicamento.categoria}
                onChange={atualizarEstado}
                className="w-full bg-[#ffffff10] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
            />

            <input
                type="number"
                name="preco"
                placeholder="Preço"
                value={medicamento.preco}
                onChange={atualizarEstado}
                className="w-full bg-[#ffffff10] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
            />

            <input
                type="number"
                name="quantidade_estoque"
                placeholder="Estoque"
                value={medicamento.quantidade_estoque}
                onChange={atualizarEstado}
                className="w-full bg-[#ffffff10] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
            />

            <input
                type="date"
                name="data_vencimento"
                value={medicamento.data_vencimento}
                onChange={atualizarEstado}
                className="w-full bg-[#ffffff10] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
            />

            <label className="flex items-center gap-2 text-white">
                <input
                    type="checkbox"
                    name="precisa_receita"
                    checked={medicamento.precisa_receita}
                    onChange={atualizarEstado}
                />
                Precisa de receita
            </label>

            <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-[#d8c79c] text-[#24392f] font-bold hover:brightness-110 transition"
            >
                {medicamentoEdit ? "Atualizar" : "Cadastrar"}
            </button>

        </form>
    )
}

export default FormCategorias