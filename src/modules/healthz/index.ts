import Elysia from "elysia";
import z from "zod";

export const healthz = new Elysia().get(
  "/healthz",
  () => ({ status: "ok" } as const),
  {
    response: z.strictObject({ status: z.literal("ok") }),
  }
);
