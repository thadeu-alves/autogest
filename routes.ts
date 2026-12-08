import { FastifyInstance } from "fastify";
import z from "zod";
import { db } from "./prisma";
import { ZodTypeProvider } from "fastify-type-provider-zod";

export async function routes(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().get(
        "/marca",
        {
            schema: {
                tags: ["Marca"],
                summary: "Lista as marcas",
            },
        },
        async () => {
            const marcas = await db.marca.findMany();

            return { marcas };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/marca/:id",
        {
            schema: {
                tags: ["Marca"],
                summary: "Busca uma marca pelo id",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const marca = await db.marca.findUnique({
                where: { id },
            });

            if (!marca) {
                return reply.status(404).send({
                    mensagem: "Marca nao encontrada",
                });
            }

            return { marca };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().post(
        "/marca",
        {
            schema: {
                tags: ["Marca"],
                summary: "Cadastra uma marca",
                body: z.object({
                    nome: z
                        .string()
                        .trim()
                        .min(1, "Informe o nome")
                        .max(60),
                    pais_origem: z
                        .string()
                        .trim()
                        .min(1, "Informe o pais de origem")
                        .max(60),
                }),
            },
        },
        async (request) => {
            const body = request.body;

            const marca = await db.marca.create({
                data: body,
            });

            return { marca };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().put(
        "/marca/:id",
        {
            schema: {
                tags: ["Marca"],
                summary: "Atualiza uma marca",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
                body: z
                    .object({
                        nome: z
                            .string()
                            .trim()
                            .min(1, "Informe o nome")
                            .max(60),
                        pais_origem: z
                            .string()
                            .trim()
                            .min(
                                1,
                                "Informe o pais de origem",
                            )
                            .max(60),
                    })
                    .partial(),
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            const body = request.body;

            const existe = await db.marca.findUnique({
                where: { id },
            });

            if (!existe) {
                return reply.status(404).send({
                    mensagem: "Marca nao encontrada",
                });
            }

            const marca = await db.marca.update({
                where: { id },
                data: body,
            });

            return { marca };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().delete(
        "/marca/:id",
        {
            schema: {
                tags: ["Marca"],
                summary: "Remove uma marca",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const existe = await db.marca.findUnique({
                where: { id },
            });

            if (!existe) {
                return reply.status(404).send({
                    mensagem: "Marca nao encontrada",
                });
            }

            await db.marca.delete({ where: { id } });

            return reply.status(204).send();
        },
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/modelo",
        {
            schema: {
                tags: ["Modelo"],
                summary: "Lista os modelos",
            },
        },
        async () => {
            const modelos = await db.modelo.findMany();

            return { modelos };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/modelo/:id",
        {
            schema: {
                tags: ["Modelo"],
                summary: "Busca um modelo pelo id",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const modelo = await db.modelo.findUnique({
                where: { id },
            });

            if (!modelo) {
                return reply.status(404).send({
                    mensagem: "Modelo nao encontrado",
                });
            }

            return { modelo };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().post(
        "/modelo",
        {
            schema: {
                tags: ["Modelo"],
                summary: "Cadastra um modelo",
                body: z.object({
                    id_marca: z.string(),
                    nome: z
                        .string()
                        .trim()
                        .min(1, "Informe o nome")
                        .max(60),
                    categoria: z.enum([
                        "hatch",
                        "sedan",
                        "suv",
                        "picape",
                    ]),
                }),
            },
        },
        async (request) => {
            const body = request.body;

            const modelo = await db.modelo.create({
                data: body,
            });

            return { modelo };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().put(
        "/modelo/:id",
        {
            schema: {
                tags: ["Modelo"],
                summary: "Atualiza um modelo",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
                body: z
                    .object({
                        id_marca: z.string(),
                        nome: z
                            .string()
                            .trim()
                            .min(1, "Informe o nome")
                            .max(60),
                        categoria: z.enum([
                            "hatch",
                            "sedan",
                            "suv",
                            "picape",
                        ]),
                    })
                    .partial(),
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            const body = request.body;

            const existe = await db.modelo.findUnique({
                where: { id },
            });

            if (!existe) {
                return reply.status(404).send({
                    mensagem: "Modelo nao encontrado",
                });
            }

            const modelo = await db.modelo.update({
                where: { id },
                data: body,
            });

            return { modelo };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().delete(
        "/modelo/:id",
        {
            schema: {
                tags: ["Modelo"],
                summary: "Remove um modelo",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const existe = await db.modelo.findUnique({
                where: { id },
            });

            if (!existe) {
                return reply.status(404).send({
                    mensagem: "Modelo nao encontrado",
                });
            }

            await db.modelo.delete({ where: { id } });

            return reply.status(204).send();
        },
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/veiculo",
        {
            schema: {
                tags: ["Veiculo"],
                summary: "Lista os veiculos",
            },
        },
        async () => {
            const veiculos = await db.veiculo.findMany();

            return { veiculos };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/veiculo/:id",
        {
            schema: {
                tags: ["Veiculo"],
                summary: "Busca um veiculo pelo id",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const veiculo = await db.veiculo.findUnique({
                where: { id },
            });

            if (!veiculo) {
                return reply.status(404).send({
                    mensagem: "Veiculo nao encontrado",
                });
            }

            return { veiculo };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().post(
        "/veiculo",
        {
            schema: {
                tags: ["Veiculo"],
                summary: "Cadastra um veiculo",
                body: z.object({
                    id_modelo: z.string(),
                    chassi: z
                        .string()
                        .length(
                            17,
                            "O chassi deve ter 17 caracteres",
                        ),
                    ano_fabricacao: z
                        .number()
                        .int()
                        .min(1990)
                        .max(2100),
                    cor: z.string().min(1).max(30),
                    tipo: z.enum(["novo", "seminovo"]),
                    quilometragem: z
                        .number()
                        .int()
                        .min(0)
                        .default(0),
                    preco: z.number().positive(),
                }),
            },
        },
        async (request) => {
            const body = request.body;

            const veiculo = await db.veiculo.create({
                data: body,
            });

            return { veiculo };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().put(
        "/veiculo/:id",
        {
            schema: {
                tags: ["Veiculo"],
                summary: "Atualiza um veiculo",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
                body: z
                    .object({
                        id_modelo: z.string(),
                        chassi: z
                            .string()
                            .length(
                                17,
                                "O chassi deve ter 17 caracteres",
                            ),
                        ano_fabricacao: z
                            .number()
                            .int()
                            .min(1990)
                            .max(2100),
                        cor: z.string().min(1).max(30),
                        tipo: z.enum(["novo", "seminovo"]),
                        quilometragem: z
                            .number()
                            .int()
                            .min(0),
                        preco: z.number().positive(),
                        status: z.enum([
                            "disponivel",
                            "vendido",
                        ]),
                    })
                    .partial(),
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            const body = request.body;

            const existe = await db.veiculo.findUnique({
                where: { id },
            });

            if (!existe) {
                return reply.status(404).send({
                    mensagem: "Veiculo nao encontrado",
                });
            }

            const veiculo = await db.veiculo.update({
                where: { id },
                data: body,
            });

            return { veiculo };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().delete(
        "/veiculo/:id",
        {
            schema: {
                tags: ["Veiculo"],
                summary: "Remove um veiculo",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const existe = await db.veiculo.findUnique({
                where: { id },
            });

            if (!existe) {
                return reply.status(404).send({
                    mensagem: "Veiculo nao encontrado",
                });
            }

            await db.veiculo.delete({ where: { id } });

            return reply.status(204).send();
        },
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/cliente",
        {
            schema: {
                tags: ["Cliente"],
                summary: "Lista os clientes",
            },
        },
        async () => {
            const clientes = await db.cliente.findMany();

            return { clientes };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/cliente/:id",
        {
            schema: {
                tags: ["Cliente"],
                summary: "Busca um cliente pelo id",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const cliente = await db.cliente.findUnique({
                where: { id },
            });

            if (!cliente) {
                return reply.status(404).send({
                    mensagem: "Cliente nao encontrado",
                });
            }

            return { cliente };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().post(
        "/cliente",
        {
            schema: {
                tags: ["Cliente"],
                summary: "Cadastra um cliente",
                body: z.object({
                    nome: z
                        .string()
                        .trim()
                        .min(1, "Informe o nome")
                        .max(60),
                    cpf: z
                        .string()
                        .length(
                            11,
                            "O cpf deve ter 11 digitos",
                        ),
                    telefone: z
                        .string()
                        .trim()
                        .min(10)
                        .max(15)
                        .optional(),
                    email: z.email().optional(),
                }),
            },
        },
        async (request) => {
            const body = request.body;

            const cliente = await db.cliente.create({
                data: body,
            });

            return { cliente };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().put(
        "/cliente/:id",
        {
            schema: {
                tags: ["Cliente"],
                summary: "Atualiza um cliente",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
                body: z
                    .object({
                        nome: z
                            .string()
                            .trim()
                            .min(1, "Informe o nome")
                            .max(60),
                        cpf: z
                            .string()
                            .length(
                                11,
                                "O cpf deve ter 11 digitos",
                            ),
                        telefone: z
                            .string()
                            .trim()
                            .min(10)
                            .max(15),
                        email: z.email(),
                    })
                    .partial(),
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            const body = request.body;

            const existe = await db.cliente.findUnique({
                where: { id },
            });

            if (!existe) {
                return reply.status(404).send({
                    mensagem: "Cliente nao encontrado",
                });
            }

            const cliente = await db.cliente.update({
                where: { id },
                data: body,
            });

            return { cliente };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().delete(
        "/cliente/:id",
        {
            schema: {
                tags: ["Cliente"],
                summary: "Remove um cliente",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const existe = await db.cliente.findUnique({
                where: { id },
            });

            if (!existe) {
                return reply.status(404).send({
                    mensagem: "Cliente nao encontrado",
                });
            }

            await db.cliente.delete({ where: { id } });

            return reply.status(204).send();
        },
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/vendedor",
        {
            schema: {
                tags: ["Vendedor"],
                summary: "Lista os vendedores",
            },
        },
        async () => {
            const vendedores =
                await db.vendedor.findMany();

            return { vendedores };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/vendedor/:id",
        {
            schema: {
                tags: ["Vendedor"],
                summary: "Busca um vendedor pelo id",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const vendedor = await db.vendedor.findUnique({
                where: { id },
            });

            if (!vendedor) {
                return reply.status(404).send({
                    mensagem: "Vendedor nao encontrado",
                });
            }

            return { vendedor };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().post(
        "/vendedor",
        {
            schema: {
                tags: ["Vendedor"],
                summary: "Cadastra um vendedor",
                body: z.object({
                    nome: z
                        .string()
                        .trim()
                        .min(1, "Informe o nome")
                        .max(60),
                    cpf: z
                        .string()
                        .length(
                            11,
                            "O cpf deve ter 11 digitos",
                        ),
                    data_admissao: z.coerce.date(),
                }),
            },
        },
        async (request) => {
            const body = request.body;

            const vendedor = await db.vendedor.create({
                data: body,
            });

            return { vendedor };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().put(
        "/vendedor/:id",
        {
            schema: {
                tags: ["Vendedor"],
                summary: "Atualiza um vendedor",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
                body: z
                    .object({
                        nome: z
                            .string()
                            .trim()
                            .min(1, "Informe o nome")
                            .max(60),
                        cpf: z
                            .string()
                            .length(
                                11,
                                "O cpf deve ter 11 digitos",
                            ),
                        data_admissao: z.coerce.date(),
                    })
                    .partial(),
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            const body = request.body;

            const existe = await db.vendedor.findUnique({
                where: { id },
            });

            if (!existe) {
                return reply.status(404).send({
                    mensagem: "Vendedor nao encontrado",
                });
            }

            const vendedor = await db.vendedor.update({
                where: { id },
                data: body,
            });

            return { vendedor };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().delete(
        "/vendedor/:id",
        {
            schema: {
                tags: ["Vendedor"],
                summary: "Remove um vendedor",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const existe = await db.vendedor.findUnique({
                where: { id },
            });

            if (!existe) {
                return reply.status(404).send({
                    mensagem: "Vendedor nao encontrado",
                });
            }

            await db.vendedor.delete({ where: { id } });

            return reply.status(204).send();
        },
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/venda",
        {
            schema: {
                tags: ["Venda"],
                summary: "Lista as vendas",
            },
        },
        async () => {
            const vendas = await db.venda.findMany();

            return { vendas };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/venda/:id",
        {
            schema: {
                tags: ["Venda"],
                summary: "Busca uma venda pelo id",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const venda = await db.venda.findUnique({
                where: { id },
            });

            if (!venda) {
                return reply.status(404).send({
                    mensagem: "Venda nao encontrada",
                });
            }

            return { venda };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().post(
        "/venda",
        {
            schema: {
                tags: ["Venda"],
                summary: "Registra uma venda",
                body: z.object({
                    id_veiculo: z
                        .string()
                        .length(24, "Id invalido"),
                    id_cliente: z
                        .string()
                        .length(24, "Id invalido"),
                    id_vendedor: z
                        .string()
                        .length(24, "Id invalido"),
                    data_venda: z.coerce.date(),
                    valor_venda: z.number().positive(),
                    forma_pagamento: z.enum([
                        "a_vista",
                        "financiado",
                        "consorcio",
                    ]),
                }),
            },
        },
        async (request) => {
            const body = request.body;

            const venda = await db.venda.create({
                data: body,
            });

            await db.veiculo.update({
                where: { id: body.id_veiculo },
                data: { status: "vendido" },
            });

            return { venda };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().put(
        "/venda/:id",
        {
            schema: {
                tags: ["Venda"],
                summary: "Atualiza uma venda",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
                body: z
                    .object({
                        id_cliente: z
                            .string()
                            .length(24, "Id invalido"),
                        id_vendedor: z
                            .string()
                            .length(24, "Id invalido"),
                        data_venda: z.coerce.date(),
                        valor_venda: z.number().positive(),
                        forma_pagamento: z.enum([
                            "a_vista",
                            "financiado",
                            "consorcio",
                        ]),
                    })
                    .partial(),
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            const body = request.body;

            const existe = await db.venda.findUnique({
                where: { id },
            });

            if (!existe) {
                return reply.status(404).send({
                    mensagem: "Venda nao encontrada",
                });
            }

            const venda = await db.venda.update({
                where: { id },
                data: body,
            });

            return { venda };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().delete(
        "/venda/:id",
        {
            schema: {
                tags: ["Venda"],
                summary: "Remove uma venda",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const existe = await db.venda.findUnique({
                where: { id },
            });

            if (!existe) {
                return reply.status(404).send({
                    mensagem: "Venda nao encontrada",
                });
            }

            await db.venda.delete({ where: { id } });

            await db.veiculo.update({
                where: { id: existe.id_veiculo },
                data: { status: "disponivel" },
            });

            return reply.status(204).send();
        },
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/historico-preco",
        {
            schema: {
                tags: ["HistoricoPreco"],
                summary: "Lista os historicos de preco",
            },
        },
        async () => {
            const historicos =
                await db.historicoPreco.findMany();

            return { historicos };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/historico-preco/:id",
        {
            schema: {
                tags: ["HistoricoPreco"],
                summary:
                    "Busca um historico de preco pelo id",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const historico =
                await db.historicoPreco.findUnique({
                    where: { id },
                });

            if (!historico) {
                return reply.status(404).send({
                    mensagem:
                        "Historico de preco nao encontrado",
                });
            }

            return { historico };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().post(
        "/historico-preco",
        {
            schema: {
                tags: ["HistoricoPreco"],
                summary: "Registra um historico de preco",
                body: z.object({
                    id_veiculo: z
                        .string()
                        .length(24, "Id invalido"),
                    preco_anterior: z.number().positive(),
                    preco_novo: z.number().positive(),
                }),
            },
        },
        async (request) => {
            const body = request.body;

            const historico =
                await db.historicoPreco.create({
                    data: body,
                });

            return { historico };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().put(
        "/historico-preco/:id",
        {
            schema: {
                tags: ["HistoricoPreco"],
                summary: "Atualiza um historico de preco",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
                body: z
                    .object({
                        preco_anterior: z
                            .number()
                            .positive(),
                        preco_novo: z.number().positive(),
                        data_alteracao: z.coerce.date(),
                    })
                    .partial(),
            },
        },
        async (request, reply) => {
            const { id } = request.params;
            const body = request.body;

            const existe =
                await db.historicoPreco.findUnique({
                    where: { id },
                });

            if (!existe) {
                return reply.status(404).send({
                    mensagem:
                        "Historico de preco nao encontrado",
                });
            }

            const historico =
                await db.historicoPreco.update({
                    where: { id },
                    data: body,
                });

            return { historico };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().delete(
        "/historico-preco/:id",
        {
            schema: {
                tags: ["HistoricoPreco"],
                summary: "Remove um historico de preco",
                params: z.object({
                    id: z
                        .string()
                        .length(24, "Id invalido"),
                }),
            },
        },
        async (request, reply) => {
            const { id } = request.params;

            const existe =
                await db.historicoPreco.findUnique({
                    where: { id },
                });

            if (!existe) {
                return reply.status(404).send({
                    mensagem:
                        "Historico de preco nao encontrado",
                });
            }

            await db.historicoPreco.delete({
                where: { id },
            });

            return reply.status(204).send();
        },
    );
}
