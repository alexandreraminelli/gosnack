import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/**
 * URL do Supabase.
 */
const supabaseUrl = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL!);

/**
 * Suporte a internacionalização para o Next.js.
 */
const withNextIntl = createNextIntlPlugin("./src/core/i18n/request.ts");

/**
 * Configuração do Next.js.
 *
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js
 */
const nextConfig: NextConfig = {
  /* Provedores De Imagens -------------------------------------------------- */
  images: {
    remotePatterns: [
      {
        protocol: supabaseUrl.protocol.replace(":", "") as "http" | "https",
        hostname: supabaseUrl.hostname,
        port: supabaseUrl.port,
        pathname: "/storage/v1/object/public/unit-images/**",
      },
    ],
  },
  /* ------------------------------------------------------------------------ */

  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
