#!/usr/bin/env python3
"""Genereaza iconitele ilustrate ale consolei de administrare (assets/images/admin/<id>.svg), in limbajul bufnitei:
fiecare forma are o muchie solida mai inchisa dedesubt. Se ruleaza din radacina proiectului: python3 scripts/make-admin-icons.py"""
import os
OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'images', 'admin')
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

I = {}
I['acasa'] = svg(
    sh('<rect x="12" y="28" width="40" height="27" rx="6"/>', WH, WHE) +
    sh('<path d="M8 31L32 9L56 31Z" stroke-linejoin="round" stroke-width="5" stroke="%s"/>' % ORG, ORG, ORGE).replace('stroke="%s"' % ORG, 'stroke="%s"' % ORG) +
    fill('<rect x="42" y="13" width="7" height="12" rx="2"/>', V1) +
    fill('<rect x="26" y="39" width="12" height="16" rx="3"/>', V2) +
    fill('<rect x="16" y="35" width="8" height="8" rx="2"/>', GOLD) +
    fill('<circle cx="35" cy="47" r="1.4"/>', GOLD) + spark(55, 9, VL))
I['orar'] = svg(
    fill('<rect x="18" y="5" width="5" height="12" rx="2.5"/>', V1) + fill('<rect x="41" y="5" width="5" height="12" rx="2.5"/>', V1) +
    sh('<rect x="7" y="10" width="50" height="46" rx="9"/>', WH, WHE) +
    fill('<path d="M7 19a9 9 0 0 1 9-9h32a9 9 0 0 1 9 9v6H7Z"/>', V2) +
    fill('<rect x="18" y="5" width="5" height="12" rx="2.5"/>', V1) + fill('<rect x="41" y="5" width="5" height="12" rx="2.5"/>', V1) +
    ''.join(fill('<rect x="%d" y="%d" width="9" height="6" rx="2"/>' % (x, y), c) for (x, y, c) in [
        (13, 30, LAV), (27, 30, LAV), (41, 30, LIME), (13, 39, LAV), (27, 39, GOLD), (41, 39, LAV), (13, 47, LIME), (27, 47, LAV), (41, 47, LAV)]))
I['elevi'] = svg(
    sh('<circle cx="41" cy="21" r="8.5"/>', GOLD, GOLDE) + sh('<path d="M25 56Q25 38 41 38Q57 38 57 56Z"/>', LIME, LIMEE) +
    sh('<circle cx="23" cy="26" r="9.5"/>', GOLD, GOLDE) + sh('<path d="M5 58Q5 40 23 40Q41 40 41 58Z"/>', V2, VE) +
    spark(55, 8, VL))
I['inscriere'] = svg(
    sh('<circle cx="26" cy="22" r="10"/>', GOLD, GOLDE) + sh('<path d="M5 57Q5 38 26 38Q47 38 47 57Z"/>', V2, VE) +
    sh('<circle cx="47" cy="44" r="12"/>', LIME, LIMEE) +
    '<path d="M47 38v12M41 44h12" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' + spark(10, 8, VL))
I['starturi'] = svg(
    sh('<path d="M24 36L12 47V54L24 48Z"/>', V2, VE) + sh('<path d="M40 36L52 47V54L40 48Z"/>', V2, VE) +
    fill('<path d="M26 45Q32 63 38 45Z"/>', GOLD) + fill('<path d="M29 45Q32 56 35 45Z"/>', ORG) +
    sh('<path d="M32 4C43 13 45 30 41 44H23C19 30 21 13 32 4Z"/>', WH, WHE) +
    fill('<path d="M32 4C37 8 40 13 42 19H22C24 13 27 8 32 4Z"/>', ORG) +
    sh('<circle cx="32" cy="29" r="6.5"/>', V2, VE) + fill('<circle cx="30" cy="27" r="2"/>', VL) + spark(55, 12, LAV))
I['schimbari'] = svg(
    fill('<rect x="15" y="6" width="5" height="11" rx="2.5"/>', V1) + fill('<rect x="33" y="6" width="5" height="11" rx="2.5"/>', V1) +
    sh('<rect x="7" y="11" width="42" height="42" rx="9"/>', WH, WHE) +
    fill('<path d="M7 20a9 9 0 0 1 9-9h24a9 9 0 0 1 9 9v5H7Z"/>', V2) +
    fill('<rect x="15" y="6" width="5" height="11" rx="2.5"/>', V1) + fill('<rect x="33" y="6" width="5" height="11" rx="2.5"/>', V1) +
    fill('<rect x="13" y="31" width="8" height="6" rx="2"/>', LAV) + fill('<rect x="25" y="31" width="8" height="6" rx="2"/>', LAV) + fill('<rect x="13" y="41" width="8" height="6" rx="2"/>', GOLD) +
    sh('<circle cx="46" cy="45" r="14"/>', ORG, ORGE) +
    '<path d="M39 42h14M49 38l4 4-4 4M53 49H39M43 45l-4 4 4 4" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>')
I['repartizare'] = svg(
    sh('<rect x="11" y="7" width="42" height="49" rx="7"/>', ORG, ORGE) +
    fill('<rect x="16" y="12" width="32" height="44" rx="3"/>', V2) +
    fill('<rect x="21" y="17" width="22" height="12" rx="2.5"/>', V3) + fill('<rect x="21" y="33" width="22" height="10" rx="2.5"/>', V3) +
    sh('<circle cx="42" cy="46" r="3.4"/>', GOLD, GOLDE, 2) + spark(56, 10, LAV))
I['inlocuiri'] = svg(
    sh('<rect x="5" y="8" width="25" height="25" rx="8"/>', V2, VE) + sh('<rect x="34" y="31" width="25" height="25" rx="8"/>', LIME, LIMEE) +
    fill('<circle cx="17.5" cy="20.5" r="4.2"/>', GOLD) + fill('<circle cx="46.5" cy="43.5" r="4.2"/>', '#fff') +
    st('M35 16H47Q52 16 52 21V25', ORG, ORGE, 4.4, 2) + sh('<path d="M46 24L52 33L58 24Z" stroke-linejoin="round" stroke-width="2" stroke="%s"/>' % ORG, ORG, ORGE, 2) +
    st('M29 48H17Q12 48 12 43V39', GOLD, GOLDE, 4.4, 2) + sh('<path d="M6 40L12 31L18 40Z" stroke-linejoin="round" stroke-width="2" stroke="%s"/>' % GOLD, GOLD, GOLDE, 2))
I['receptie'] = svg(
    sh('<rect x="18" y="52" width="28" height="6" rx="3"/>', GOLD, GOLDE, 2) + fill('<rect x="27" y="45" width="10" height="9"/>', LAV) +
    sh('<rect x="5" y="8" width="54" height="40" rx="8"/>', V1, VE) +
    fill('<rect x="10" y="13" width="44" height="30" rx="4"/>', V2) +
    fill('<path d="M10 24h44v-7a4 4 0 0 0-4-4H14a4 4 0 0 0-4 4Z"/>', V3) +
    sh('<path d="M28 21L28 36L41 28.5Z" stroke-linejoin="round" stroke-width="3" stroke="%s"/>' % LIME, LIME, LIMEE, 2) + spark(56, 6, VL))
I['disponibilitate'] = svg(
    sh('<circle cx="32" cy="32" r="25"/>', V2, VE) + fill('<circle cx="32" cy="32" r="19.5"/>', WH) +
    fill('<rect x="30" y="15" width="4" height="5" rx="2"/>', LIME) + fill('<rect x="30" y="44" width="4" height="5" rx="2"/>', LAV) +
    fill('<rect x="15" y="30" width="5" height="4" rx="2"/>', LAV) + fill('<rect x="44" y="30" width="5" height="4" rx="2"/>', LAV) +
    '<path d="M32 32V20M32 32L41 38" stroke="%s" stroke-width="4.2" stroke-linecap="round"/>' % V1 + fill('<circle cx="32" cy="32" r="3.6"/>', GOLD) + spark(56, 8, LAV))
I['analitica'] = svg(
    sh('<rect x="6" y="7" width="52" height="50" rx="9"/>', WH, WHE) +
    sh('<rect x="14" y="33" width="9" height="17" rx="2.5"/>', VL, V3, 2) + sh('<rect x="27.5" y="23" width="9" height="27" rx="2.5"/>', LIME, LIMEE, 2) + sh('<rect x="41" y="14" width="9" height="36" rx="2.5"/>', GOLD, GOLDE, 2) +
    fill('<rect x="12" y="51" width="40" height="2.5" rx="1.2"/>', LAV))
I['calculator'] = svg(
    sh('<rect x="11" y="5" width="42" height="54" rx="9"/>', V2, VE) +
    fill('<rect x="16" y="11" width="32" height="14" rx="4"/>', '#DDF3A6') + '<path d="M22 20h6M36 17l3 6M39 17l-3 6" stroke="%s" stroke-width="2.4" stroke-linecap="round"/>' % V1 +
    ''.join(fill('<rect x="%d" y="%d" width="8" height="7" rx="2.4"/>' % (x, y), c) for (x, y, c) in [
        (17, 30, LAV), (28, 30, LAV), (39, 30, LAV), (17, 39, LAV), (28, 39, LAV), (39, 39, LAV), (17, 48, LAV), (28, 48, GOLD), (39, 48, LIME)]))
I['profesori'] = svg(
    fill('<rect x="25" y="4" width="14" height="8" rx="4"/>', V1) +
    sh('<rect x="5" y="9" width="54" height="45" rx="9"/>', WH, WHE) + fill('<rect x="25" y="4" width="14" height="8" rx="4"/>', V1) + fill('<circle cx="32" cy="8" r="1.6"/>', GOLD) +
    sh('<circle cx="21" cy="29" r="6.5"/>', GOLD, GOLDE, 2) + fill('<path d="M10 49Q10 38 21 38Q32 38 32 49Z"/>', V2) +
    fill('<rect x="37" y="24" width="15" height="4.5" rx="2.2"/>', VL) + fill('<rect x="37" y="33" width="15" height="4.5" rx="2.2"/>', LAV) + fill('<rect x="37" y="42" width="9" height="4.5" rx="2.2"/>', LIME))
I['sincronizare'] = svg(
    st('M13.2 25.2A20 20 0 0 1 49.3 22', LIME, LIMEE, 6.5) + sh('<path d="M52.8 29L56.5 17.5L42.5 25.5Z" stroke-linejoin="round" stroke-width="3" stroke="%s"/>' % LIME, LIME, LIMEE) +
    st('M50.8 38.8A20 20 0 0 1 14.7 42', V2, VE, 6.5) + sh('<path d="M11.2 34L7.5 46.5L21.5 38.5Z" stroke-linejoin="round" stroke-width="3" stroke="%s"/>' % V2, V2, VE) +
    spark(55, 52, VL))
I['culegeri'] = svg(
    sh('<rect x="8" y="41" width="48" height="15" rx="5"/>', V2, VE, 2) + fill('<rect x="14" y="46" width="14" height="3.5" rx="1.7"/>', WH) + fill('<rect x="45" y="44" width="4" height="9" rx="2"/>', GOLD) +
    sh('<rect x="12" y="25" width="44" height="14" rx="5"/>', ORG, ORGE, 2) + fill('<rect x="18" y="30" width="12" height="3.5" rx="1.7"/>', WH) + fill('<rect x="47" y="28" width="4" height="8" rx="2"/>', V1) +
    sh('<rect x="8" y="9" width="42" height="14" rx="5"/>', LIME, LIMEE, 2) + fill('<rect x="14" y="14" width="12" height="3.5" rx="1.7"/>', '#fff') + fill('<rect x="41" y="12" width="4" height="8" rx="2"/>', V1) +
    spark(57, 12, VL))
I['info'] = svg(
    sh('<circle cx="32" cy="32" r="25"/>', V2, VE) + fill('<path d="M13 24A21 21 0 0 1 32 11 21 21 0 0 1 51 24 40 18 0 0 0 13 24Z"/>', V3) +
    fill('<circle cx="32" cy="20.5" r="4"/>', GOLD) + '<rect x="28" y="28" width="8" height="20" rx="4" fill="#fff"/>' + spark(56, 8, LAV))

I['risc'] = svg(
    sh('<circle cx="28" cy="15" r="10"/>', GOLD, GOLDE, 2) + fill('<circle cx="28" cy="15" r="6" fill-opacity="0"/>', GOLDE) +
    '<path d="M28 6.8v16.4" fill="none" stroke="%s" stroke-width="2" stroke-linecap="round"/><path d="M31.3 11.2C31.3 8.4 24.8 8.4 24.8 12.1C24.8 15.6 31.3 14.4 31.3 17.9C31.3 21.6 24.8 21.6 24.8 18.7" fill="none" stroke="%s" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' % (GOLDE, GOLDE) +
    sh('<rect x="5" y="22" width="48" height="34" rx="9"/>', V2, VE) +
    fill('<path d="M5 31a9 9 0 0 1 9-9h30a9 9 0 0 1 9 9v2H5Z"/>', V3) +
        sh('<path d="M46 31L58 53H34Z" stroke-linejoin="round" stroke-width="5" stroke="%s"/>' % ORG, ORG, ORGE, 2) +
    '<path d="M46 37.5v5.5" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>' + fill('<circle cx="46" cy="50" r="2"/>', '#fff'))
I['incomplete'] = svg(
    sh('<circle cx="17" cy="20" r="8"/>', GOLD, GOLDE) + sh('<path d="M2 50Q2 33 17 33Q32 33 32 50Z"/>', V2, VE) +
    sh('<circle cx="40" cy="20" r="8"/>', GOLD, GOLDE) + sh('<path d="M25 50Q25 33 40 33Q55 33 55 50Z"/>', LIME, LIMEE) +
    '<circle cx="51" cy="42" r="12" fill="%s"/>' % ORGE + '<g transform="translate(0 -2)"><circle cx="51" cy="42" r="12" fill="%s"/></g>' % ORG +
    '<path d="M51 36v12M45 42h12" stroke="#fff" stroke-width="4" stroke-linecap="round" transform="translate(0 -2)"/>' + spark(8, 8, VL))
I['maine'] = svg(
    fill('<rect x="15" y="5" width="5" height="12" rx="2.5"/>', V1) + fill('<rect x="38" y="5" width="5" height="12" rx="2.5"/>', V1) +
    sh('<rect x="5" y="10" width="46" height="45" rx="9"/>', WH, WHE) +
    fill('<path d="M5 19a9 9 0 0 1 9-9h28a9 9 0 0 1 9 9v6H5Z"/>', V2) +
    fill('<rect x="15" y="5" width="5" height="12" rx="2.5"/>', V1) + fill('<rect x="38" y="5" width="5" height="12" rx="2.5"/>', V1) +
    sh('<path d="M21 31L21 48L37 39.5Z" stroke-linejoin="round" stroke-width="4" stroke="%s"/>' % LIME, LIME, LIMEE, 2) +
    sh('<circle cx="50" cy="46" r="11"/>', GOLD, GOLDE, 2) +
    '<path d="M50 39.5v7l4.5 3" fill="none" stroke="%s" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' % V1 + spark(56, 8, VL))

I['teste'] = svg(
    sh('<rect x="9" y="6" width="40" height="50" rx="8"/>', WH, WHE) +
    fill('<path d="M9 14a8 8 0 0 1 8-8h24a8 8 0 0 1 8 8v4H9Z"/>', V2) + fill('<rect x="22" y="3" width="14" height="8" rx="4"/>', V1) +
    fill('<rect x="16" y="26" width="26" height="4" rx="2"/>', LAV) + fill('<rect x="16" y="35" width="20" height="4" rx="2"/>', LAV) + fill('<rect x="16" y="44" width="14" height="4" rx="2"/>', LAV) +
    sh('<circle cx="47" cy="45" r="13"/>', LIME, LIMEE) +
    '<path d="M41 45l4.5 4.5L53 40.5" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' + spark(8, 10, VL))

# Acasa: the three tiles of "De rezolvat" that had no picture of their own (the other three use risc, incomplete and maine from Orar)
import math
def burst(cx, cy, ro, ri, n=8):
    pts = []
    for k in range(n * 2):
        r = ro if k % 2 == 0 else ri
        a = -math.pi / 2 + k * math.pi / n
        pts.append('%.1f %.1f' % (cx + r * math.cos(a), cy + r * math.sin(a)))
    return '<path d="M%sZ" stroke-linejoin="round" stroke-width="3"/>' % ' L'.join(pts)
I['conflicte'] = svg(
    sh('<rect x="4" y="14" width="34" height="30" rx="9"/>', V2, VE) + fill('<rect x="11" y="22" width="14" height="4" rx="2"/>', VL) + fill('<rect x="11" y="30" width="9" height="4" rx="2"/>', LAV) +
    sh('<rect x="26" y="22" width="34" height="30" rx="9"/>', LIME, LIMEE) + fill('<rect x="40" y="30" width="14" height="4" rx="2"/>', '#fff') + fill('<rect x="45" y="38" width="9" height="4" rx="2"/>', '#fff') +
    sh(burst(32, 32, 15.5, 10.5).replace('stroke-width="3"', 'stroke-width="3" stroke="%s"' % ORG), ORG, ORGE, 2) +
    '<path d="M32 25.5v7.5" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/>' + fill('<circle cx="32" cy="38.6" r="2.1"/>', '#fff') + spark(56, 8, VL))
I['datorii'] = svg(
    sh('<circle cx="24" cy="19" r="10"/>', GOLD, GOLDE) + sh('<path d="M3 56Q3 36 24 36Q45 36 45 56Z"/>', V2, VE) +
    fill('<path d="M10 56Q10 44 24 44Q38 44 38 56Z"/>', V3) +
    sh('<circle cx="45" cy="42" r="14"/>', GOLD, GOLDE) + fill('<circle cx="45" cy="42" r="9.5" fill-opacity="0"/>', GOLDE) +
    '<circle cx="45" cy="42" r="9.6" fill="none" stroke="%s" stroke-width="2"/>' % GOLDE +
    '<path d="M39.5 42h11" stroke="%s" stroke-width="4.2" stroke-linecap="round"/>' % ORGE +
    st('M52 7V19', ORG, ORGE, 4.6, 2) + sh('<path d="M45 17L52 27L59 17Z" stroke-linejoin="round" stroke-width="2" stroke="%s"/>' % ORG, ORG, ORGE, 2) + spark(8, 8, VL))
I['grupe'] = svg(
    sh('<rect x="4" y="6" width="26" height="24" rx="8"/>', V2, VE) + sh('<rect x="34" y="6" width="26" height="24" rx="8"/>', LIME, LIMEE) +
    sh('<rect x="4" y="34" width="26" height="24" rx="8"/>', GOLD, GOLDE) + sh('<rect x="34" y="34" width="26" height="24" rx="8"/>', WH, WHE) +
    fill('<circle cx="17" cy="15" r="4.2"/>', '#fff') + fill('<path d="M9.5 26Q9.5 20.5 17 20.5Q24.5 20.5 24.5 26Z"/>', '#fff') +
    fill('<circle cx="47" cy="15" r="4.2"/>', '#fff') + fill('<path d="M39.5 26Q39.5 20.5 47 20.5Q54.5 20.5 54.5 26Z"/>', '#fff') +
    fill('<circle cx="17" cy="43" r="4.2"/>', V1) + fill('<path d="M9.5 54Q9.5 48.5 17 48.5Q24.5 48.5 24.5 54Z"/>', V1) +
    fill('<circle cx="47" cy="43" r="4.2"/>', V2) + fill('<path d="M39.5 54Q39.5 48.5 47 48.5Q54.5 48.5 54.5 54Z"/>', V2) + spark(58, 4, VL, 0.9))

# Elevi and Inlocuiri: the figures at the top of those pages
I['activi'] = svg(
    sh('<circle cx="26" cy="20" r="10"/>', GOLD, GOLDE) + sh('<path d="M4 57Q4 37 26 37Q48 37 48 57Z"/>', V2, VE) +
    fill('<path d="M11 57Q11 45 26 45Q41 45 41 57Z"/>', V3) +
    sh('<circle cx="46" cy="42" r="13"/>', LIME, LIMEE) +
    '<path d="M39.5 42.5l4.8 4.8L53 37.6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + spark(10, 8, VL))
I['sold'] = svg(
    sh('<ellipse cx="26" cy="46" rx="20" ry="9"/>', GOLD, GOLDE, 3) + sh('<ellipse cx="26" cy="36" rx="20" ry="9"/>', GOLD, GOLDE, 3) +
    sh('<ellipse cx="26" cy="26" rx="20" ry="9"/>', GOLD, GOLDE, 3) + '<ellipse cx="26" cy="26" rx="13" ry="5" fill="none" stroke="%s" stroke-width="2"/>' % GOLDE +
    sh('<circle cx="46" cy="18" r="13"/>', ORG, ORGE) + '<path d="M39.5 18h13" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/>' + spark(8, 8, VL))
I['absente'] = open(os.path.join(os.path.dirname(__file__), '..', 'assets', 'images', 'class', 'absente.svg'), encoding='utf-8').read()
I['lectii'] = open(os.path.join(os.path.dirname(__file__), '..', 'assets', 'images', 'class', 'lectie.svg'), encoding='utf-8').read()
I['inlucru'] = svg(
    sh('<rect x="12" y="6" width="40" height="6" rx="3"/>', V2, VE, 2) + sh('<rect x="12" y="52" width="40" height="6" rx="3"/>', V2, VE, 2) +
    sh('<path d="M16 12H48C48 24 38 28 34.5 32C38 36 48 40 48 52H16C16 40 26 36 29.5 32C26 28 16 24 16 12Z"/>', WH, WHE, 2) +
    fill('<path d="M20 14H44C43 21 38 24 32 28C26 24 21 21 20 14Z"/>', GOLD) + fill('<path d="M22 50H42C41 44 37 41 32 38C27 41 23 44 22 50Z"/>', GOLD) +
    fill('<rect x="30.6" y="28" width="2.8" height="10" rx="1.4"/>', GOLDE) + spark(56, 10, VL))
I['bani'] = svg(
    sh('<ellipse cx="22" cy="48" rx="17" ry="8"/>', GOLD, GOLDE, 3) + sh('<ellipse cx="22" cy="39" rx="17" ry="8"/>', GOLD, GOLDE, 3) +
    sh('<circle cx="42" cy="26" r="17"/>', GOLD, GOLDE) + '<circle cx="42" cy="26" r="12.5" fill="none" stroke="%s" stroke-width="2.2"/>' % GOLDE +
    '<path d="M42 17.5v17" fill="none" stroke="%s" stroke-width="2.4" stroke-linecap="round"/><path d="M46.2 22.4C46.2 18.6 38 18.6 38 23.4C38 27.9 46.2 26.3 46.2 30.8C46.2 35.5 38 35.5 38 31.2" fill="none" stroke="%s" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>' % (GOLDE, GOLDE) +
    spark(9, 14, VL))
I['verificare'] = svg(
    st('M40 40L56 56', V2, VE, 8, 2) +
    sh('<circle cx="26" cy="26" r="20"/>', WH, WHE, 3) + '<circle cx="26" cy="26" r="20" fill="none" stroke="%s" stroke-width="5"/>' % V2 +
    sh('<circle cx="26" cy="26" r="12"/>', LAV, WHE, 0) +
    '<path d="M26 19.5v8" stroke="%s" stroke-width="4" stroke-linecap="round"/>' % ORGE + fill('<circle cx="26" cy="33.2" r="2.4"/>', ORGE) +
    spark(55, 10, VL))


# Conturi: the five figures at the top of that page
RED, REDE = '#E5484D', '#A82A30'
def bust(body, extra=''):
    return (sh('<circle cx="26" cy="20" r="10"/>', GOLD, GOLDE) + sh('<path d="M4 57Q4 37 26 37Q48 37 48 57Z"/>', body, VE) +
            fill('<path d="M11 57Q11 45 26 45Q41 45 41 57Z"/>', V3) + extra)
def badge(face, edge, mark):
    return sh('<circle cx="46" cy="42" r="13"/>', face, edge) + mark
CHECK = '<path d="M39.5 42.5l4.8 4.8L53 37.6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
I['cereri'] = svg(bust(V2) + badge(ORG, ORGE, '<circle cx="46" cy="42" r="7.6" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M46 37.6V42l3.2 2" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>') + spark(10, 8, VL))
I['prof_ok'] = svg(
    bust(V2) +
    sh('<path d="M26 3L42 10L26 17L10 10Z"/>', V1, VE, 2) + fill('<path d="M17 14v6q9 5 18 0v-6L26 18Z"/>', VE) +
    '<path d="M40 11v8" stroke="%s" stroke-width="2" stroke-linecap="round"/>' % GOLD + fill('<circle cx="40" cy="20" r="2"/>', GOLD) +
    badge(LIME, LIMEE, CHECK))
I['mgr_ok'] = svg(
    bust(V2) + sh('<path d="M23 37h6l2 5-5 4-5-4Z"/>', ORG, ORGE, 2) + fill('<path d="M23.4 45.5L26 57l2.6-11.5L26 47Z"/>', ORG) +
    badge(LIME, LIMEE, CHECK))
I['resp'] = svg(bust(V2) + badge(RED, REDE, '<path d="M40.6 36.6l10.8 10.8M51.4 36.6L40.6 47.4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>') + spark(10, 8, VL))
I['waitlist'] = svg(
    sh('<rect x="6" y="16" width="52" height="36" rx="7"/>', WH, WHE, 3) +
    '<path d="M8 20L32 38L56 20" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' % V2 +
    sh('<circle cx="50" cy="16" r="10"/>', GOLD, GOLDE, 2) + '<path d="M45.5 16h9M50 11.5v9" stroke="%s" stroke-width="3" stroke-linecap="round"/>' % GOLDE +
    spark(10, 8, VL))

os.makedirs(OUT, exist_ok=True)
for k, v in I.items():
    open(os.path.join(OUT, k + '.svg'), 'w', encoding='utf-8').write(v)
# profil: the same bust as the site's Profil tab
src = os.path.join(os.path.dirname(__file__), '..', 'assets', 'images', 'tabs', 'profil.svg')
open(os.path.join(OUT, 'profil.svg'), 'w', encoding='utf-8').write(open(src, encoding='utf-8').read())
print(len(I) + 1, 'icons')
