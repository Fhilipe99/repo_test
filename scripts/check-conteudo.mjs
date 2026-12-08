#!/usr/bin/env node
/**
 * Verificação de conteúdo antes de publicar (doc 05, checklist "Conteúdo e negócio").
 *
 * - Procura marcadores [PENDENTE] e dados de exemplo no HTML gerado (dist/).
 * - Confere se o HTML tem title, description, canonical, H1 único e JSON-LD válido.
 * - Com PUBLIC_INDEXAVEL=true (produção), qualquer pendência faz o comando falhar.
 *   Em homologação, apenas avisa.
 *
 * Uso: npm run build && npm run check:conteudo
 */
import { readdir, readFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const MARCADORES = ['[PENDENTE]', 'exemplo.com.br', '0000-0000', 'IMAGEM PROVISÓRIA', 'Lorem ipsum'];

function lerEnv() {
  const env = { ...process.env };
  if (existsSync('.env')) {
    for (const linha of readFileSync('.env', 'utf8').split('\n')) {
      const m = linha.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && env[m[1]] === undefined) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  }
  return env;
}

async function listarHtml(dir) {
  const saida = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) saida.push(...(await listarHtml(p)));
    else if (e.name.endsWith('.html')) saida.push(p);
  }
  return saida;
}

const env = lerEnv();
const producao = env.PUBLIC_INDEXAVEL === 'true';

if (!existsSync(DIST)) {
  console.error('✖ Pasta dist/ não encontrada. Rode "npm run build" antes.');
  process.exit(1);
}

const problemas = [];
for (const arquivo of await listarHtml(DIST)) {
  const html = await readFile(arquivo, 'utf8');
  for (const m of MARCADORES) {
    const n = html.split(m).length - 1;
    if (n) problemas.push(`${arquivo}: "${m}" aparece ${n}x`);
  }
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) problemas.push(`${arquivo}: ${h1} elementos <h1> (esperado: 1)`);
  if (!/<title>[^<]+<\/title>/.test(html)) problemas.push(`${arquivo}: sem <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) problemas.push(`${arquivo}: sem meta description`);
  if (!arquivo.endsWith('404.html') && !/<link rel="canonical"/.test(html)) problemas.push(`${arquivo}: sem canonical`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch { problemas.push(`${arquivo}: JSON-LD inválido`); }
  }
  if (/<script(?![^>]*application\/ld\+json)[^>]*>[^<]+<\/script>/.test(html)) {
    problemas.push(`${arquivo}: script inline encontrado (bloqueado pela CSP "script-src 'self'")`);
  }
  if (/\sstyle="/.test(html)) {
    problemas.push(`${arquivo}: atributo style inline (bloqueado pela CSP "style-src 'self'")`);
  }
}

if (producao && !/^https:\/\//.test(env.PUBLIC_SITE_URL ?? '')) {
  problemas.push('PUBLIC_SITE_URL precisa começar com https:// em produção');
}

if (!problemas.length) {
  console.log(`✔ Nenhuma pendência encontrada (${producao ? 'produção' : 'homologação'}).`);
  process.exit(0);
}

const simbolo = producao ? '✖' : '⚠';
console.log(`${simbolo} ${problemas.length} pendência(s) encontrada(s):`);
for (const p of problemas) console.log(`  - ${p}`);
if (producao) {
  console.error('\nBuild de PRODUÇÃO bloqueado: resolva as pendências acima antes de publicar.');
  process.exit(1);
}
console.log('\n(Homologação: apenas aviso. Com PUBLIC_INDEXAVEL=true este comando falha.)');
