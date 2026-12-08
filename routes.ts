import { FastifyInstance } from "fastify";

export async function routes(app: FastifyInstance) {
    app.get("/", {}, async (request) => {
        return { hello: "world" };
    });
}
