import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  testMatch: "*.spec.js",
  timeout: 150000,
  workers: 1, expect: {timeout: 25000},
  use: {
    baseURL: "http://localhost:4000",
    launchOptions: {
      ...(process.env.CHROME_PATH
        ? { executablePath: process.env.CHROME_PATH }
        : {}),
      args: ["--disable-dev-shm-usage"],
    },
  },
  webServer: {
    command: "node backend/src/server.js",
    url: "http://127.0.0.1:4000/api/health",
    timeout: 150000,
  },
});
