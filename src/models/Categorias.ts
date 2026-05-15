export default interface Postagem {
    id?: number;
    nome_medicamento: string;
    quantidade_estoque: number;
    data_vencimento: string;
    categoria: string;
    precisa_receita: boolean;
    preco: number;
}