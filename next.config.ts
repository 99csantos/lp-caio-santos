import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera um servidor auto-contido em .next/standalone, com só as dependências
  // que o site usa de fato. É o que permite subir na Hostinger sem rodar
  // `npm install` lá nem enviar a node_modules inteira.
  output: "standalone",

  // Não deixa o deploy passar com erro de tipo silenciosamente.
  // (o lint roda separado, via `npm run lint`)
  typescript: { ignoreBuildErrors: false },
};

export default nextConfig;
