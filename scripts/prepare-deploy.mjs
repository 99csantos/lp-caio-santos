// Monta a pasta `deploy/` pronta pra subir na Hostinger.
//
// O build standalone do Next deixa o servidor em .next/standalone, mas NÃO copia
// os arquivos estáticos nem a public/ — isso é responsabilidade de quem faz o
// deploy. Sem essa cópia o site sobe sem CSS e sem imagens, que é o erro mais
// comum ao publicar Next self-hosted. Este script faz as duas cópias e deixa
// tudo num diretório só.

import { cp, rm, mkdir, writeFile, access } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const standalone = path.join(root, ".next", "standalone");
const outDir = path.join(root, "deploy");

if (!existsSync(standalone)) {
  console.error(
    "\n✗ .next/standalone não existe.\n" +
      "  Rode `npm run build` antes (e confirme que next.config.ts tem output: 'standalone').\n",
  );
  process.exit(1);
}

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

// 1) servidor + node_modules mínimo
await cp(standalone, outDir, { recursive: true });

// 2) assets estáticos gerados no build (JS, CSS, fontes)
await cp(path.join(root, ".next", "static"), path.join(outDir, ".next", "static"), {
  recursive: true,
});

// 3) arquivos públicos (logos, imagens, favicon)
if (existsSync(path.join(root, "public"))) {
  await cp(path.join(root, "public"), path.join(outDir, "public"), { recursive: true });
}

// Lembrete das variáveis de ambiente, já que .env.local não vai junto de propósito.
await writeFile(
  path.join(outDir, "LEIA-ME.txt"),
  [
    "Pasta pronta pra subir na Hostinger.",
    "",
    "Como rodar:",
    "  node server.js",
    "",
    "Variáveis de ambiente necessárias (configure no painel da Hostinger,",
    "NÃO crie arquivo .env aqui dentro):",
    "  PORT                  porta que a Hostinger indicar (ela costuma definir sozinha)",
    "  KOMMO_SUBDOMAIN       subdomínio da conta Kommo (ex: excellere)",
    "  KOMMO_ACCESS_TOKEN    token de longa duração da integração privada",
    "",
    "Opcionais (deixe em branco pra usar o funil padrão da conta):",
    "  KOMMO_PIPELINE_ID",
    "  KOMMO_STATUS_ID",
    "  KOMMO_RESPONSIBLE_USER_ID",
    "",
    "Sem KOMMO_SUBDOMAIN/KOMMO_ACCESS_TOKEN o formulário continua funcionando,",
    "mas o lead só vai pro log do servidor em vez de ir pro Kommo.",
    "",
  ].join("\n"),
  "utf8",
);

await access(path.join(outDir, "server.js"));

console.log("\n✓ Pasta `deploy/` pronta.");
console.log("  Suba TODO o conteúdo dela e rode: node server.js\n");
