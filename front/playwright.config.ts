import { defineConfig, devices } from "@playwright/test";

const APP_URL = "http://localhost:3100";
const API_URL = "http://localhost:8100/api";

export default defineConfig({
  testDir: "./__tests__/e2e",
  fullyParallel: true,
  use: {
    baseURL: APP_URL,
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: [
    {
      command: "node __tests__/e2e/fake-backend.mjs",
      url: "http://localhost:8100/health",
    },
    {
      command: "npx next build && npx next start -p 3100",
      url: `${APP_URL}/sign-in`,
      timeout: 120_000,
      env: {
        NEXT_PUBLIC_API_URL: API_URL,
        API_URL,
        NEXTAUTH_URL: APP_URL,
        NEXTAUTH_SECRET: "test-only-secret",
      },
    },
  ],
});
