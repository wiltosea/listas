# Listas

Listas simples para quem se distrai fácil. App de listas no estilo *to-do*, com várias listas independentes, feito em React Native para Android (iPhone depois).

> **Status:** em desenvolvimento. O app está implementado, mas ainda não foi validado em aparelho. Não há versão publicada em loja. O nome "Listas" é provisório.

## Funcionalidades

- **Várias listas**, cada uma com nome, cor e ícone. O Início mostra quantos itens faltam em cada uma.
- **Modo foco:** dentro de uma lista, só ela fica acessível. A única saída é voltar ao início.
- **Adição rápida:** Enter adiciona o item e mantém o teclado aberto para o próximo.
- **Edição no lugar:** toque no texto para editar, ou deslize para editar e apagar.
- **Salvamento automático:** não existe botão "salvar".
- **Desfazer em vez de confirmar:** ações destrutivas podem ser desfeitas por alguns segundos.
- **Lixeira de listas:** listas apagadas podem ser restauradas por 30 dias.
- **Concluídos** em uma seção separada, que pode ser recolhida.
- **Senha opcional** de 4 a 6 números.

## Privacidade

O app funciona offline, sem conta, sem anúncios, sem analytics e sem SDKs de rastreamento. Os dados ficam no aparelho.

A senha do app apenas tranca a tela: **o banco de dados não é criptografado**. Não há recuperação de senha; reiniciar o app apaga tudo.

## Tecnologias

- [Expo](https://expo.dev) SDK 58 e [React Native](https://reactnative.dev) 0.88
- TypeScript
- SQLite (`expo-sqlite`)
- `expo-secure-store` para o hash da senha
- Ícones [Lucide](https://lucide.dev)
- `StyleSheet` do React Native com tokens próprios

## Como rodar

Requisitos:

- Node.js 22.18 ou mais recente na linha 22, ou 24.3 ou mais recente
- Um aparelho Android com Expo Go compatível com o SDK 58, ou um emulador Android
- Para iPhone: um Mac com Xcode (ainda não testado)

```bash
cd mobile
npm ci
npx expo start            # ou: npx expo start --android
```

## Verificação

Dentro de `mobile/`:

```bash
npm run check   # tipos (tsc) e testes das regras
```

Um teste só:

```bash
node --test --test-name-pattern="contagem" src/logic.test.mjs
```

## Gerar APK

O script `mobile/build-apk.sh` gera um APK `arm64-v8a` assinado. Ele foi escrito para o ambiente do autor e espera:

- JDK em `~/Android/jdk` e Android SDK em `~/Android/Sdk`
- chave de assinatura em `~/.config/listas/release.jks` (alias `listas`) e a senha em `~/.config/listas/senha.txt`

Ajuste esses caminhos para o seu ambiente. Nunca adicione a chave ou a senha ao repositório. O APK é salvo em `~/Listas.apk`.

Se for distribuir sua própria versão, troque também o identificador do pacote em `mobile/app.json`.

## Estrutura

```
mobile/       código do app
  App.tsx       troca de telas
  src/          telas, banco de dados, regras e estilos
prototipo/    protótipo navegável usado como referência
docs/         decisões de produto, interface e arquitetura
assets/       ícones SVG e a licença da Lucide
scripts/      utilitários de desenvolvimento
```

Documentos principais:

- [Visão do produto](docs/produto/visao.md)
- [Decisões](docs/produto/decisoes.md)
- [Interface](docs/ui/)
- [Arquitetura e ADRs](docs/tecnico/)

## Contribuindo

Relatos de problemas e sugestões são bem-vindos. Antes de enviar código:

1. Confira as [decisões de produto](docs/produto/decisoes.md); mudanças que as contrariem precisam ser discutidas antes.
2. Coloque regras novas em `mobile/src/logic.ts`, com teste em `mobile/src/logic.test.mjs`.
3. Rode `npm run check`.
4. Escreva os textos do app em português do Brasil, em tom curto e neutro.

Contribuições são recebidas sob a mesma licença do projeto.

## Licença

Copyright (C) 2026 Wilson Seabra

Este programa é software livre: você pode redistribuí-lo e/ou modificá-lo sob os termos da Licença Pública Geral GNU (GNU GPL), versão 3, publicada pela Free Software Foundation.

Ele é distribuído na esperança de ser útil, mas **sem nenhuma garantia**, nem mesmo a garantia implícita de comercialização ou de adequação a um fim específico. Veja o texto completo em [LICENSE](LICENSE).

### Componentes de terceiros

- Os ícones [Lucide](https://lucide.dev) são distribuídos sob a licença ISC, e os derivados do Feather sob a licença MIT. Veja [assets/icons/LICENSE](assets/icons/LICENSE).
- As dependências instaladas pelo npm mantêm suas próprias licenças.
