# Chamadas feitas à API real em 17/12/2026

Feitas pelo navegador (`fetch`), contra `https://api.practicesoftwaretesting.com`.
Não são a execução da collection no Collection Runner. Horário de Recife (UTC-3).

| Chamada | Dados | Rodada 1 (08:39) | Rodada 2 (08:43) |
|---|---|---|---|
| GET /products/search | q=pliers | 200, total 4 | 200, total 4 |
| GET /products/search | q=xyzabc123 | 200, total 0 | 200, total 0 |
| GET /products/{id} | id inexistente | 404 "Requested item not found" | 404, igual |
| POST /carts | vazio | 201, id | 201, id |
| POST /carts/{id} | quantidade 0 | 422 "must be at least 1" | 422, igual |
| POST /carts/{id} | quantidade -1 | 422 "must be at least 1" | não repetida |
| POST /carts/{id} | quantidade 1.5 | 422 "must be an integer" | não repetida |
| POST /carts/{id} | quantidade 100 | 422 "must not be greater than 99" | 422, igual |
| POST /carts/{id} | 99 no carrinho, mais 1 | **200, carrinho com 100** | **200, carrinho com 100** |
| POST /carts/{id} | produto sem estoque | **200, item adicionado** | **200, item adicionado** |
| POST /carts/{id} | segundo Thor Hammer | 400 "You can only have one Thor Hammer in the cart." | não repetida |
| PUT /carts/{id}/product/quantity | quantidade 100 | 422 | não repetida |
| POST /payment/check | método inexistente | **200 "Payment was successful"** | **200, igual** |
| POST /payment/check | corpo vazio | **200 "Payment was successful"** | não repetida |
| GET /users/me | sem token | 401 "Unauthorized" | 401, igual |
| DELETE /carts/{id} | - | 204 | 204 |
| GET /carts/{id} | após excluir | 404 | 404 |

Em negrito, os comportamentos registrados como DEF-02, DEF-04 e DEF-05.

## Busca por nome (DEF-06)

- `q=ham`: 7 produtos, incluindo Sledgehammer
- `q=hammer`: 6 produtos, sem Sledgehammer
- `q=sledge`: 1 produto, Sledgehammer

## Tempo de resposta (CT08), em ms

Dez chamadas em sequência por endpoint, com intervalo de 300 ms e sem cache do navegador.

- GET /products: 674, 259, 270, 261, 247, 234, 247, 245, 245, 232
- GET /products/search: 236, 230, 234, 228, 235, 226, 238, 228, 246, 227
- GET /products/{id}: 236, 234, 234, 227, 237, 229, 248, 232, 235, 229
