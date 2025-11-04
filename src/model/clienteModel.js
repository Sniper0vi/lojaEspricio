const { sql, getConnection } = require("../config/db");

const clienteModel = {
    buscarTodos: async () => {
        try {

            const pool = await getConnection();

            let sql = 'SELECT * FROM cliente';

            const result = await pool.request().query(sql);

            return result.recordset;

        } catch (error) {
            console.error('erro ao bsucar produtos:', error);
            throw error;
        }
    },
    buscarCpf: async (cpf) => {
        try {

            const pool = await getConnection();

            let querySQL = 'SELECT * FROM cliente where cpf = @cpf';

            const result = await pool.request()
            .input('cpf', sql.VarChar(100), cpf)
            .query(querySQL);
            return result.recordset
        } catch (error) {
            console.error('erro ao buscar cpf:', error);
            throw error;
        }
    },
    buscarUm: async (idCliente) =>{
        try {
            const pool= await getConnection();

            const querySQL = `SELECT * FROM clientes WHERE idCliente = @idCliente`;

            const result = await pool
                .request()
                .input(`idCliente`, sql.UniqueIdentifier, idCliente)
                .query(querySQL)

            return result.recordset;
        } catch (error) {
            console.error(`Erro ao buscar o cliente`, error);
            throw error;
        }
    },

    inserircliente: async (nome, cpf) => {
        try {
            const pool = await getConnection();

            let querySQL = 'INSERT INTO cliente(nome,  cpf) values(@nome,@cpf)'

            await pool.request()
                .input('nome', sql.VarChar(50), nome)
                .input('cpf', sql.Char(15), cpf)
                .query(querySQL);
        } catch (error) {
            console.error('erro ao inserir cliente:', error);
            throw error;

        }
    }
}

module.exports = { clienteModel }

