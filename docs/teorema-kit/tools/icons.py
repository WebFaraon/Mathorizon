#!/usr/bin/env python3
"""Generator de iconite ilustrate in limbajul bufnitei (kit portabil Teorema).
Fiecare forma are o muchie solida mai inchisa dedesubt (functiile sh si st). Se ruleaza: python3 tools/icons.py"""
import os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'images', 'custom')
V1, V2, V3, VL, LAV, VE = '#3F236E', '#5B2FB3', '#7C58D1', '#B49AE8', '#CFC4E8', '#2C1952'
LIME, LIMEE = '#7BB403', '#4F7A00'
GOLD, GOLDE = '#FFD23F', '#C98600'
ORG, ORGE = '#FF8A12', '#C9520A'
WH, WHE = '#F1ECFA', '#B7A9DA'

def fill(el, color):
    return el.replace('/>', ' fill="%s"/>' % color, 1)

def sh(el, face, edge, dy=3):
    """a shape with its solid edge underneath"""
    return '<g transform="translate(0 %d)">%s</g>%s' % (dy, fill(el, edge), fill(el, face))

def st(d, face, edge, w=6, dy=3):
    """a thick rounded stroke with its edge"""
    one = lambda c: '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"/>' % (d, c, w)
    return '<g transform="translate(0 %d)">%s</g>%s' % (dy, one(edge), one(face))

def spark(x, y, c, s=1):
    return '<path d="M%g %gl%g %g %g %g %g %g %g %g-%g-%g-%g-%gZ" fill="%s"/>' % (x, y - 4*s, 1.1*s, 2.9*s, 2.9*s, 1.1*s, -2.9*s, 1.1*s, -1.1*s, 2.9*s, 1.1*s, 2.9*s, 2.9*s, 1.1*s, c) if False else \
        '<path d="M%g %g l%g %g %g %g %g %g %g %g %g %g %g %g %g %g Z" fill="%s"/>' % (
            x, y - 4*s, 1.1*s, 2.9*s, 2.9*s, 1.1*s, -2.9*s, 1.1*s, -1.1*s, 2.9*s, -1.1*s, -2.9*s, -2.9*s, -1.1*s, 2.9*s, -1.1*s, c)

def svg(body):
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">\n%s\n</svg>\n' % body


# ---- Exemple: copiaza o iconita de mai jos si schimba-i formele si culorile. ----
I = {}
I['exemplu-carte'] = svg(
    sh('<rect x="10" y="12" width="44" height="42" rx="8"/>', WH, WHE) +
    fill('<rect x="10" y="12" width="44" height="12" rx="6"/>', V2) +
    fill('<rect x="18" y="32" width="28" height="4" rx="2"/>', LAV) +
    fill('<rect x="18" y="41" width="18" height="4" rx="2"/>', LAV) +
    sh('<circle cx="48" cy="46" r="9"/>', LIME, LIMEE) +
    '<path d="M44 46l3 3 6-7" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' +
    spark(52, 10, GOLD))
I['exemplu-trofeu'] = svg(
    sh('<path d="M18 10h28v14a14 14 0 0 1-28 0Z"/>', GOLD, GOLDE) +
    sh('<rect x="27" y="38" width="10" height="9" rx="2"/>', GOLD, GOLDE) +
    sh('<rect x="18" y="47" width="28" height="8" rx="3"/>', V2, VE) +
    spark(50, 12, LAV))

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for name, body in I.items():
        with open(os.path.join(OUT, name + '.svg'), 'w', encoding='utf-8') as f:
            f.write(body)
        print('scris', name + '.svg')
