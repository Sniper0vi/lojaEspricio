const { TransientErrorLookup } = require("tedious/lib/transient-error-lookup");
const {sql, getConnection}= require("../config/db");
const { pool, Int } = require("mssql");

const pedidoModel ={
    /**
     * bysca todos os pedidose seus respectivos itens no banco de dados
     * 
     * @async
     * @function buscarTodos
     * @returns {Promise<Array>} retorna uma lista com todos os pedidos
     * 
     * 
     */

    buscarTodos: async () => {
        try {
            const pool = await getConnection();

            const querySQL = `
                SELECT
	                CL.nomeCliente,
	                PD.dataPedido,
	                PD.statusPagamento,
	                PR.nomeProduto,
	                IT.qtdItem
	
                FROM Pedidos PD
	                INNER JOIN clientes CL
	                ON CL.idCliente = PD.idCliente
	                INNER JOIN ItenPedido IT
	                ON IT.idPedido = PD.idPedido
	                INNER JOIN Produtos PR
	                ON PR.idProduto = IT.idProduto
            `;

            const result = await pool.request()
                .query(querySQL)
                
            return result.recordset;
                
        } catch (error) {
            console.error(`Erro ao buscar pedidos`, error);
            throw error;
        }
    },

    buscarUm: async (idPedido) => {
        try {
            
            const pool = await getConnection();

            const querySQL = "SELECT * FROM Pedidos WHERE idPedido = @idPedido";

            const result = await pool.request()
                .input("idPedido", sql.UniqueIdentifier, idPedido)
                .query(querySQL);


            return result.recordset;

        } catch (error) {
            console.error(`Erro ao buscar pedidos`, error);
            throw error;
        }
    },

    inserirPedido: async (idCliente, dataPedido, statusPagamento, {itens}) => {
        //{itens} realiza a desestruturaçao do objeto itens

        const pool = await getConnection();

        const transaction = new sql.transaction(pool);
        await transaction.begin(); // inicia a transaçao

        try {
            let querySQL = `
                INSERT INTO Pedidos (idCliente, dataPedido, statusPagamento)
                OUTPUT INSERTED.idPedido
                VALUES (@idCliente, @dataPedido, @statusPagamento)
            `
            const result = await transaction.request()
                .input("idCliente", sql.UniqueIdentifier, idCliente)
                .input("dataPedido", sql.Date, dataPedido)
                .input("statusPagamento",sql.Bit, statusPagamento)
                .query(querySQL);

            const idPedido = result.recordset[0].idPedido;

            for (const item of itens){
                const {idProduto, qtdItem} = item;

                querySQL = `
                    INSERT INTO itenPedido (idPedido, idProduto, qtdItem)
                    VALUES (@idPedido, @idProduto, @qtdItem)
                `

            await transaction.request()
                .input("idPedido", sql.UniqueIdentifier, idPedido)
                .input("idProduto", sql.UniqueIdentifier, idProduto)
                .input("qtdItem", sql.Int, qtdItem)
                .query(querySQL)
            }

            await transaction.commit(); // confirma a transaçao (salva tudo no banco)

        } catch (error) {
            await transaction.rollback();// desfaz tudo caso de erro
            console.error("Erro ao inserir pedido",error)
            throw error;
        }
    },

    inserirPedido: async (req,res) => {
        try {
            const{idCliente, dataPedido, statusPagamento, itens} = req.body;

            if (idCliente == undefined || dataPedido == undefined || statusPagamento == undefined || itens.length < 1) {
                return res.status(400).json({erro:"Campos obrigatorios não preenchidos!"})
            }
            if (idCliente.length != 36) {
                return res.status(400).json({erro:"Id do cliente invalido!"})
            }

        } catch (error) {
            console.error("Error ao cadastrar pedido", error)
            res.status(500).json({erro:"Erro interno no servidor ao cadastrar pedido!"})
        }
    },

    atualizarPedido: async (idPedido, dataPedido, statusPagamento, idCliente) => {
        
        try {
            
            const pool = await getConnection();

            const querySQL = `
                UPDATE Pedidos
                SET idCliente = @idCliente,
                    dataPedido = @dataPedido,
                    statusPagamento = @statusPagamento
                WHERE idPedido = @idPedido            
            `

            await pool.request()
                .input("idCliente", sql.UniqueIdentifier, idCliente)
                .input("dataPedido", sql.Date, dataPedido)
                .input("statusPagamento", sql.Bit, statusPagamento)
                .input("idPedido", sql.UniqueIdentifier, idPedido)
                .query(querySQL);

        } catch (error) {
            console.error("Erro ao inserir pedido",error)
            throw error;
        }

    },

    deletarPedido: async (idPedido) => {
        
        const pool = await getConnection();
        const transaction = new sql.Transaction(pool);
        await transaction.begin();

        try {
            
            let querySQL = `
                DELET FROM ItemPedido
                WHERE idPedido = @idPedido
            `
            
            await transaction.request()
                .input("idPedido", sql.UniqueIdentifier, idPedido)
                .query(querySQL);

            querySQL = `
                DELET FROM Pedidos
                WHERE idPedido = @idPedido
            `

            await transaction.commit();
            
        } catch (error) {
            await transaction.rollback();
            console.error("Erro ao deletar o pedido:", error);
            throw error;
        }

    },
}
module.exports = {pedidoModel};