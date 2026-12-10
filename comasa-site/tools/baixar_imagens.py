#!/usr/bin/env python3
"""Baixa as fotos dos modelos de https://www.vw.com.br/pt/carros.html para img/veiculos/.
Uso:  python tools/baixar_imagens.py            (baixa a página sozinho)
      python tools/baixar_imagens.py pagina.html (se a página vier vazia: salve-a no navegador
                                                  com Ctrl+S "Página da Web, completa" e passe o arquivo)"""
import re, sys, os, unicodedata, urllib.request, html
URL = "https://www.vw.com.br/pt/carros.html"
UA = {"User-Agent": "Mozilla/5.0", "Accept": "image/webp,image/*,*/*", "Referer": "https://www.vw.com.br/"}
ALIAS = {"tiguan-r-line": "tiguan", "a-tukan-esta-chegando": "tukan", "t-cross": "tcross", "id-4": "id4"}
DEST = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "img", "veiculos")
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()).strip("-")

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read()

src = open(sys.argv[1], encoding="utf-8", errors="ignore").read() if len(sys.argv) > 1 else get(URL).decode("utf-8", "ignore")
os.makedirs(DEST, exist_ok=True)
achou = {}
for tag in re.findall(r"<img[^>]+>", src, re.I):
    alt = re.search(r'alt="([^"]*)"', tag); s = re.search(r'(?:data-src|src)="(https://(?:media\.vw\.mediaservice\.avp\.tech|assets\.volkswagen\.com)[^"]+)"', tag)
    if alt and s and alt.group(1).strip():
        k = slug(alt.group(1)); achou.setdefault(ALIAS.get(k, k), html.unescape(s.group(1)))
if not achou:
    sys.exit("Nenhuma imagem encontrada. Salve a página pelo navegador (Ctrl+S, 'completa') e rode: python baixar_imagens.py pagina.html")
for nome, u in achou.items():
    try:
        open(os.path.join(DEST, nome + ".webp"), "wb").write(get(u)); print("ok  ", nome)
    except Exception as e:
        print("ERRO", nome, e)
print("\nPronto! Fotos em img/veiculos/")
