#!/usr/bin/env python3
"""Iconitele de bifa ale misiunilor (assets/images/gamification/bifa.svg si bifa-gol.svg), in limbajul bufnitei.
Foloseste uneltele din scripts/make-admin-icons.py. Rulare din radacina: python3 scripts/make-mission-icons.py"""
import os
here = os.path.dirname(__file__)
src = open(os.path.join(here, 'make-admin-icons.py'), encoding='utf-8').read()
exec(src[:src.index('I = {}')])
OUT = os.path.join(here, '..', 'assets', 'images', 'gamification')
done = svg(
    sh('<circle cx="32" cy="31" r="24"/>', LIME, LIMEE, 4) +
    fill('<path d="M13 24a21 21 0 0 1 38 0a30 14 0 0 0-38 0Z"/>', '#A6DB28') +
    '<path d="M21 32l8.5 8.5L44 24" fill="none" stroke="#FFFFFF" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/>' +
    spark(56, 8, GOLD, 0.9))
empty = svg(
    sh('<circle cx="32" cy="31" r="24"/>', '#E6DEF6', '#C3B6E2', 4) +
    '<circle cx="32" cy="31" r="15" fill="none" stroke="#C2B5E1" stroke-width="4" stroke-dasharray="1 7" stroke-linecap="round"/>')
open(os.path.join(OUT, 'bifa.svg'), 'w', encoding='utf-8').write(done)
open(os.path.join(OUT, 'bifa-gol.svg'), 'w', encoding='utf-8').write(empty)
# inima favoritelor (aceeasi forma ca assets/images/collections/favorite.svg, decupata pentru marimi mici) si varianta ei goala
H = '<path d="M32 54C8 38 5 22 13.5 13.6C20 7.4 28.7 9.4 32 17C35.3 9.4 44 7.4 50.5 13.6C59 22 56 38 32 54Z"/>'
fav = svg(sh(H, '#FF5C7A', '#B8264B', 4) +
    '<path d="M14.6 22.5C15 18 18.6 15.2 22.4 15.6" fill="none" stroke="#FFB3C2" stroke-width="4.4" stroke-linecap="round"/>' + spark(57, 8, GOLD, 0.9))
fav_empty = svg(sh(H, '#E6DEF6', '#C3B6E2', 4) +
    '<path d="M32 44.5C18 34.5 15.5 25 20 20.6C24 16.8 29.6 18.6 32 25C34.4 18.6 40 16.8 44 20.6C48.5 25 46 34.5 32 44.5Z" fill="none" stroke="#C2B5E1" stroke-width="4" stroke-dasharray="1 7" stroke-linecap="round"/>')
open(os.path.join(OUT, 'inima.svg'), 'w', encoding='utf-8').write(fav)
open(os.path.join(OUT, 'inima-gol.svg'), 'w', encoding='utf-8').write(fav_empty)
print('bifa, bifa-gol, inima, inima-gol')
