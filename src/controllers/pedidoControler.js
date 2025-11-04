const {pedidoModel} = require("../model/pedidoModel");
const {clienteModel} = require("../model/clienteModel")
const {produtoModel} = require("../model/produtoModel")

const pedidoControler = {
    /**
     * Controlador que lista todos os pedidos do banco de dados.
     * 
     * @async
     * @function listarPedidos
     * @param {object} req - Objeto da requisiçao (recebido do cliente HTTP)
     * @param {object} res - Objeto da resposta (enviado ao cliente HTTP)
     * @returns {Promise<void>} - Retorna uma resposta JSON com a lista de pedidos.
     * @throws mostra no console e retorna erro 500 se ocorrer falha ao buscar os pedidos.
     */
    listarPedidos: async (req, res) => {
        try {
            const pedidos = await pedidoModel.buscarTodos();

            res.status(200).json(pedidos);
            
            const cliente = await clienteModel.buscarUm(idCliente);
            
            if (!cliente || cliente.length != 1) {
                return res.status(404).json({erro:"Cliente nao encontrado!"})
            }
            
            for (const item of itens){
                const {idProduto, qtdItem} = item;

                if (idProduto == undefined || qtdItem == undefined) {
                    return res.status(400).json({erro:"Campos obrigatorios nao preenchidos!"})
                }
                if (idProduto.length != 36) {
                    return res.status(400).json({erro:"Id do produto invalido"})

                }

                const produto = await produtoModel.buscarUm(idProduto);

                if (!produto || produto.length !=1) {
                    return res.status(404).json({erro:"Produto nao encontrado!"})

                }

            }

            await pedidoModel.inserirPedido(idCliente, dataPedido, statusPagamento, itens);

            res.status(201).json({message:"Pedido cadastrado com seucesso!"})
            
        } catch (error) {
            console.error("erro ao listar pedidos", error);
            res.status(500).json({erro:"erro interno no servidor ao lista pedidos!"});
        }
    },

    atualizarPedido: async (req, res) => {
        try {
            const {idPedido} = req.params;
            const {idCliente,dataPedido,statusPagamento} = req.boby;

            if(idPedido.length !=36){
                return res.status(400).json({erro:"id do pedido invalido"})
            }

            const pedido = await pedidoModel.buscarUm(idPedido);

            if(!pedido || pedido.length !== 1){
                return res.status(404).json({erro: " Pedido nao encontrado!"})

            }
            if (idCliente) {
                if(idCliente.length !=36){
                    return res.status(400).json({erro:"id do cliente invalido"})
                }

                const cliente = await clienteModel.buscarUm(idCliente);

                if(!cliente || cliente.length !=36){
                    return res.status(400).json({erro:"id do cliente invalido"})
                }
            }

            const pedidoAtual = pedido[0];

            const idClienteAtualizado = idCliente ?? pedidoAtual.idCliente;
            const dataPedidoAtualizado = dataPedido ?? pedidoAtual.dataPedido;
            const statusPagamentoAtualizado = statusPagamento ?? pedidoAtual.statusPagamento;

            await pedidoModel. atualizarPedido(idProduto, idClienteAtualizado, dataPedidoAtualizado, statusPagamentoAtualizado);

            res.status(200).json({message:"Pedido atualizado com sucesso"})



        } catch (error) {
            console.error("erro ao atualizar pedidos", error);
            res.status(500).json({erro:"erro interno no servidor ao atualizar pedidos!"});
        }
    },

    deletarPedido: async (req,res) => {
        try {
            const {idPedido} = req.params;

            if(idPedido.length !=36){
                return res.status(400).json({erro:"id do pedido invalido"})
            }

            const pedido = await pedidoModel.buscarUm(idPedido);

            if(!pedido || pedido.length !== 1){
                return res.status(404).json({erro: " Pedido nao encontrado!"})

            }

            await pedidoModel.deletarPedido(idPedido);
            res.status(200).json({message:"pedido deletado com sucesso"})
        } catch (error) {
            console.error("erro ao atualizar pedidos", error);
            res.status(500).json({erro:"erro interno no servidor ao atualizar pedidos!"});
        }


    }
}
module.exports = {pedidoControler};