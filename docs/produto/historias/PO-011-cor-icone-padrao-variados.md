# PO-011 – Cor e ícone padrão variados na criação

- **Fase:** 1 (MVP 1.0) · **Prioridade:** Could · **Esforço:** P · **Status:** pronto para análise (2026-11-05)
- **Regras:** D-008 + D-026 ("Regras vigentes revisadas" em [decisoes.md](../decisoes.md)); interpretação do PO em D-PO-04. Ícones do pacote `lucide-react-native` em versão exata (D-032); nome com até 40 caracteres (D-033).
- **Depende de:** PO-003.
- **Plano de design:** [PO-007-012](../../design/planos/PO-007-012-mvp-regras-revisadas.md) (UX-B, junto com PO-009).

## História
Como **pessoa que não quer decidir na hora de criar**, quero **que cada lista nova já venha com uma cor e um ícone diferentes**, para **reconhecer as listas sem ter de escolher**.

## Problema que resolve
Hoje toda lista nova vem como Azul + Carrinho. Quem não escolhe fica com todas as listas iguais, o que anula o reconhecimento visual (parecer de UX §4).

## Respostas de produto (fechadas nesta história)
- **Cor e ícone são independentes:** a escolha da cor não depende do ícone, e vice-versa.
- **Ordem fixa:** cores na ordem Azul, Verde, Laranja, Roxo, Rosa; ícones na ordem carrinho, maleta, avião, livro, casa, coração, haltere, estudos, remédio, presente (a do CLAUDE.md).
- **O que conta como "em uso":** a cor (ou o ícone) de **alguma lista que existe no aparelho no momento da criação**, não importa se foi escolhida pela pessoa ou pré-selecionada. Não existe apagar lista no MVP hoje; se a PO-029 entrar, a cor e o ícone de uma lista apagada voltam a ficar livres (e uma lista restaurada pelo desfazer volta a contar).
- **Regra exata da pré-seleção (D-PO-04):** pré-seleciona a **primeira cor da ordem fixa usada pelo menor número de listas**; o mesmo para o ícone. Com nenhuma lista usando uma cor, é a primeira não usada; quando todas estão em uso, o ciclo recomeça pela primeira (Azul, carrinho). É determinística e cobre o "ciclo recomeça" da D-026 sem guardar histórico.
  - Exemplos: sem listas → Azul + carrinho. Listas Azul e Verde → Laranja. Cinco listas, uma de cada cor → Azul. Seis listas (Azul ×2, as outras ×1) → Verde.

## Critérios de aceite
1. Ao abrir "Nova lista", uma cor e um ícone já estão selecionados, conforme a regra acima, calculada sobre as listas existentes naquele momento.
2. Os casos de exemplo acima produzem exatamente o resultado indicado (verificável com dados de teste).
3. A pessoa pode trocar a cor e o ícone antes de criar; a troca vale só para a lista que está sendo criada.
4. Só o nome é obrigatório: com nome preenchido, "Criar" funciona sem tocar em cor nem ícone. Nome vazio ou só espaços não cria lista (como hoje).
4a. O campo do nome aceita no máximo 40 caracteres; a partir de 30 aparece um contador (texto do `ux-writer`); o 41º caractere não entra (D-033).
4b. Os 10 ícones de lista são os da versão do `lucide-react-native` fixada no projeto (D-032), iguais aos do protótipo e de `assets/icons/`.
5. A pré-seleção é perceptível como escolha que pode ser trocada (forma definida na UX-B) e o leitor de tela anuncia a cor e o ícone selecionados.
6. Cor e ícone são sempre grátis (D-026).
7. Depois de criar, o app entra direto na lista (D-009).

## Fora de escopo
- Cores ou ícones novos, cor personalizada, ícone neutro (Q14 opção c, descartada).
- Sugerir cor ou ícone pelo nome da lista ("Farmácia" → remédio). Pode virar ideia depois da F2 (T1).
- Mudar cor e ícone de uma lista existente (PO-028).

## Encaminhamento
1. `lider-design`: plano PO-007-012 (UX-B, protótipo, revisão). A T1 da F2 observa a hesitação na escolha.
2. `tech-lead` → `dev-banco-dados` (consulta de uso de cor e ícone) → `dev-react-native` → `tech-lead` (revisão) → `qa-mobile` (casos de exemplo) → `product-owner` (aceite).

## Documentos gerados
- (a preencher)

## Resultado do aceite
- (pendente)
