import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

/**
 * Vitest Configuration.
 */
export default defineConfig({
  /**
   * Plugins usados pelo Vitest.
   */
  plugins: [tsconfigPaths(), react()],
  /**
   * Configurações de teste do Vitest.
   */
  test: {
    /**
     * Ambiente de teste usado pelo Vitest.
     * Neste caso, usando o ambiente "jsdom" para simular um navegador no Node.js.
     */
    environment: "jsdom",
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
  },
});
