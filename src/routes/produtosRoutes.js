const express = require("express");
module.exports = {produtoRoutes: router};const router = express.Router();
const { produtoController } = require("../controllers/produtoController");


router.get("/produtos", produtoController.listarProdutos);
router.post("/produtos", produtoController.criarProduto);
