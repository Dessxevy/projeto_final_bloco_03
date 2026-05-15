import axios from "axios";

const api = axios.create({
    baseURL: 'http://localhost:4000'
})

export const buscar = async (url: string, setDados: Function, header: Object) => {
    const resposta = await api.get(url, header)
    setDados(resposta.data)
}
export const cadastrar = async (url: string, dados: Object, setDados: Function, header: Object) => {
    const resposta = await api.post(url, dados, header)
    setDados(resposta.data)
}

export const atualizar = async (
    url: string,
    dados: Object,
    setDados: Function,
    header = {}
) => {
    const resposta = await api.put(url, dados, { headers: header })
    setDados(resposta.data)
}
export const deletar = async (id: number) => {
    return await api.delete(`/medicamentos/${id}`);
};

export default api