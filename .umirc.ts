import { defineConfig } from "umi";

export default defineConfig({
  routes: [
    { path: "/", component: "index" },
    { path: "/anim", component: "Anim" },
    { path: "/demo", component: "Demo" },
  ],
  npmClient: 'pnpm',
});
