const express = require("express");
const router = express.Router();
const {pedidoControler} = require("../controllers/pedidoControler")

/**
 * Define as rotas relacionadas aos pedidos
 * 
 * @module pedidoRoutes
 * 
 * @description 
 * -GET /pedidos -> Lista todos os pedidos do banco de dados
 * -POST /pedidos -> Cria um novo pedido e os seus itens com os dados enviados pelo cliente HTTP
 */
router.post("/pedidos", pedidoControler.criarPedido);
router.get("/pedidos", pedidoControler.listarPedidos);
router.put("/pedidos/:idPedido", pedidoControler.atualizarPedido);
router.delete("/pedidos/:idPedido", pedidoControler.deletarPedido);


module.exports = {pedidoRoutes: router};