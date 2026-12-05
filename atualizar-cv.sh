#!/bin/sh
# Copia os CVs do Projeto_curriculo (EN e PT) para o site e publica.
# Uso: sh atualizar-cv.sh
#      sh atualizar-cv.sh "/caminho/cv-en.pdf" "/caminho/cv-pt.pdf"   (outros arquivos)
set -e
cd "$(dirname "$0")"
EN="${1:-$HOME/claude/Projeto_curriculo/Monike_Pereira_CV_EN.pdf}"
PT="${2:-$HOME/claude/Projeto_curriculo/Monike_Pereira_CV_PT.pdf}"
[ -f "$EN" ] || { echo "Arquivo não encontrado: $EN"; exit 1; }
[ -f "$PT" ] || { echo "Arquivo não encontrado: $PT"; exit 1; }
cp "$EN" cv/Monike-Pereira-CV.pdf
cp "$PT" cv/Monike-Pereira-CV-PT.pdf
chmod 644 cv/*.pdf
git add cv/Monike-Pereira-CV.pdf cv/Monike-Pereira-CV-PT.pdf
git commit -m "Update CV" || { echo "Os CVs do site já são iguais aos do Projeto_curriculo."; exit 0; }
git push
echo "Pronto. Em cerca de 1 minuto os CVs novos estarão no site."
