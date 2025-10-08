import { Elysia } from "elysia";
import { admin, adminPrefix } from "./modules/admin/index";
import { v1, v1Prefix } from "./modules/v1/index";
import { healthz } from "./modules/healthz";

const app = new Elysia()
  .use(healthz)
  .mount(adminPrefix, admin)
  .mount(v1Prefix, v1)
  .get("/", (ctx) => {
    return { ciao: 1 };
  })
  .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.url}`);
