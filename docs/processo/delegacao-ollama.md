# Delegação de tarefas ao Ollama (modelo local)

A sessão principal **pode delegar ao Ollama** as partes mecânicas do trabalho, **quebrando as tarefas o máximo possível**. O objetivo é economizar uso do Claude sem perder qualidade: o modelo local faz o volume, a sessão principal faz o julgamento.

## Como chamar

```bash
scripts/ollama.sh "tarefa curta e específica"
cat arquivo.md | scripts/ollama.sh "Liste os 5 pontos principais do texto"
scripts/ollama.sh -j "Classifique ... Responda em JSON: {\"categoria\": ..., \"motivo\": ...}"
scripts/ollama.sh -m qwen3-coder:30b "Escreva um teste Jest para ..."
```

## Modelos

| Modelo | Uso |
|---|---|
| `qwen3:8b` (padrão) | Texto em pt-BR: resumo, extração, classificação, rascunho, reescrita, tradução |
| `qwen3-coder:30b` | Código: rascunho de testes, boilerplate, explicar trechos, converter formatos. Mais lento (não cabe inteiro na GPU) |
| `nomic-embed-text` | Embeddings para agrupar ou buscar textos parecidos (via API `/api/embeddings`) |

Não use os outros modelos instalados (sem ajuste de segurança ou fracos em pt-BR).

## Como quebrar as tarefas

- **Uma ação por chamada:** "resuma", "extraia", "classifique", "reescreva". Nunca "analise tudo e recomende".
- **Entrada pequena:** até ~2 páginas por chamada. Texto grande → divida em partes, uma chamada por parte, e junte você mesmo.
- **Saída com formato fixo:** lista, tabela ou JSON (`-j`), para facilitar conferir e juntar.
- **Instrução completa em cada chamada:** o modelo não lembra das chamadas anteriores.
- Rode chamadas independentes em sequência rápida ou em lote (um laço no shell), não uma a uma pensando entre elas.

## O que delegar

- Resumir páginas, artigos, avaliações de lojas e documentos longos (por partes).
- Extrair dados para tabelas (preços, funcionalidades, datas) a partir de texto já coletado.
- Classificar e agrupar itens (comentários, achados, bugs, ideias).
- Primeiros rascunhos e variações de texto (a sessão principal escolhe e ajusta).
- Rascunhos de testes, boilerplate, conversões de formato e explicações de código.
- Revisão mecânica: ortografia, padronização de termos do glossário, listas de verificação.
- Triagem de saídas de ferramentas (ex.: resumir `npm audit` ou logs) antes da análise.

## Ferramenta exata antes do Ollama

Quando a tarefa puder ser feita por uma ferramenta exata, use a ferramenta, não o Ollama. Isso vale principalmente para **extrair dados de código ou de arquivos estruturados** (cores, seletores, linhas, versões, listas de um JSON): use `grep`, `sed`, `jq` ou um script. Nas primeiras rodadas, o `qwen3:8b` errou nesse tipo de tarefa: omitiu ocorrências, trocou números de linha, inventou valores e duplicou elementos.

O que funcionou bem: revisão ortográfica, resumo de texto corrido e extração literal curta de **prosa** (ex.: listar as perguntas de uma seção). Classificação de avaliações teve ~60% de erro: só delegue com amostra conferida antes.

Se a chamada passar do tempo, divida a entrada em partes menores.

## O que NUNCA delegar

- Decisões, pareceres, priorização, aprovações e aceites.
- Conclusões de segurança, privacidade ou conformidade legal (o modelo local pode só organizar a entrada).
- Código final sem revisão linha a linha.
- Fatos sem fonte: o modelo local **não** é fonte. Fatos vêm da web ou de documentos, com link.
- Segredos (chaves, senhas, tokens) e dados pessoais reais: nunca envie, mesmo sendo local.

## Revisão obrigatória

Todo resultado do Ollama é **rascunho**. A sessão principal confere contra a fonte, corrige erros e só então usa. Se o resultado vier ruim duas vezes, quebre mais a tarefa ou faça você mesmo.

Se o Ollama não estiver rodando (`scripts/ollama.sh` retorna erro), siga sem ele e informe na resposta final.

## Registro

Na resposta final, a sessão principal informa em uma linha o que delegou ao Ollama (ex.: "Ollama: 12 resumos de avaliações e 1 tabela de preços, todos revisados").
