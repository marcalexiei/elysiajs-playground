import openapi from "@elysiajs/openapi";
import Elysia from "elysia";
import z from "zod";

export const v1Prefix = "/v1";

export const v1 = new Elysia()
  .use(
    openapi({
      path: "/docs",
      specPath: "/docs/json",
      documentation: {
        info: {
          title: "v1",
          version: "1.0.0",
          description: "AAAA",
        },
        servers: [{ url: v1Prefix, description: "v1 base" }],
      },
      mapJsonSchema: {
        zod: z.toJSONSchema,
      },
    })
  )
  .get(
    "/:id",
    (ctx) => {
      const {
        params: { id },
      } = ctx;

      if (id > "1") {
        return ctx.status(400, { error: 400 });
      }

      return {
        id: `user${id}`,
        username: "asd",
        name: "as",
      };
    },
    {
      params: z.object({
        id: z.string().meta({ description: "ciao", example: "3" }),
      }),
      response: {
        200: z.object({
          username: z.string(),
          id: z.string(),
          name: z.string(),
        }),
        400: z.object({ error: z.literal(400) }).meta({ id: "asd" }),
      },
    }
  )
  .get("/", () => "Hello User");
