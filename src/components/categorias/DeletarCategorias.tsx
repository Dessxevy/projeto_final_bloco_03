import { deletar } from "../../services/Service";

interface DeletarCategoriasProps {
    id: number;
    nome: string;
    fechar: () => void;
    buscarMedicamentos: () => void;
}

function DeletarCategorias({
    id,
    nome,
    fechar,
    buscarMedicamentos
}: DeletarCategoriasProps) {

    async function deletarMedicamento() {
        try {
            await deletar(id);

            await buscarMedicamentos();
            fechar();

        } catch (error) {
            console.log("Erro ao deletar:", error);
        }
    }

    return (
        <div className="text-center">

            <h2 className="text-3xl font-black text-[#efe5c8] mb-6">
                Deletar medicamento
            </h2>

            <p className="text-[#c8d2ca] text-lg">
                Deseja deletar:
                <span className="font-bold text-[#d8c79c]"> {nome}</span>?
            </p>

            <div className="flex gap-4 justify-center mt-10">

                <button
                    onClick={fechar}
                    className="px-6 py-3 rounded-2xl bg-white/10 text-white"
                >
                    Cancelar
                </button>

                <button
                    onClick={deletarMedicamento}
                    className="px-6 py-3 rounded-2xl bg-red-700 text-white font-bold"
                >
                    Deletar
                </button>

            </div>

        </div>
    );
}

export default DeletarCategorias;