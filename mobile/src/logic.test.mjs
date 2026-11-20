import test from 'node:test';
import assert from 'node:assert/strict';
import { contagem, preselect, fitName, cleanText, plural, prazoLixeira, trashExpired, itensTexto, COLOR_IDS, ICON_IDS } from './logic.ts';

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

const at = (y, m, d) => new Date(y, m - 1, d, 10).getTime();
test('prazo da lixeira: apagada + 30 dias', () => {
  const apagada = at(2026, 11, 16);
  assert.deepEqual(prazoLixeira(apagada, at(2026, 11, 18)), { curto: 'até 16 de dez.', extenso: '16 de dezembro' });
  assert.deepEqual(prazoLixeira(apagada, at(2026, 12, 16)), { curto: 'até hoje', extenso: 'hoje' });
  assert.deepEqual(prazoLixeira(at(2026, 12, 6), at(2026, 12, 7)), { curto: 'até 5 jan. 2027', extenso: '5 de janeiro de 2027' });
});
test('lixeira apaga de vez só depois do último dia', () => {
  const apagada = at(2026, 11, 16);
  assert.equal(trashExpired(apagada, at(2026, 12, 16)), false);
  assert.equal(trashExpired(apagada, at(2026, 12, 17)), true);
});
test('itens no cartão da lixeira', () => {
  assert.equal(itensTexto(0), 'Sem itens');
  assert.equal(itensTexto(1), '1 item');
  assert.equal(itensTexto(3), '3 itens');
});
