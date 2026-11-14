import test from 'node:test';
import assert from 'node:assert/strict';
import { contagem, preselect, fitName, cleanText, plural, COLOR_IDS, ICON_IDS } from './logic.ts';

test('contagem', () => {
  assert.equal(contagem(0, 0), 'Sem itens');
  assert.equal(contagem(0, 3), 'Tudo concluído');
  assert.equal(contagem(1, 3), '1 pendente');
  assert.equal(contagem(2, 3), '2 pendentes');
});
test('preselect escolhe a menos usada na ordem fixa', () => {
  assert.equal(preselect(COLOR_IDS, []), 'azul');
  assert.equal(preselect(COLOR_IDS, ['azul', 'verde', 'laranja', 'roxo']), 'rosa');
  assert.equal(preselect(COLOR_IDS, ['azul', 'verde', 'laranja', 'roxo', 'rosa', 'azul']), 'verde');
  assert.equal(preselect(ICON_IDS, ['maleta', 'aviao', 'carrinho', 'livro']), 'casa');
});
test('fitName corta em palavra inteira', () => {
  assert.equal(fitName('Leite', 10), 'Leite');
  assert.equal(fitName('Comprar leite desnatado', 15), 'Comprar leite');
  assert.equal(fitName('Abcdefghij', 4), 'Abcd');
});
test('cleanText e plural', () => {
  assert.equal(cleanText('  a \n b  '), 'a b');
  assert.equal(plural(1, 'item apagado', 'itens apagados'), '1 item apagado');
  assert.equal(plural(3, 'item apagado', 'itens apagados'), '3 itens apagados');
});
