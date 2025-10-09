import openapi from "@elysiajs/openapi";
import Elysia from "elysia";
import { z } from "zod";

export const adminPrefix = "/admin";

export const admin = new Elysia()
  .use(
    openapi({
      documentation: {
        info: {
          title: "Admin",
          version: "1.0.0",
        },
        servers: [{ url: adminPrefix, description: "base" }],
      },
      mapJsonSchema: {
        zod: z.toJSONSchema,
      },
    })
  )
  .get("/", (ctx) => {
    return "admin";
  })
  .get("/api-keys", (ctx) => {
    return "api-keys";
  });
