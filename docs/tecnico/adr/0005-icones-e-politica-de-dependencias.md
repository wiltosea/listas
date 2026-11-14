# ADR 0005 – Versão do `lucide-react-native` e política de dependências

- **Status:** proposto (2026-11-05) · **Autor:** `tech-lead` · **Confirmação do usuário:** sim (D-032 citou a 1.69.0; aqui recomendo outra versão).
- **Relacionados:** D-032 (caminho A: pacote com versão exata), [assets.md](../../ui/frontend/assets.md) §1 a §3 e §6.

## Contexto
O usuário escolheu o caminho A (D-032): `lucide-react-native` com versão **exata**. A versão citada, **1.69.0, foi publicada hoje (2026-11-05)**. A pergunta: fixar uma versão de um dia é aceitável do ponto de vista de cadeia de suprimentos?

Fatos levantados (registro npm e pacotes baixados em 2026-11-05):
- A Lucide publica **quase todo dia útil** (1.56.0 em 13/10 … 1.69.0 em 05/11: 14 versões em 23 dias), em geral para acrescentar ícones novos.
- O pacote tem **zero dependências** (só *peers*: `react`, `react-native`, `react-native-svg` ^12–^15) e **atestado de proveniência** (SLSA) nas versões 1.62.0 e 1.69.0.
- Comparei a **1.62.0** (publicada em **2026-10-27**, 9 dias atrás) com a 1.69.0, sem o cabeçalho de licença: os **18 ícones que usamos** (10 de lista + `chevron-left`, `chevron-right`, `chevron-down`, `plus`, `check`, `lock`, `pencil`, `trash`) têm **desenho idêntico**; o `createLucideIcon.js` (o código que roda) é idêntico; o `LICENSE` (ISC + trecho MIT do Feather) é idêntico. O `lucide-static` 1.62.0 também existe (para o protótipo e `assets/icons/`).

## Risco de fixar uma versão de um dia
Os ataques recentes ao npm (contas de mantenedores sequestradas publicando versões maliciosas) costumam ser **detectados e retirados em horas ou poucos dias**. Uma versão recém-publicada ainda não passou por essa "janela de quarentena". A proveniência ajuda (prova que saiu do CI do repositório), mas não protege se o próprio repositório ou o CI forem comprometidos. Para um pacote sem dependências o risco é baixo, mas **não há nenhum ganho** em usar a 1.69.0: os desenhos que usamos são os mesmos.

## Opções
1. Fixar **1.69.0** (a do dia).
2. Fixar **1.62.0** (a mais nova com ≥ 7 dias; mesmos desenhos e mesmo código).
3. Faixa (`^1.62.0`) com *lockfile*.

## Decisão (recomendação)
**Opção 2: `lucide-react-native@1.62.0` exata** (e `lucide-static@1.62.0` no protótipo e em `assets/icons/`). Para o design e para o usuário, nada muda: os 18 ícones são idênticos aos da 1.69.0 que o `design-ops` avaliou. O CLAUDE.md passa a citar "Lucide 1.62.0" (proposta para a sessão principal).

### Política de dependências (vale para todo o projeto)
1. **Versões exatas** (`.npmrc` com `save-exact=true`) e `package-lock.json` versionado; instalar com `npm ci` no Mac e na CI.
2. **Quarentena de 7 dias:** só adotar versões publicadas há ≥ 7 dias, salvo correção de segurança urgente (registrar no ADR da atualização). Exceção: os pacotes que o `npx expo install` escolhe para o SDK (curados e testados pelo Expo para aquela versão do SDK).
3. **Preferir pacotes com proveniência** e poucas dependências; depois de instalar, rodar `npm audit signatures` e `npm audit`.
4. **Toda dependência nova passa pelo `tech-lead`** (ADR curto) e é verificada contra o requisito "sem SDK de terceiros que envie dados" (busca por rede/telemetria; confirmação do `seguranca-privacidade` antes do lançamento).
5. **Atualizar ícones só quando for preciso** (ícone novo ou correção), nunca automaticamente; ao atualizar, repetir a comparação de desenhos dos ícones usados.

## Consequências
- (+) Mesmo resultado visual, sem pegar uma versão que ninguém ainda "testou em produção".
- (+) Regra simples e repetível para as próximas dependências.
- (−) A tela "Sobre" (PO-004) copia o `LICENSE` da 1.62.0 (idêntico ao da 1.69.0): ISC + MIT do Feather.
- (−) Ponto de atenção: o Metro não remove código não usado em todos os casos; importar os ícones só por `src/icons/` e medir o tamanho do pacote no build de produção (`release-mobile`).

## Fontes (2026-11-05)
[Registro npm do lucide-react-native](https://registry.npmjs.org/lucide-react-native) (datas, *peers*, proveniência); tarballs [1.62.0](https://registry.npmjs.org/lucide-react-native/-/lucide-react-native-1.62.0.tgz) e [1.69.0](https://registry.npmjs.org/lucide-react-native/-/lucide-react-native-1.69.0.tgz) comparados com `diff` (ícones em `dist/cjs/icons/*.js`, `createLucideIcon.js`, `LICENSE`); [lucide-static](https://registry.npmjs.org/lucide-static) (1.62.0 existe).
