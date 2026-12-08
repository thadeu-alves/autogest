# AutoGest

API de gestao de concessionaria: marcas, modelos, veiculos, clientes, vendedores, vendas e historico de precos.

## Stack

- [Fastify](https://fastify.dev) 5
- [Prisma](https://www.prisma.io) 6 com MongoDB
- [Zod](https://zod.dev) 4 via `fastify-type-provider-zod`
- [Swagger](https://github.com/fastify/fastify-swagger) para a documentacao

## Como rodar

```bash
npm install
cp .env.example .env
npx prisma generate
npm run dev
```

Preencha a `DATABASE_URL` no `.env` com a string de conexao do seu MongoDB antes de subir o servidor.

O servidor sobe em `http://localhost:4000`.

## Documentacao

Com o servidor rodando, a documentacao interativa fica em:

- Swagger UI: http://localhost:4000/docs
- OpenAPI JSON: http://localhost:4000/docs/json

## Rotas

Todos os recursos seguem o mesmo CRUD:

| Metodo   | Rota        | Descricao                   |
| -------- | ----------- | --------------------------- |
| `GET`    | `/recurso`     | Lista os registros          |
| `GET`    | `/recurso/:id` | Busca um registro pelo id   |
| `POST`   | `/recurso`     | Cadastra um registro        |
| `PUT`    | `/recurso/:id` | Atualiza um registro        |
| `DELETE` | `/recurso/:id` | Remove um registro          |

Recursos disponiveis:

- `/marca`
- `/modelo`
- `/veiculo`
- `/cliente`
- `/vendedor`
- `/venda`
- `/historico-preco`

O `PUT` aceita body parcial: envie apenas os campos que quer alterar.

Ao registrar uma venda o veiculo passa para o status `vendido`, e ao remover a venda ele volta para `disponivel`.

## Respostas

- `200` sucesso, com o recurso dentro de uma chave nomeada (`{ "marca": { ... } }`)
- `204` remocao concluida, sem corpo
- `400` falha de validacao do Zod
- `404` registro nao encontrado, com `{ "mensagem": "..." }`

## Exemplos

A pasta `example/` tem payloads de referencia para `POST`. Ajuste os ids de relacionamento para ids que existem no seu banco:

```bash
curl -X POST http://localhost:4000/veiculo \
  -H "Content-Type: application/json" \
  -d @example/veiculo.json
```

## Estrutura

```
server.ts          configuracao do Fastify e do Swagger
routes.ts          todas as rotas da API
prisma.ts          instancia do Prisma Client
prisma/schema.prisma   modelos e enums
example/           payloads de exemplo
```
