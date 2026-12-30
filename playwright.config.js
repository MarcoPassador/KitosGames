import { defineConfig, devices } from "@playwright/test";

const DIRECCION = "http://localhost:5173/KitosGames/";
const enIntegracion = Boolean(process.env.CI);

// Contra el servidor de desarrollo, que usa la copia local del catálogo y no lee Firebase
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: 2,
  timeout: 60_000,
  forbidOnly: enIntegracion,
  retries: enIntegracion ? 1 : 0,
  reporter: enIntegracion ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL: DIRECCION, channel: "chrome", trace: "retain-on-failure" },
  projects: [
    { name: "computadora", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
    { name: "celular", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
  webServer: {
    command: "npm run dev -- --port 5173 --strictPort",
    url: DIRECCION,
    reuseExistingServer: !enIntegracion,
  },
});
