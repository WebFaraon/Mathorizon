#!/usr/bin/env python3
"""Iconitele pasului 2 din Simulare si ale sfaturilor (sfat-*.svg) (assets/images/simulare/*.svg), in limbajul bufnitei.
Foloseste uneltele din scripts/make-admin-icons.py. Rulare din radacina: python3 scripts/make-simulare-icons.py"""
import os
here = os.path.dirname(__file__)
src = open(os.path.join(here, 'make-admin-icons.py'), encoding='utf-8').read()
exec(src[:src.index('I = {}')])
OUT = os.path.join(here, '..', 'assets', 'images', 'simulare')
os.makedirs(OUT, exist_ok=True)
I = {}
# canvas: a white sheet with a written line and a lime pencil (centred on the tile)
I['canvas'] = svg(
    sh('<rect x="6" y="6" width="52" height="52" rx="15"/>', V2, VE) +
    fill('<path d="M6 21a15 15 0 0 1 15-15h22a15 15 0 0 1 15 15v2a50 14 0 0 0-52 0Z"/>', V3) +
    sh('<rect x="17" y="15" width="26" height="33" rx="5"/>', WH, '#C9BEE3', 3) +
    '<path d="M22 25h16M22 32h10" stroke="%s" stroke-width="3" stroke-linecap="round" fill="none"/>' % V1 +
    '<g transform="rotate(38 42 38)">' + sh('<rect x="38" y="21" width="9" height="26" rx="3"/>', LIME, LIMEE, 2.5) + fill('<path d="M38 47h9l-4.5 8Z"/>', GOLD) + '</g>')
# poze: a camera, its middle on the middle of the tile (32, 32)
I['poze'] = svg(
    sh('<rect x="6" y="6" width="52" height="52" rx="15"/>', V2, VE) +
    fill('<path d="M6 21a15 15 0 0 1 15-15h22a15 15 0 0 1 15 15v2a50 14 0 0 0-52 0Z"/>', V3) +
    sh('<path d="M16 21h6l2.5-4h15l2.5 4h6a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3V24a3 3 0 0 1 3-3Z"/>', WH, '#C9BEE3', 3) +
    sh('<circle cx="32" cy="33" r="9.5"/>', V1, VE, 2) + fill('<circle cx="32" cy="33" r="5.4"/>', LAV) + fill('<circle cx="30" cy="31" r="1.8"/>', WH) +
    fill('<circle cx="45" cy="26.5" r="1.8"/>', ORG))
def ln(d, c, w=3):
    return '<path d="%s" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' % (d, c, w)

# Sfaturi pentru succes -----------------------------------------------------
# timp: an hourglass, gold sand, violet caps
I['sfat-timp'] = svg(
    sh('<path d="M17 12H47V17C47 25 37 27 37 32C37 37 47 39 47 47V52H17V47C17 39 27 37 27 32C27 27 17 25 17 17Z"/>', WH, WHE, 3) +
    fill('<path d="M21.5 20H42.5C40.5 25 34 27 32 31C30 27 23.500 25 21.5 20Z"/>', GOLD) +
    fill('<path d="M21 51C21.500 45 28 44 32 39C36 44 42.500 45 43 51Z"/>', GOLD) + ln('M32 31V38', GOLDE, 2.2) +
    sh('<rect x="11" y="6" width="42" height="9" rx="4.500"/>', V2, VE, 3) + sh('<rect x="11" y="49" width="42" height="9" rx="4.500"/>', V2, VE, 3) +
    spark(56, 26, VL) + spark(8, 36, LIME, 0.8))
# enunt: a sheet of text under a magnifier
I['sfat-enunt'] = svg(
    sh('<rect x="7" y="5" width="40" height="50" rx="9"/>', WH, WHE) +
    fill('<rect x="14" y="13" width="18" height="6" rx="3"/>', V2) + ln('M16 27H38M16 35H26M16 43H24', LAV, 3.6) +
    ln('M48 50L56 58', ORGE, 8) + ln('M48 48L56 56', ORG, 8) +
    sh('<circle cx="39" cy="39" r="13.5"/>', V2, VE, 3) + fill('<circle cx="39" cy="39" r="9"/>', '#EAF6D2') +
    ln('M34.500 37.500H43.500M34.500 42H40', LIMEE, 2.6) + spark(55, 13, GOLD))
# pasi: three numbered steps tied by a line, a gold pencil
I['sfat-pasi'] = svg(
    sh('<rect x="6" y="6" width="44" height="50" rx="10"/>', WH, WHE) + ln('M17 18V44', LAV, 3) +
    ''.join(sh('<circle cx="17" cy="%d" r="5.2"/>' % y, c, e, 2) for y, c, e in [(17, LIME, LIMEE), (31, LIME, LIMEE), (45, V3, VE)]) +
    ln('M14.600 17.200l1.800 1.800 3.200-3.600M14.600 31.200l1.800 1.800 3.200-3.600', '#fff', 2) +
    ln('M28 17H42M28 31H38M28 45H33', LAV, 3.6) +
    '<g transform="rotate(40 48 44)">' + sh('<path d="M43 26a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v22H43Z"/>', GOLD, GOLDE, 2) + fill('<rect x="43" y="23" width="10" height="6" rx="2.5"/>', ORG) + fill('<path d="M43 48H53L48 57Z"/>', V1) + '</g>')
# start: the exercise you know in front (lime tick), the hard one waiting behind
I['sfat-start'] = svg(
    '<g transform="rotate(9 40 24)">' + sh('<rect x="24" y="6" width="32" height="38" rx="8"/>', LAV, '#A99AD2') + ln('M37 17.500a4 4 0 1 1 5.500 3.700c-1.400.700-1.700 1.500-1.700 3', V2, 3.2) + fill('<circle cx="40.800" cy="29.500" r="2"/>', V2) + '</g>' +
    sh('<rect x="7" y="17" width="36" height="42" rx="9"/>', V2, VE) + fill('<path d="M7 27a10 10 0 0 1 10-10H33a10 10 0 0 1 10 10v1a40 10 0 0 0-36 0Z"/>', V3) +
    sh('<circle cx="25" cy="38" r="11.500"/>', LIME, LIMEE, 3) + ln('M19.500 38.500l4 4 7-8', '#fff', 4) + spark(56, 52, GOLD))
for k, v in I.items():
    open(os.path.join(OUT, k + '.svg'), 'w', encoding='utf-8').write(v)
print(len(I), 'icons')
