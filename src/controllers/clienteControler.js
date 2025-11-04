const { Result } = require("tedious/lib/token/helpers");
const { clienteModel } = require("../model/clienteModel");

const clienteController = {

    listarCliente: async (req, res) => {
        try {

            const {idCliente} = req.query;
            if (idCliente) {
                if (idCliente.length != 36) {
                    return res.status(400).json({erro:"id do cliente invalido"})
                }
                const cliente = await clienteModel.buscarUm(idCliente)

                return res.status(200).json(cliente);
            }
            const cliente = await clienteModel.buscarTodos();
            res.status(200).json(cliente);
        } catch (error) {
            console.error('Erro ao listar cliente', error);
            res.status(500).json({ message: 'erro ao buscar cliente' })

        }
    },

    criarCliente: async (req, res) => {
        try {

            const { nome, cpf} = req.body;

            const cliente = await clienteModel.buscarCpf(cpf);

            if (nome == undefined||cpf==undefined) {
                return res.status(400).json({error:'campos obrigatorios não prenchidos!'});
            }
            if (cliente.length > 0) {
                return res.status(409).json({erro:"CPF já cadastrado"});
            }

            await clienteModel.inserircliente(nome,cpf);

      
            res.status(201).json({message:'cliente cadastrado com sucesso!'});

        } catch (error) {
            console.error('erro ao cadastrar cliente:',error);
            res.status(500).json({error:'erro no servidor ao cadastrar cliente'})
            
        }
    }
}

module.exports = { clienteController };