## api reference 

### produtos 

#### GET/produtos
-**Descriçao**: obtém uma lista de produtos
-**Responde**: Array de produtos

#### POST /produtos
-**Descrição**: Cria um novo produto
-**Body**:
```
{
    "nomeProduto": "produtoExemplo",
    "precoProduto": 0.00
}
```
-**Response**:
```
{
    "message": "produto cadastrado com sucesso"
}
```

## Api reference 

### Clientes 

#### GET/clientes
-**Descriçao**: obtem uma lista de clientes
-**Responde**: Array de clientes

#### POST /clientes
-**Descrição**: Cria um novo clientes
-**Body**:
```
{
    "nome": "abobrinha",
    "cpf": "12345678901"
}
```
-**Response**:
```
{
    "message": "cliente cadastrado com sucesso"
}
```