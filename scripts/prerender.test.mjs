import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { verifyPrerenderedHtml } from './verify-prerender.mjs';

const sections = ['inicio','sobre','servicos','para-quem','como-funciona','perguntas','pedir-analise','privacidade'];
const services = ['faturas','contratos','consumo','comparacao'];
// A synthetic fixture tests the guard itself, not Angular's actual rendering.
const fixture = '<se-root ngh="0"><h1>A sua energia</h1>' + sections.map(id => `<section id="${id}"></section>`).join('') + services.map(id => `<div id="service-detail-${id}"></div>`).join('') + Array.from({length:5}, (_,i) => `<button id="faq-q-${i}"></button><div id="faq-a-${i}"></div>`).join('') + '<p>O que é necessário para pedir uma análise?</p><p>Pode começar por enviar os seus dados de contacto</p><form></form><footer></footer></se-root>';

test('build guard accepts a complete hydration-ready HTML fixture', () => {
  assert.doesNotThrow(() => verifyPrerenderedHtml(fixture));
});
test('build guard rejects the empty CSR shell', () => {
  assert.throws(() => verifyPrerenderedHtml('<se-root></se-root>'), /hydration marker/);
});
test('build guard rejects a missing FAQ or section', () => {
  assert.throws(() => verifyPrerenderedHtml(fixture.replace('id="faq-a-4"','')), /Missing FAQ answer: 4/);
  assert.throws(() => verifyPrerenderedHtml(fixture.replace('id="servicos"','')), /Missing section: servicos/);
});
test('production config uses SSG without modifying the development builder', () => {
  const config = JSON.parse(readFileSync('angular.json', 'utf8')).projects['skyenergy-site'].architect.build;
  assert.equal(config.configurations.production.outputMode, 'static');
  assert.equal(config.configurations.production.server, 'src/main.server.ts');
  assert.equal(config.configurations.development.server, undefined);
  assert.match(readFileSync('netlify.toml','utf8'), /publish = "dist\/skyenergy-site\/browser"/);
});
