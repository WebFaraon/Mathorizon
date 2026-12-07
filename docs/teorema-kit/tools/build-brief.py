#!/usr/bin/env python3
"""Asambleaza AGENT-BRIEF.md: sablonul tools/agent-brief.template.md + css/teorema-kit.css + js/teorema-kit.js.
Se ruleaza dupa ce se schimba kitul: python tools/build-brief.py"""
import os
here = os.path.dirname(os.path.abspath(__file__))
root = os.path.join(here, '..')
def read(*p):
    with open(os.path.join(root, *p), encoding='utf-8') as f:
        return f.read().rstrip('\n')
tpl = open(os.path.join(here, 'agent-brief.template.md'), encoding='utf-8').read()
out = tpl.replace('{{CSS}}', read('css', 'teorema-kit.css')).replace('{{JS}}', read('js', 'teorema-kit.js'))
with open(os.path.join(root, 'AGENT-BRIEF.md'), 'w', encoding='utf-8', newline='\n') as f:
    f.write(out)
print('scris AGENT-BRIEF.md', len(out), 'caractere')
