#!/usr/bin/env python3
"""Generate themes/mies.yaml from tokens.json: themes Mies and Mies Compact (ui-scale 0.875).
Run from the repo root:  python3 tools/build-theme.py"""
import json
t = json.load(open('tokens.json'))
tok = {x['name']: x['value'] for x in t['color']['tokens']}
def mode(m):
    v = lambda n: tok[n][m] if isinstance(tok[n], dict) else tok[n]
    rows = [('mies-ground', v('ground')), ('mies-tint', v('tint')), ('mies-panel', v('panel')), ('mies-line', v('line')), ('mies-ink', v('ink')), ('mies-dim', v('dim')),
            ('mies-alert', v('alert')), ('mies-alert-ink', v('alert-ink'))]
    rows += [(f'mies-led-{c}', v(f'led-{c}')) for c in ('green', 'blue', 'orange', 'red')]
    rows += [('primary-background-color', v('ground')), ('secondary-background-color', v('tint')), ('card-background-color', v('tint')),
             ('ha-section-background-color', v('tint')), ('primary-text-color', v('ink')), ('secondary-text-color', v('dim')), ('divider-color', v('line'))]
    return '\n'.join(f"      {k}: '{x}'" for k, x in rows)
def theme(name, scale):
    return f"""{name}:
  primary-font-family: Futura, 'Futura PT', Jost, 'Century Gothic', 'Helvetica Neue', sans-serif
  mies-ui-scale: '{scale}'
  ha-card-background: transparent
  ha-card-border-width: 0px
  ha-card-box-shadow: none
  ha-card-border-radius: 0px
  ha-section-border-radius: 0px
  ha-border-radius-sm: 0px
  ha-border-radius-md: 0px
  ha-border-radius-lg: 0px
  ha-border-radius-xl: 0px
  ha-border-radius-2xl: 0px
  grid-card-gap: 8px
  vertical-stack-card-gap: 8px
  horizontal-stack-card-gap: 8px
  modes:
    light:
{mode('light')}
    dark:
{mode('dark')}
"""
head = "# GENERATED from tokens.json by tools/build-theme.py. Do not edit by hand.\n# Copy to /config/themes/mies.yaml, then Developer tools > YAML > Reload themes.\n# Choose 'Mies' or 'Mies Compact' per device (profile) or per view/section with `theme:`.\n"
open('themes/mies.yaml', 'w').write(head + theme('Mies', '1') + theme('Mies Compact', '0.875'))
print('themes/mies.yaml written')
