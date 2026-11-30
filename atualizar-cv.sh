#!/bin/sh
# Troca o CV do site pelo PDF que você indicar e publica.
# Uso: sh atualizar-cv.sh "/caminho/do/novo-cv.pdf"
set -e
cd "$(dirname "$0")"
[ -f "$1" ] || { echo "Arquivo não encontrado: $1"; exit 1; }
cp "$1" cv/Monike-Pereira-CV.pdf
git add cv/Monike-Pereira-CV.pdf
git commit -m "Update CV"
git push
echo "Pronto. Em cerca de 1 minuto o CV novo estará no site."
