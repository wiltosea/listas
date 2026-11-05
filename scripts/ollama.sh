#!/usr/bin/env bash
# Envia uma tarefa pequena a um modelo local do Ollama e imprime só a resposta.
# Uso:
#   scripts/ollama.sh [-m modelo] [-s "instrução de sistema"] [-j] "tarefa"
#   echo "texto de entrada" | scripts/ollama.sh -s "Resuma em 3 tópicos" "Resuma o texto"
# -j pede resposta em JSON. Padrão: qwen3:8b, sem modo de raciocínio, temperatura 0.2.
# Regras de uso: docs/processo/delegacao-ollama.md
set -euo pipefail

modelo="${OLLAMA_MODELO:-qwen3:8b}"
sistema="Responda em português do Brasil, de forma direta, sem introdução nem comentários extras."
formato=""
while getopts "m:s:j" opt; do
  case "$opt" in
    m) modelo="$OPTARG" ;;
    s) sistema="$OPTARG" ;;
    j) formato="json" ;;
    *) echo "uso: $0 [-m modelo] [-s sistema] [-j] \"tarefa\"" >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))

tarefa="${1:-}"
entrada=""
if [ ! -t 0 ]; then entrada="$(cat)"; fi
if [ -z "$tarefa" ] && [ -z "$entrada" ]; then
  echo "erro: informe a tarefa (argumento) e/ou a entrada (stdin)" >&2; exit 2
fi

prompt="$tarefa"
if [ -n "$entrada" ]; then prompt="$tarefa

<entrada>
$entrada
</entrada>"; fi

MODELO="$modelo" SISTEMA="$sistema" FORMATO="$formato" PROMPT="$prompt" python3 -I - <<'PY'
import json, os, sys, urllib.request
corpo = {
    "model": os.environ["MODELO"],
    "system": os.environ["SISTEMA"],
    "prompt": os.environ["PROMPT"],
    "stream": False,
    "think": False,
    "options": {"temperature": 0.2, "num_ctx": 8192},
}
if os.environ["FORMATO"]:
    corpo["format"] = "json"
req = urllib.request.Request(
    "http://localhost:11434/api/generate",
    data=json.dumps(corpo).encode(),
    headers={"Content-Type": "application/json"},
)
try:
    with urllib.request.urlopen(req, timeout=300) as r:
        print(json.load(r)["response"].strip())
except Exception as e:
    print(f"erro ao chamar o Ollama ({os.environ['MODELO']}): {e}", file=sys.stderr)
    sys.exit(1)
PY
