import { FastifyInstance } from "fastify";
import z from "zod";
import { db } from "./prisma";
import { ZodTypeProvider } from "fastify-type-provider-zod";

export async function routes(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().get(
        "/veiculo",
        async () => {
            const veiculos = await db.veiculo.findMany();

            return { veiculos };
        },
    );

    app.withTypeProvider<ZodTypeProvider>().post(
        "/veiculo",
        {
            schema: {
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
}
