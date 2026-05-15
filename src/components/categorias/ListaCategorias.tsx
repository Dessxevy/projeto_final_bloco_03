import { useEffect, useState } from "react";
import CardCategorias from "./CardCategorias";
import Navbar from "../../components/Navbar";
import ModalCategorias from "./ModalCategorias";
import type Categorias from "../../models/Categorias";
import { buscar } from "../../services/Service";
import FormCategorias from "./FormCategorias";

function ListaCategorias() {

    const [medicamentos, setMedicamentos] = useState<Categorias[]>([]);
    const [modal, setModal] = useState(false);
    const [medicamentoEdit, setMedicamentoEdit] = useState<Categorias | null>(null)

    async function buscarMedicamentos() {
        try {
            await buscar("/medicamentos", setMedicamentos, {});
        } catch (error) {
            console.log("Erro ao buscar medicamentos:", error);
        }
    }

    useEffect(() => {
        buscarMedicamentos();
    }, []);

    function editarMedicamento(medicamento: Categorias) {
        setMedicamentoEdit(medicamento)
        setModal(true)
    }
    return (
        <section className="relative min-h-screen overflow-hidden">

            <Navbar abrirModal={() => {
                setMedicamentoEdit(null); // limpa edição ao criar novo
                setModal(true);
            }} />

            <img
                src="/Fundo.png"
                alt=""
                className="absolute inset-0 w-full h-full object-cover blur-md scale-110 brightness-40"
            />

            <div className="absolute inset-0 bg-[#0f1c17]/60" />

            <div className="relative z-10 min-h-screen px-6 lg:px-16 pt-40 pb-20">

                <div className="text-center mb-16">
                    <h1 className="text-5xl font-black text-[#efe5c8]">
                        Categorias
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">

                    {medicamentos.map((medicamento) => (
                        <CardCategorias
                            key={medicamento.id}
                            medicamento={medicamento}
                            buscarMedicamentos={buscarMedicamentos}
                            editarMedicamento={editarMedicamento}
                        />
                    ))}

                </div>

            </div>

            <ModalCategorias
                abrir={modal}
                fechar={() => {
                    setModal(false);
                    setMedicamentoEdit(null);
                }}
            >
                <FormCategorias
                    buscarMedicamentos={buscarMedicamentos}
                    fechar={() => {
                        setModal(false);
                        setMedicamentoEdit(null);
                    }}
                    medicamentoEdit={medicamentoEdit}
                />
            </ModalCategorias>

        </section>
    );
}

export default ListaCategorias;