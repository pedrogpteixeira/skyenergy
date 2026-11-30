import assert from 'node:assert/strict';
import { readFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Fail closed if Angular produced only the client shell or incomplete HTML.
export function verifyPrerenderedHtml(html) {
  const root = html.match(/<se-root\b[^>]*>([\s\S]*?)<\/se-root>/i);
  assert.ok(root, 'Missing Angular root in the generated HTML.');
  assert.match(root[0], /<se-root\b[^>]*\bngh(?:\s*=|\s|>)/i, 'Missing Angular hydration marker.');
  const content = root[1];
  assert.match(content, /<h1\b[^>]*>[\s\S]*?<\/h1>/i, 'Missing prerendered H1.');
  for (const id of ['inicio','sobre','servicos','para-quem','como-funciona','perguntas','pedir-analise','privacidade']) {
    assert.match(content, new RegExp(`<section\\b[^>]*\\bid=["']${id}["']`, 'i'), `Missing section: ${id}`);
  }
  for (const id of ['faturas','contratos','consumo','comparacao']) {
    assert.match(content, new RegExp(`\\bid=["']service-detail-${id}["']`), `Missing service: ${id}`);
  }
  for (let i = 0; i < 5; i++) {
    assert.match(content, new RegExp(`\\bid=["']faq-q-${i}["']`), `Missing FAQ question: ${i}`);
    assert.match(content, new RegExp(`\\bid=["']faq-a-${i}["']`), `Missing FAQ answer: ${i}`);
  }
  assert.match(content, /<form\b[^>]*>/i, 'Missing prerendered contact form.');
  assert.match(content, /<footer\b[^>]*>/i, 'Missing prerendered footer.');
  assert.match(content, /A sua energia/, 'Missing hero copy.');
  assert.match(content, /O que é necessário para pedir uma análise\?/, 'Missing FAQ copy.');
  assert.match(content, /Pode começar por enviar os seus dados de contacto/, 'Missing FAQ answer copy.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const directory = resolve(process.env.SEO_OUTPUT_DIR || 'dist/skyenergy-site/browser');
  verifyPrerenderedHtml(readFileSync(resolve(directory, 'index.html'), 'utf8'));
  // No SPA fallback is used by this one-page site. Keep the CSR shell from becoming
  // a duplicate public page; the real 404 and legacy redirects remain unchanged.
  rmSync(resolve(directory, 'index.csr.html'), { force: true });
  console.log('Sky Energy: homepage prerendered, hydration marker and all sections verified.');
}
