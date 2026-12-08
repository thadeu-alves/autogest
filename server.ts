import Fastify from "fastify";
import { routes } from "./routes";
import {
    serializerCompiler,
    validatorCompiler,
    ZodTypeProvider,
} from "fastify-type-provider-zod";

const app = Fastify({
    logger: true,
}).withTypeProvider<ZodTypeProvider>();

app.register(routes);

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

await app.listen({ port: 4000 });
