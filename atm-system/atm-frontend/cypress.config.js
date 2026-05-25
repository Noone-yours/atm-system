import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    viewportWidth: 1000,
    viewportHeight: 800,
    video: true,
    screenshotOnRunFailure: true,
    supportFile: false // Disabling support file for simplicity in this setup
  },
});
