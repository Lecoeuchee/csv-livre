import { defineConfig } from '@playwright/test';


export default defineConfig({
    webServer: {
        command: 'npm run dev',
        port: 5173,
        timeout: 120000,
        reuseExistingServer: !process.env.CI,
    },
    testDir: 'src/tests/e2e',
});