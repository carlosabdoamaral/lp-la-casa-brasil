"""Reduz as fontes servidas pelo site. Rodar localmente quando trocar de fonte:

    python scripts/fontes.py

Precisa de fonttools e brotli (pip install fonttools brotli). Não roda no CI:
o resultado fica versionado em public/fonts/.

- Fraunces: o site usa sempre SOFT=100, então o eixo SOFT é fixado nesse valor
  (visual idêntico). Ficam os eixos wght, opsz e WONK.
- Fraunces e Caveat: só os caracteres de espanhol e português (Latin-1 e pontuação).
"""
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

FONTSOURCE = 'node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2'
CAVEAT = 'node_modules/@fontsource/caveat/files/caveat-latin-600-normal.woff2'
UNICODES = (
    list(range(0x20, 0x7F)) + list(range(0xA0, 0x100))
    + [0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x2192, 0x2197, 0x2190]
)


# Caveat só aparece em frases curtas escritas à mão: letras de es e pt bastam
MAO = list(range(0x20, 0x7F)) + [ord(c) for c in 'áéíóúâêôãõçñüàÁÉÍÓÚÂÊÔÃÕÇÑÜÀ¡¿·']


def reduz(fonte, saida, unicodes=UNICODES):
    opcoes = subset.Options()
    opcoes.flavor = 'woff2'
    opcoes.layout_features = ['*']
    opcoes.name_IDs = ['*']
    opcoes.notdef_outline = True
    sub = subset.Subsetter(opcoes)
    sub.populate(unicodes=unicodes)
    sub.subset(fonte)
    fonte.flavor = 'woff2'
    fonte.save(saida)


fraunces = instancer.instantiateVariableFont(TTFont(FONTSOURCE), {'SOFT': 100})
reduz(fraunces, 'public/fonts/fraunces-latin-full-normal.woff2')
reduz(TTFont(CAVEAT), 'public/fonts/caveat-latin-600-normal.woff2', MAO)
print('ok fontes')
