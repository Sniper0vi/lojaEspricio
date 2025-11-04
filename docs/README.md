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