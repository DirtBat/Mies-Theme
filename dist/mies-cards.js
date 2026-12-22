/* Mies cards v0.4.0: small cards for Home Assistant sections views.
 * mies-reading  information: label over text, LED when on, no border
 * mies-key      action: the same, with a 1px line and a tap action
 * mies-round    action: a 56 px round key, icon or short text, filled by state
 * mies-scale    read-only 1px scale with a marker and an optional target
 * mies-playing  the cover of whatever Music Assistant plays, with a caption
 * mies-shelf    favourites from Music Assistant as paged cover tiles
 * mies-keypad   code entry for an alarm panel: display and 12 keys
 * mies-title    section title with a 1px rule
 * mies-list     rows: low batteries, or a list a sensor keeps (offline devices)
 * mies-graph    history as thin lines, no grid, ruler ticks
 * mies-panel    a panel that holds other cards
 * Colours, type scale and spacing come from the Mies theme (CSS variables).
 * Every option has a field in the visual card editor. No templates, no build step. */

const VERSION = '0.11.3';
// Attributes that HA stores as a raw range; the card shows them as a percentage.
const ATTR_PCT = { brightness: 255, volume_level: 1 };
const LED_NAMES = ['green', 'blue', 'orange', 'red'];
const DEFAULT_ON = 'on,home,playing,armed_home,armed_away,armed_night,armed_vacation,armed_custom_bypass';

const CSS = `
:host{display:block;position:relative;height:100%;--k-ground:var(--mies-ground,#ecebe7);--k-panel:var(--mies-panel,var(--card-background-color,#fff));--k-tint:var(--mies-tint,#e3e1db);--k-line:var(--mies-line,#7a7872);--k-ink:var(--mies-ink,#151515);--k-dim:var(--mies-dim,#5e5d59);--k-alert:var(--mies-alert,#c8281e);--k-alert-ink:var(--mies-alert-ink,#fff);--s:var(--mies-ui-scale,1)}
*{box-sizing:border-box}
.p{position:relative;width:100%;height:100%;min-height:56px;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 8px;text-align:center;color:var(--k-ink);font-family:var(--primary-font-family,Futura,Jost,sans-serif);background:transparent;border:0;overflow:hidden;font-size:calc(18px*var(--s))}
.p.left{align-items:flex-start;text-align:left;padding:0 16px}.p.right{align-items:flex-end;text-align:right;padding:0 16px}
.p.key{border:1px solid var(--k-line);background:var(--k-panel);cursor:pointer;font:inherit;font-size:calc(18px*var(--s));color:var(--k-ink)}
.p.key.sel{border-color:var(--k-ink);box-shadow:inset 0 0 0 1px var(--k-ink)}
.p.warn{background:var(--k-alert);border-color:var(--k-alert);color:var(--k-alert-ink)}
.lab{font-size:calc(11px*var(--s));line-height:1.27;letter-spacing:.16em;text-transform:uppercase;color:var(--k-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.key .lab{color:var(--k-ink);font-weight:500}
.lab.ico{display:flex;align-items:center;justify-content:center;gap:6px;height:calc(11px*1.27*var(--s));overflow:visible;--mdc-icon-size:calc(14px*var(--s))}.left .lab.ico{justify-content:flex-start}.right .lab.ico{justify-content:flex-end}.lab.ico ha-icon{display:flex;flex:none}
.tx{line-height:1.22;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.hero{font-size:min(calc(60px*var(--s)),28cqw);line-height:1.07;font-weight:300}.tx.large{font-size:calc(24px*var(--s))}.p.key.large .lab{font-size:calc(18px*var(--s))}
.p.big{justify-content:flex-start;padding-top:10px}.p{container-type:inline-size}.hero small{font-size:calc(18px*var(--s));font-weight:400;margin-left:4px}
.warn .lab,.warn .tx{color:var(--k-alert-ink)}
.led{position:absolute;top:0;left:50%;margin-left:-20px;width:40px;height:4px}
.left .led{top:0;bottom:0;left:0;margin:0;width:4px;height:auto}
.c-green{background:var(--mies-led-green,#4f7a4d)}.c-blue{background:var(--mies-led-blue,#2f6fa8)}.c-orange{background:var(--mies-led-orange,#b4601f)}.c-red{background:var(--mies-led-red,#a63d32)}
.art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ttl{height:100%;display:flex;align-items:flex-end;gap:12px;padding-bottom:6px;box-sizing:border-box;font-size:calc(18px*var(--s));font-weight:500;line-height:1.1;color:var(--k-ink);font-family:var(--primary-font-family,Futura,Jost,sans-serif)}
.ttl.hero{font-size:calc(60px*var(--s));font-weight:300}
.ttl.under{border-bottom:1px solid var(--k-ink)}
.ttl.left{justify-content:flex-start}.ttl.center{justify-content:center}.ttl.right{justify-content:flex-end}
.ttl .tt{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.3}
.ttl.nt{gap:0}.ttl.vr{padding:0;align-items:stretch;justify-content:center;gap:0}.ttl .vl{width:0;height:100%;border-left:1px solid var(--k-ink)}
.ttl .ln{flex:1;min-width:12px;height:0;border-top:1px solid var(--k-ink);margin-bottom:.65em}
.r{position:relative;width:100%;height:100%;min-height:56px;display:flex;align-items:center;gap:12px;padding:0;margin:0;background:transparent;border:0;cursor:pointer;font:inherit;color:var(--k-ink);font-family:var(--primary-font-family,Futura,Jost,sans-serif)}
.r.solo{justify-content:center}.r.left{flex-direction:row-reverse}
.r .side{min-width:0;flex:1;text-align:left}.r.left .side{text-align:right}
.disc{flex:none;width:56px;height:56px;border-radius:50%;border:1px solid var(--k-line);display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:calc(18px*var(--s));--mdc-icon-size:24px}
.disc:not(.on){background:var(--k-panel)}.disc.on{border-color:transparent;color:var(--k-ground)}
.r.warn .disc{background:var(--k-alert);border-color:var(--k-alert);color:var(--k-alert-ink)}
.r.warn .side .lab{color:var(--k-dim)}.r.warn .side .tx{color:var(--k-ink)}
.sh{display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:8px}.tile{height:auto;aspect-ratio:1/1;padding:0}
.pg{display:flex;justify-content:flex-end;align-items:center;gap:12px;margin-top:8px}.pg .disc{background:transparent;color:var(--k-ink);cursor:pointer;font:inherit;font-size:24px;padding:0}
.cap{padding-top:8px;min-width:0;color:var(--k-ink)}.cap .tx{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.kp{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(5,minmax(56px,1fr));gap:8px;height:100%}
.dsp{grid-column:1/-1;display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;color:var(--k-ink)}.dsp .tx{letter-spacing:.2em}
.dsp.warn{background:var(--k-alert);color:var(--k-alert-ink)}.dsp.warn .lab{color:var(--k-alert-ink)}
.kp .key .tx{font-size:calc(22px*var(--s))}
.pn{background:var(--k-panel);padding:8px;display:flex;flex-direction:column;gap:8px;min-height:100%}
.pn.bare{background:transparent;padding:0}.pn .ttl{height:56px;flex:none}
.pn .body{flex:1;align-content:start;display:grid;grid-template-columns:repeat(var(--n,12),minmax(0,1fr));grid-auto-rows:minmax(56px,auto);gap:8px}
.pn .c{min-width:0;display:grid}.pn .c>*{display:block;min-width:0;min-height:0}.pn .c>hui-card>*{display:block;height:100%}
.pn .none{min-height:56px;display:flex;align-items:center;justify-content:center}
.ls{display:grid;grid-template-columns:repeat(var(--n,1),minmax(0,1fr));gap:2px 8px;font-family:var(--primary-font-family,Futura,Jost,sans-serif);color:var(--k-ink)}
.li{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:32px;padding:0 16px;font-size:calc(18px*var(--s));text-align:left;background:transparent;border:0;font-family:inherit;color:inherit;width:100%}
button.li{cursor:pointer}.ls.center .li{justify-content:center}.ls.right .li{justify-content:flex-end}.li.more,.li.none{grid-column:1/-1}
.li.c{flex-direction:column;justify-content:center;gap:2px;min-height:48px;align-items:flex-start;text-align:left}.ls.center .li.c{align-items:center;text-align:center}.ls.right .li.c{align-items:flex-end;text-align:right}.li.c .a{order:-1;font-size:calc(11px*var(--s));letter-spacing:.16em;text-transform:uppercase;color:var(--k-dim);max-width:100%}.li.c .v{max-width:100%}.li.warn .a{color:inherit}.li .a{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.li .b{flex:none;color:var(--k-dim);font-size:calc(11px*var(--s));letter-spacing:.16em;text-transform:uppercase}.li .v{flex:none}
.li.warn{background:var(--k-alert);color:var(--k-alert-ink)}.li.warn .b{color:var(--k-alert-ink)}
.li.more{min-height:24px;color:var(--k-dim);font-size:calc(11px*var(--s));letter-spacing:.16em;text-transform:uppercase}
.li.none{justify-content:center;color:var(--k-dim);font-size:calc(11px*var(--s));letter-spacing:.16em;text-transform:uppercase}
.sc{position:relative;height:100%;min-height:56px;color:var(--k-ink);font-family:var(--primary-font-family,Futura,Jost,sans-serif)}
.sc i{position:absolute;border:0 solid var(--k-line)}.sc u{position:absolute;border:0 solid var(--k-dim)}.sc b,.sc s{position:absolute;background:var(--k-ink)}
.sc em{position:absolute;width:0;height:0;border:5px solid transparent}
.sc .n{position:absolute;font-size:calc(11px*var(--s));letter-spacing:.16em;color:var(--k-dim);font-style:normal}
.sc .t{position:absolute;font-size:calc(11px*var(--s));letter-spacing:.08em;color:var(--k-dim);white-space:nowrap}
.sc.i{background:var(--k-panel);cursor:pointer;user-select:none;-webkit-user-select:none;box-shadow:inset 0 0 0 1px var(--k-line)}.sc.i.h{touch-action:pan-y}.sc.i.v{touch-action:pan-x}
.sc.h i{left:16px;right:16px;top:50%;height:0;border-top-width:1px}.sc.h u{top:calc(50% - 3px);width:0;height:8px;border-left-width:1px}.sc.h b{top:calc(50% - 4.5px);width:3px;height:10px;margin-left:-1px}.sc.h s{top:calc(50% - 1px);height:3px}
.sc.h em{top:calc(50% - 15px);border-top:9px solid var(--k-ink);border-bottom:0;margin-left:-5px}
.sc.h .t{top:calc(50% + 10px);transform:translateX(-50%)}.sc.h .t.lo{transform:none}.sc.h .t.hi{transform:translateX(-100%)}
.sc.h .n{left:16px;top:0}
.sc.v i{left:50%;top:6px;bottom:calc(6px + var(--lb,0px));width:0;border-left-width:1px}.sc.v u{left:calc(50% - 3px);height:0;width:8px;border-top-width:1px}.sc.v b{left:calc(50% - 4.5px);height:3px;width:10px;margin-bottom:-1px}.sc.v s{left:calc(50% - 1px);width:3px}
.sc.v em{left:calc(50% + 8px);border-right:9px solid var(--k-ink);border-left:0;margin-bottom:-5px}
.sc.v .t{right:calc(50% + 10px);transform:translateY(50%)}
.sc.v .n{left:50%;bottom:0;transform:translateX(-50%);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center}
`;

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const list = s => String(s ?? '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
const pairs = s => { const m = []; String(s ?? '').split(',').forEach(p => { const i = p.indexOf('='); if (i > 0) m.push([p.slice(0, i).trim().toLowerCase(), p.slice(i + 1).trim()]); }); return m; };
const sv = (h, id, attr) => { const e = h && id && h.states[id]; return e ? (attr ? e.attributes[attr] : e.state) : undefined; };
// One token matches a state: exact (numbers as numbers), prefix* wildcard, or a number test (>20, <10).
const hit = (t, state) => { const s = String(state ?? '').toLowerCase(), n = parseFloat(s);
  if (t === '*') return true; if (t.endsWith('*')) return s.startsWith(t.slice(0, -1));
  if ((t[0] === '>' || t[0] === '<') && !isNaN(n) && !isNaN(parseFloat(t.slice(1)))) return t[0] === '>' ? n > parseFloat(t.slice(1)) : n < parseFloat(t.slice(1));
  if (t !== '' && s.trim() !== '' && isFinite(Number(t)) && isFinite(Number(s))) return Number(t) === Number(s);   // numbers match as numbers: 5 matches 5.0
  return t === s; };
const inList = (str, state) => state !== undefined && list(str).some(t => hit(t, state));
const lookup = (str, state) => { if (state === undefined) return undefined; const m = pairs(str).find(([k]) => hit(k, state)); return m ? m[1] : undefined; };
const since = e => { if (!e) return ''; if (e.state === 'on') return 'now'; const m = Math.floor((Date.now() - new Date(e.last_changed).getTime()) / 60000); return m < 1 ? 'now' : m < 60 ? m + ' min' : m < 1440 ? Math.floor(m / 60) + ' h' : Math.floor(m / 1440) + ' d'; };

const LABELS = { entity: 'Entity', attribute: 'Attribute (empty = state)', label: 'Label (small, above)', text: 'Text (empty = entity state)', map: 'Rename states', unit: 'Unit', decimals: 'Decimals',
  size: 'Text size', align: 'Alignment', variant: 'Shape', led: 'LED colour', colour: 'Colour per state', position: 'Label position', warn_when: 'Warning (red fill) when state is', selected_when: 'Selected (outline) when state is',
  icon: 'Icon', tap_action: 'Tap action', labels: 'Rename options', min: 'Minimum', max: 'Maximum', target: 'Target entity', orientation: 'Orientation', state_entity: 'State entity (LED, warning, outline)', since: 'Show time since last change', warn_text: 'Text while warning', kind: 'Kind', visibility: 'Visibility', index: 'Position (0 = first)', players: 'Players', script: 'Script' };
const HELP = { map: 'on=Open, off=Closed', led: 'One colour for on, home, playing and armed, or per state: open=orange, day=blue. Numbers: <20=orange',
  warn_when: 'Comma list, e.g. unavailable, triggered', labels: 'Day=Morning, Night=Late', selected_when: 'Comma list, e.g. on. Numbers: >20 or <10', state_entity: 'Empty = the entity above. Use another entity to drive LED and warning', players: 'Comma list of media players that mark the tile as playing', script: 'Optional. A script that runs with media_id and media_type. Empty = play straight on a Music Assistant player' };
// Every card also gets its width inside a Mies panel (columns of 12), stored in its own grid_options.
const WIDTH = { type: 'grid', name: 'grid_options', schema: [{ name: 'columns', mies_width: true, selector: { number: { min: 1, max: 12, mode: 'box' } } }] };
// Visibility conditions, folded, under the last block. It shows only for a card inside a Mies panel: a card on a section already has Home Assistant's own Visibility tab.
const VISIBILITY = { type: 'mies_visibility', name: 'visibility' };
const form = (schema, help = {}, labels = {}) => ({ schema: [...schema, VISIBILITY, WIDTH], computeLabel: s => s.mies_width ? 'Width in a panel (columns of 12)' : labels[s.name] || LABELS[s.name] || s.name, computeHelper: s => s.mies_width ? 'Empty = the size the card asks for' : help[s.name] ?? HELP[s.name] });
const T = n => ({ name: n, selector: { text: {} } });
const E = n => ({ name: n, selector: { entity: {} } });
const ATTR = { name: 'attribute', selector: { attribute: {} }, context: { filter_entity: 'entity' } };   // dropdown of the chosen entity's attributes
const SEL = (n, o) => ({ name: n, selector: { select: { mode: 'dropdown', options: o } } });
const ACT = n => ({ name: n, selector: { ui_action: {} } });
const OPT = a => a.map(v => ({ value: v, label: v[0].toUpperCase() + v.slice(1) }));

class MiesBase extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: 'open' }); }
  setConfig(c) { this._c = { ...c }; this._sig = null; this._render(); }
  set hass(h) { this._h = h; const sig = this._signature(); if (sig !== this._sig) { this._sig = sig; this._render(); } }
  _ids() { const c = this._c || {}; return [c.entity, c.state_entity, c.target]; }
  _signature() {
    const h = this._h, c = this._c || {};
    return this._ids().map(id => { const e = h && id && h.states[id]; return e ? e.state + '|' + (e.attributes.entity_picture || '') + (c.attribute ? '|' + e.attributes[c.attribute] : '') + (e.attributes.options ? '|' + e.attributes.options.join() : '') : '-'; }).join('#') + (c.since ? '|' + Math.floor(Date.now() / 60000) : '');
  }
  getCardSize() { return 1; }
  _act() {
    const c = this._c;
    this._do(c.tap_action || { action: c.entity && this._key ? 'toggle' : 'more-info' }, c.entity);
  }
  _do(a, entity) {
    const h = this._h; if (!a || a.action === 'none') return;
    const id = a.entity || entity;
    if (a.action === 'toggle' && id) h.callService('homeassistant', 'toggle', { entity_id: id });
    else if ((a.action === 'perform-action' || a.action === 'call-service') && (a.perform_action || a.service)) { const [d, s] = (a.perform_action || a.service).split('.'); h.callService(d, s, a.data || a.service_data || {}, a.target || {}); }
    else if (a.action === 'navigate' && a.navigation_path) { history.pushState(null, '', a.navigation_path); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }
    else if (a.action === 'url' && a.url_path) window.open(a.url_path, '_blank');
    else if (a.action === 'more-info' && id) this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: id } }));
  }
  _bind(el) { el.onclick = () => this._act(); }
  // LED colour for a state, or '' for no LED. A map (state=colour) lights only the states it names; a single colour lights the default states (on, home, playing, armed_*).
  _led(state, spec) {
    const c = this._c; if (state === undefined) return '';
    const led = String(spec ?? c.led ?? '').trim().toLowerCase();
    if (led.includes('=')) { const col = lookup(led, state); return LED_NAMES.includes(String(col).toLowerCase()) ? String(col).toLowerCase() : ''; }
    return inList(DEFAULT_ON, state) ? (LED_NAMES.includes(led) ? led : 'green') : '';
  }
  _style() { return `<style>${CSS}</style>`; }
}

/* ---------- reading and key ---------- */
// A reading is information, so it has no outline to select: selected_when is for keys only.
const stateFields = key => [T('led'), T('warn_when'), T('warn_text'), ...(key ? [T('selected_when')] : []), E('state_entity')];
class MiesPiece extends MiesBase {
  static schema(key) {
    const state = { type: 'expandable', name: '', title: 'State', schema: stateFields(key) }, actions = { type: 'expandable', name: '', title: 'Actions', schema: [ACT('tap_action')] };
    // A key is an action: it shows a state only through Text or Rename states, and has no number formatting (that is a reading).
    if (key) return [E('entity'), T('label'), T('text'), T('map'), { type: 'grid', name: '', schema: [SEL('size', OPT(['text', 'large'])), SEL('align', OPT(['left', 'center', 'right']))] }, { name: 'icon', selector: { icon: {} } }, state, actions];
    return [E('entity'), ATTR, T('label'), T('text'), T('map'),
      { type: 'grid', name: '', schema: [T('unit'), { name: 'decimals', selector: { number: { min: 0, max: 3, mode: 'box' } } }] },
      { name: 'since', selector: { boolean: {} } },
      { type: 'grid', name: '', schema: [SEL('size', OPT(['text', 'large', 'hero'])), SEL('align', OPT(['left', 'center', 'right']))] },
      { name: 'icon', selector: { icon: {} } }, state, actions];
  }
  static getConfigForm() { return form(MiesPiece.schema(false), { attribute: 'Brightness and volume level show as a percentage', label: 'Empty = the entity name' }); }
  _render() {
    const c = this._c, h = this._h; if (!c) return;
    const ent = h && c.entity && h.states[c.entity], key = this._key;
    const own = sv(h, c.entity);                                          // the entity's own state
    const raw = c.attribute ? sv(h, c.entity, c.attribute) : own;
    let state = raw === undefined || raw === null ? own : String(raw);   // attribute missing or null (a light that is off): show the state
    let unit = c.unit, dec = c.decimals;
    if (c.attribute && ATTR_PCT[c.attribute] && raw !== undefined && raw !== null && !isNaN(parseFloat(raw))) {
      state = String(parseFloat(raw) / ATTR_PCT[c.attribute] * 100);     // brightness 0-255 and volume 0-1 read as a percentage
      if (!unit) unit = '%';
      if (dec === undefined || dec === '') dec = 0;
    }
    const st = c.state_entity ? sv(h, c.state_entity) : own;              // drives LED, warning, outline
    let text = c.text;
    if (text === undefined || text === '') {
      text = '';
      if (c.since) text = since(ent);
      else if (state !== undefined) {
        const m = lookup(c.map, state), num = !isNaN(parseFloat(state)); text = m ?? (key ? '' : state);   // a key shows a state only when Rename states names it
        if (m === undefined && num && dec !== undefined && dec !== '') text = parseFloat(state).toFixed(dec);
        if (m === undefined && num && unit) text += (unit.startsWith('°') ? '' : ' ') + unit;   // a unit only goes after a number
      }
    }
    const warn = inList(c.warn_when, st);
    if (warn && c.warn_text) text = c.warn_text;
    const led = warn ? '' : this._led(st);
    const sel = !warn && inList(c.selected_when, st);
    const al = ['left', 'right'].includes(c.align) ? c.align : '';
    const label = c.label || (!key && ent ? ent.attributes.friendly_name || '' : '');   // a reading with no label takes the entity name
    const icon = c.icon ? `<ha-icon icon="${esc(c.icon)}"></ha-icon>` : '';
    // On a reading an icon takes the place of the label: same height, same colour. A key keeps its large icon.
    const body = (icon && key ? `<div class="tx">${icon}</div>` : '')
      + (!key && icon ? `<div class="lab ico">${icon}${label ? esc(label) : ''}</div>` : label ? `<div class="lab">${esc(label)}</div>` : '') + (text !== '' ? `<div class="tx ${c.size === 'hero' ? 'hero' : c.size === 'large' ? 'large' : ''}">${esc(text)}</div>` : '');
    this.shadowRoot.innerHTML = `${this._style()}<${key ? 'button' : 'div'} class="p ${key ? 'key' : ''} ${c.size === 'hero' ? 'big' : ''} ${c.size === 'large' ? 'large' : ''} ${al} ${warn ? 'warn' : ''} ${sel ? 'sel' : ''}">${led ? `<div class="led c-${led}"></div>` : ''}${body}</${key ? 'button' : 'div'}>`;
    const el = this.shadowRoot.querySelector('.p');
    if (key || c.tap_action || c.entity) { el.style.cursor = 'pointer'; this._bind(el); }
  }
}
class MiesReading extends MiesPiece {
  static getStubConfig() { return { label: 'Label', text: 'Value' }; }
  getGridOptions() { const hero = this._c && this._c.size === 'hero'; return { columns: hero ? 12 : 4, rows: hero ? 2 : 1, min_columns: 2, min_rows: 1 }; }
}
class MiesKey extends MiesPiece {
  get _key() { return true; }
  static getStubConfig() { return { label: 'Key' }; }
  static getConfigForm() { return form(MiesPiece.schema(true)); }
  setConfig(c) { const { attribute, unit, decimals, since, hold_action, ...rest } = c; super.setConfig(rest); }
  getGridOptions() { return { columns: 4, rows: 1, min_columns: 2, min_rows: 1 }; }
}

/* ---------- round key ---------- */
// A 56 px circle: icon (default: the entity's own) or 1-4 characters, filled with a colour that follows a state.
// Name and state can sit left or right of the circle; the whole card is the tap target.
class MiesRound extends MiesBase {
  get _key() { return true; }
  static getStubConfig() { return { icon: 'mdi:power' }; }
  static getConfigForm() {
    return form([E('entity'), { name: 'icon', selector: { icon: {} } }, T('text'),
      { type: 'expandable', name: '', title: 'Label', schema: [T('label'), T('map'), SEL('position', OPT(['none', 'left', 'right']))] },
      { type: 'expandable', name: '', title: 'State', schema: [T('colour'), T('warn_when'), E('state_entity')] },
      { type: 'expandable', name: '', title: 'Actions', schema: [ACT('tap_action')] }],
    { icon: 'Empty = the entity icon', colour: 'One colour for on, home, playing and armed, or per state: on=green, off=blue. Colours: green, blue, orange, red', map: 'State shown beside the circle: on=On, off=Off', position: 'None shows only the circle', warn_when: 'Comma list, e.g. unavailable. Fills red' },
    { text: 'Text (replaces the icon, 1-4 characters)', map: 'Rename states (shown beside the circle)', state_entity: 'State entity (colour and warning follow this)' });
  }
  getGridOptions() { const side = this._c && ['left', 'right'].includes(this._c.position); return { columns: side ? 4 : 2, rows: 1, min_columns: 2, min_rows: 1 }; }
  _render() {
    const c = this._c, h = this._h; if (!c) return;
    const ent = h && c.entity && h.states[c.entity], own = sv(h, c.entity);
    const st = c.state_entity ? sv(h, c.state_entity) : own;
    const warn = inList(c.warn_when, st), col = warn ? '' : this._led(st, c.colour);
    const pos = ['left', 'right'].includes(c.position) ? c.position : '';
    const inner = c.text ? `<span class="tx">${esc(c.text)}</span>` : c.icon ? `<ha-icon icon="${esc(c.icon)}"></ha-icon>` : (ent ? '<ha-state-icon></ha-state-icon>' : '');
    const m = lookup(c.map, own);
    const side = pos && (c.label || m !== undefined) ? `<div class="side">${c.label ? `<div class="lab">${esc(c.label)}</div>` : ''}${m !== undefined ? `<div class="tx">${esc(m)}</div>` : ''}</div>` : '';
    this.shadowRoot.innerHTML = `${this._style()}<button class="r ${pos || 'solo'} ${warn ? 'warn' : ''}"><span class="disc ${col ? 'on c-' + col : ''}">${inner}</span>${side}</button>`;
    const si = this.shadowRoot.querySelector('ha-state-icon'); if (si) { si.hass = h; si.stateObj = ent; }
    this._bind(this.shadowRoot.querySelector('.r'));
  }
}

/* ---------- keypad ---------- */
// Code entry for an alarm panel: a display and 12 glyph keys. The typed digits live only in this card (shown as dots, never stored)
// and are sent as `code` with the arm or disarm service. Confirm arms when disarmed, otherwise disarms.
class MiesKeypad extends MiesBase {
  static getStubConfig() { return {}; }
  static getConfigForm() {
    return form([{ name: 'entity', selector: { entity: { domain: 'alarm_control_panel' } } }, T('label'), T('map'), SEL('arm', OPT(['away', 'home', 'night'])), T('warn_when')],
    { map: 'armed_away=Away, disarmed=Off', arm: 'What Confirm arms when disarmed', warn_when: 'Default: triggered, pending' },
    { entity: 'Alarm entity', arm: 'Arm mode', warn_when: 'Warning (red) when state is' });
  }
  getGridOptions() { return { columns: 6, rows: 5, min_columns: 4, min_rows: 5 }; }
  setConfig(c) { this._c = { ...c }; this._code = ''; this._msg = ''; this._sig = null; this._render(); }
  _touch() { clearTimeout(this._t); if (this._code) this._t = setTimeout(() => { this._code = ''; this._render(); }, 10000); }
  _flash(m) { this._msg = m; this._render(); clearTimeout(this._m); this._m = setTimeout(() => { this._msg = ''; this._render(); }, 2000); }
  _key(k) {
    const c = this._c, h = this._h; if (!h || !c.entity) return;
    if (k === 'C') { this._code = ''; }
    else if (k === 'OK') {
      const st = sv(h, c.entity), code = this._code, armed = !['disarmed', 'unknown', 'unavailable'].includes(st);
      if (armed && !code) return this._flash('Enter code');
      const svc = armed ? 'alarm_disarm' : 'alarm_arm_' + (c.arm || 'away'), data = { entity_id: c.entity }; if (code) data.code = code;
      this._code = '';
      Promise.resolve(h.callService('alarm_control_panel', svc, data)).catch(() => this._flash('Wrong code'));
    } else if (this._code.length < 8) this._code += k;
    this._touch(); this._render();
  }
  _render() {
    const c = this._c, h = this._h; if (!c || !h) return;
    const ent = c.entity && h.states[c.entity], st = ent ? ent.state : '';
    const warn = inList(c.warn_when || 'triggered,pending', st);
    const nice = x => lookup(c.map, x) ?? (x ? x.charAt(0).toUpperCase() + x.slice(1).replace(/_/g, ' ') : '');
    const label = c.label || (ent ? ent.attributes.friendly_name || '' : '');
    const text = this._msg || (this._code ? '\u25cf'.repeat(this._code.length) : nice(st));
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'].map(k => `<button class="p key" data-k="${k}"><div class="tx">${k === 'C' ? '\u00d7' : k === 'OK' ? '\u2713' : k}</div></button>`).join('');
    this.shadowRoot.innerHTML = `${this._style()}<div class="kp"><div class="dsp ${warn ? 'warn' : ''}">${label ? `<div class="lab">${esc(label)}</div>` : ''}<div class="tx">${esc(text)}</div></div>${keys}</div>`;
    this.shadowRoot.querySelectorAll('button').forEach(b => b.onclick = () => this._key(b.dataset.k));
  }
}

/* ---------- set ---------- */
/* ---------- scale ---------- */
class MiesScale extends MiesBase {
  static getStubConfig() { return { min: 0, max: 100, step: 25 }; }
  static getConfigForm() {
    const NUM = n => ({ name: n, selector: { number: { mode: 'box', step: 'any' } } });
    const AT = f => ({ name: f + '_attribute', selector: { attribute: {} }, context: { filter_entity: f } });
    return form([E('entity'), ATTR, T('label'),
      { type: 'expandable', name: '', title: 'Setpoint (triangle)', schema: [E('setpoint'), AT('setpoint'), NUM('setpoint_value')] },
      { type: 'expandable', name: '', title: 'Reference (thick line starts here)', schema: [E('reference'), AT('reference'), NUM('reference_value')] },
      { type: 'grid', name: '', schema: [NUM('min'), NUM('max'), NUM('step')] },
      { name: 'all_labels', selector: { boolean: {} } }, { name: 'interactive', selector: { boolean: {} } }, SEL('orientation', OPT(['vertical', 'horizontal'])), { name: 'reverse', selector: { boolean: {} } }],
    { reverse: 'Max at the bottom (left when horizontal), min at the top (right when horizontal). Touch and drag follow', step: 'Ticks at min, max and every step. Empty = ends only', setpoint_value: 'Used when no entity is set', reference_value: 'Used when no entity is set', all_labels: 'Off labels only min and max', interactive: 'Touch or drag the scale to set it. Writes the Setpoint entity, or else the Value entity: number, input number, light brightness, player volume, climate, cover, fan' },
    { entity: 'Value entity', attribute: 'Value attribute (empty = state)', setpoint: 'Entity', setpoint_attribute: 'Attribute (empty = state)', setpoint_value: 'Fixed value', reference: 'Entity', reference_attribute: 'Attribute (empty = state)', reference_value: 'Fixed value', step: 'Step', all_labels: 'Label every step', reverse: 'Reverse the scale', interactive: 'Interactive (touch or drag to set)' });
  }
  _ids() { const c = this._c || {}; return [c.entity, c.state_entity, c.setpoint, c.reference]; }
  // What an interactive scale writes: the Setpoint entity if there is one, else the Value entity.
  _write(x) {
    const c = this._c, h = this._h, id = c.setpoint || c.entity, at = c.setpoint ? c.setpoint_attribute : c.attribute; if (!id || !h) return;
    const d = id.split('.')[0], call = (s, data) => h.callService(d, s, { entity_id: id, ...data });
    if ((d === 'input_number' || d === 'number') && !at) call('set_value', { value: x });
    else if (d === 'media_player' && (!at || at === 'volume_level')) call('volume_set', { volume_level: x });
    else if (d === 'light' && (!at || at === 'brightness')) { if (x <= 0) call('turn_off', {}); else call('turn_on', { brightness: Math.round(x) }); }
    else if (d === 'light' && at === 'color_temp_kelvin') call('turn_on', { color_temp_kelvin: Math.round(x) });
    else if (d === 'climate' && (!at || at === 'temperature')) call('set_temperature', { temperature: x });
    else if (d === 'cover' && (!at || at === 'current_position')) call('set_cover_position', { position: Math.round(x) });
    else if (d === 'fan' && (!at || at === 'percentage')) call('set_percentage', { percentage: Math.round(x) });
    else console.warn('mies-scale: interactive does not know how to set', id, at || '(state)');
  }
  _wire(vert, min, max, span, step, at) {
    const sc = this.shadowRoot.querySelector('.sc.i'); if (!sc) return;
    const lb = vert && this._c.label ? 28 : 0, PP = f => vert ? `calc(6px + ${lb}px + (100% - 12px - ${lb}px)*${f})` : `calc(16px + (100% - 32px)*${f})`;
    const rv = !!this._c.reverse, mk = sc.querySelector(this._c.setpoint ? 'em' : 'b'), nm = sc.querySelector('.n'), base = nm ? nm.textContent : '';
    const val = ev => { const r = sc.getBoundingClientRect(), p = vert ? (r.bottom - lb - 6 - ev.clientY) / (r.height - 12 - lb) : (ev.clientX - r.left - 16) / (r.width - 32); let x = min + Math.max(0, Math.min(1, rv ? 1 - p : p)) * span; const st = step > 0 ? step : span / 100; x = min + Math.round((x - min) / st) * st; return Math.round(Math.min(max, Math.max(min, x)) * 1e6) / 1e6; };
    const show = x => { const f = rv ? 1 - (x - min) / span : (x - min) / span; mk.style[vert ? 'bottom' : 'left'] = PP(f); if (nm) nm.textContent = `${base}  ${this._fmt(x)}`; };
    sc.onpointerdown = ev => { this._drag = true; sc.setPointerCapture(ev.pointerId); this._x = val(ev); show(this._x); };
    sc.onpointermove = ev => { if (this._drag) { this._x = val(ev); show(this._x); } };
    sc.onpointerup = sc.onpointercancel = ev => { if (!this._drag) return; this._drag = false; this._sig = null; if (ev.type === 'pointerup') this._write(this._x); else { this._render(); } };
  }
  // A vertical scale with no rows of its own takes the full height of a panel.
  get fillRows() { const c = this._c || {}; return c.orientation !== 'horizontal' && typeof (c.grid_options || {}).rows !== 'number'; }
  getGridOptions() { return this._c && this._c.orientation === 'horizontal' ? { columns: 6, rows: 1, min_columns: 2, min_rows: 1 } : { columns: 2, rows: 3, min_columns: 2, min_rows: 2 }; }
  _n(id, attr, fixed) { const h = this._h; if (id) { const v = parseFloat(sv(h, id, attr)); return isNaN(v) ? null : v; } const f = parseFloat(fixed); return isNaN(f) ? null : f; }
  _render() {
    const c = this._c, h = this._h; if (!c || this._drag) return;
    const min = +(c.min ?? 0), max = +(c.max ?? 100), span = max - min || 1, vert = c.orientation !== 'horizontal';
    const rv = !!c.reverse, pos = x => x === null ? null : (f => rv ? 1 - f : f)(Math.max(0, Math.min(1, (x - min) / span)));   // place along the drawn axis: reversed puts max where min would be
    const ia = !!c.interactive; let v = pos(this._n(c.entity, c.attribute)), sp = pos(this._n(c.setpoint, c.setpoint_attribute, c.setpoint_value));
    if (ia) { if (c.setpoint) { if (sp === null) sp = 0; } else if (v === null) v = 0; }
    const rf = pos(this._n(c.reference, c.reference_attribute, c.reference_value));
    const lb = vert && c.label ? 28 : 0, P = p => vert ? `calc(6px + ${lb}px + (100% - 12px - ${lb}px)*${p})` : `calc(16px + (100% - 32px)*${p})`, at = p => vert ? `bottom:${P(p)}` : `left:${P(p)}`;
    const step = parseFloat(c.step), dec = (String(c.step ?? '').split('.')[1] || '').length;
    const ticks = [0, 1]; if (step > 0 && span / step <= 200) { ticks.length = 0; for (let i = 0, n = Math.round(span / step); i <= n; i++) ticks.push(Math.min(1, i * step / span)); if (ticks[ticks.length - 1] < 1) ticks.push(1); }
    const fmt = x => { const r = Math.round(x * 1e6) / 1e6, t = Math.abs(r).toLocaleString(h && h.locale && h.locale.language, { minimumFractionDigits: dec, maximumFractionDigits: dec }); return min < 0 && r !== 0 ? (r > 0 ? '+' : '\u2212') + t : (r === 0 ? '0' : t); };
    this._fmt = fmt;
    const last = ticks.length - 1;
    const tk = ticks.map(p => `<u style="${at(rv ? 1 - p : p)}"></u>`).join('');
    const tx = ticks.map((p, i) => { const d = rv ? 1 - p : p, e0 = d === 0, e1 = d === 1; return (c.all_labels || i === 0 || i === last) ? `<span class="t ${!vert && e0 ? 'lo' : !vert && e1 ? 'hi' : ''}" style="${vert ? `bottom:${P(d)}` : `left:${e0 ? '16px' : e1 ? 'calc(100% - 16px)' : P(d)}`}">${esc(fmt(min + p * span))}</span>` : ''; }).join('');
    const line = rf !== null && v !== null ? (() => { const lo = Math.min(rf, v), hi = Math.max(rf, v); return vert ? `<s style="bottom:${P(lo)};height:calc((100% - 12px - ${lb}px)*${hi - lo})"></s>` : `<s style="left:${P(lo)};width:calc((100% - 32px)*${hi - lo})"></s>`; })() : '';
    this.shadowRoot.innerHTML = `${this._style()}<div class="sc ${vert ? 'v' : 'h'} ${ia ? 'i' : ''}" style="--lb:${lb}px"><i></i>${tk}${line}${v === null ? '' : `<b style="${at(v)}"></b>`}${sp === null ? '' : `<em style="${at(sp)}"></em>`}${tx}${c.label ? `<span class="n">${esc(c.label)}</span>` : ''}</div>`;
    if (ia) this._wire(vert, min, max, span, step);
  }
}

/* ---------- music ---------- */
// Every Music Assistant player is found by its mass_player_type attribute; the active one is playing, then buffering, then paused.
const maPlayers = (h, sel) => {
  const list = Array.isArray(sel) ? sel : String(sel || '').split(',').map(x => x.trim()).filter(Boolean);
  const ids = list.length ? list : Object.keys(h.states).filter(id => id.startsWith('media_player.') && h.states[id].attributes.mass_player_type);
  return ids.map(id => h.states[id]).filter(Boolean);
};
const RANK = { playing: 0, buffering: 1, paused: 2 };
const activeOf = (h, sel) => maPlayers(h, sel).filter(e => e.state in RANK).sort((a, b) => RANK[a.state] - RANK[b.state])[0];
// The local proxy picture works from the browser; the remote one can be a device address that refuses it.
const picOf = e => e.attributes.entity_picture_local || e.attributes.entity_picture || '';

// Cover of whatever Music Assistant plays on any of its players, with an optional title and artist caption.
class MiesPlaying extends MiesBase {
  static getStubConfig() { return {}; }
  static getConfigForm() {
    return form([{ name: 'players', selector: { entity: { multiple: true, domain: 'media_player' } } },
      SEL('caption', [{ value: 'none', label: 'None' }, { value: 'title', label: 'Title' }, { value: 'artist', label: 'Title and artist' }]),
      { type: 'grid', name: '', schema: [{ name: 'controls', selector: { boolean: {} } }, { name: 'volume', selector: { boolean: {} } }] },
      { name: 'skip', selector: { number: { mode: 'box', min: 0, max: 600 } } },
      { name: 'loading', selector: { entity: { domain: 'script' } } },
      { type: 'expandable', name: '', title: 'Actions', schema: [ACT('tap_action')] }],
    { players: 'Empty = every Music Assistant player', caption: 'Shown under the cover', controls: 'Previous, play/pause and next keys for the player that is playing', skip: 'Seconds. Adds a back and a forward key around play/pause, only while the item can be sought (podcasts, tracks; not radio). Empty or 0 = off', volume: 'A touch scale for the volume of the player that is playing', loading: 'Shows Loading while this script runs' },
    { players: 'Players', caption: 'Caption', controls: 'Transport keys', skip: 'Skip seconds', volume: 'Volume scale', loading: 'Loading script' });
  }
  set hass(h) { this._h = h; (this._kids || []).forEach(k => { k.hass = h; }); const sig = this._signature(); if (sig !== this._sig) { this._sig = sig; this._render(); } }
  // Transport keys and a volume scale are ordinary mies-key and mies-scale cards pointed at the active player. They are kept while that player stays the same, so a drag is not interrupted.
  // Can the item be sought? The player says so, and the item has a length (a live radio stream has none).
  _seekable(a) { const n = +(this._c || {}).skip; return n > 0 && !!a && (((a.attributes.supported_features || 0) & 2) !== 0) && +a.attributes.media_duration > 0; }
  _skip(sign) {
    const h = this._h, a = this._a && h && h.states[this._a], n = +this._c.skip; if (!a) return;
    const t = a.attributes, now = a.state === 'playing' && t.media_position_updated_at ? (Date.now() - Date.parse(t.media_position_updated_at)) / 1000 : 0;
    const pos = Math.max(0, Math.min(+t.media_duration - 1, (+t.media_position || 0) + Math.max(0, now) + sign * n));
    h.callService('media_player', 'media_seek', { entity_id: this._a, seek_position: Math.round(pos) });
  }
  _controls(ctl, id) {
    const c = this._c, sk = this._seekable(this._h && this._h.states[id]), k = [id, !!c.controls, !!c.volume, sk ? +c.skip : 0].join('|');
    if (this._ck !== k) {
      this._ck = k; this._kids = [];
      const mk = (tag, cfg) => { const el = document.createElement(tag); el.setConfig(cfg); if (this._h) el.hass = this._h; this._kids.push(el); return el; };
      const row = document.createElement('div'); row.className = 'tr';
      const n = +c.skip, ic = (d, g) => [5, 10, 30, 60].includes(n) ? `mdi:${d}-${n}` : g;
      if (c.controls) [['mdi:skip-previous', 'media_previous_track'], sk && [ic('rewind', 'mdi:rewind'), -1], ['mdi:play-pause', 'media_play_pause'], sk && [ic('fast-forward', 'mdi:fast-forward'), 1], ['mdi:skip-next', 'media_next_track']].filter(Boolean).forEach(([icon, svc]) => {
        const el = mk('mies-key', typeof svc === 'number' ? { icon } : { icon, tap_action: { action: 'perform-action', perform_action: 'media_player.' + svc, target: { entity_id: id } } });
        if (typeof svc === 'number') el.addEventListener('click', () => this._skip(svc));   // the target depends on where the item is now, so it is worked out at the touch
        row.appendChild(el); });
      if (sk) row.style.gridTemplateColumns = 'repeat(5,1fr)';
      this._row = row;
      this._vol = c.volume ? mk('mies-scale', { label: 'Level', entity: id, attribute: 'volume_level', min: 0, max: 1, orientation: 'horizontal', reference_value: 0, interactive: true }) : null;
    }
    if (c.controls) ctl.appendChild(this._row);
    if (this._vol) { const w = document.createElement('div'); w.className = 'vl'; w.appendChild(this._vol); ctl.appendChild(w); }
  }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 3 }; }
  _signature() {
    const h = this._h, c = this._c || {}; if (!h) return '';
    const a = activeOf(h, c.players), l = c.loading && h.states[c.loading], t = a && a.attributes;
    return [a && a.entity_id, a && a.state, this._seekable(a), t && t.media_title, t && t.media_artist, a && picOf(a), l && l.state].join('|');
  }
  _render() {
    const c = this._c, h = this._h; if (!c || !h) return;
    const a = activeOf(h, c.players), loading = c.loading && sv(h, c.loading) === 'on', sq = 'style="height:auto;aspect-ratio:1/1"';
    this._a = a && a.entity_id;
    let box, cap = '';
    if (loading || !a) box = `<button class="p key" ${sq}><div class="lab">${loading ? 'Loading' : 'Nothing playing'}</div></button>`;
    else {
      const t = a.attributes, pic = picOf(a);
      box = `<button class="p key" ${sq}>${pic ? `<img class="art" src="${esc(h.hassUrl ? h.hassUrl(pic) : pic)}">` : '<div class="tx"><ha-icon icon="mdi:music"></ha-icon></div>'}</button>`;
      if (c.caption && c.caption !== 'none' && t.media_title) cap = `<div class="cap"><div class="tx">${esc(t.media_title)}</div>${c.caption === 'artist' && t.media_artist ? `<div class="lab">${esc(t.media_artist)}</div>` : ''}</div>`;
    }
    const want = a && !loading && (c.controls || c.volume);
    this.shadowRoot.innerHTML = `${this._style()}<style>.ctl{display:flex;flex-direction:column;gap:8px;margin-top:8px}.tr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.vl{height:56px}</style>${box}${cap}${want ? '<div class="ctl"></div>' : ''}`;
    if (want) this._controls(this.shadowRoot.querySelector('.ctl'), a.entity_id); else { this._ck = ''; this._kids = []; }
    const el = this.shadowRoot.querySelector('.p'), img = this.shadowRoot.querySelector('img');
    if (img) img.onerror = () => { const alt = a.attributes.entity_picture; if (alt && img.dataset.t !== '1') { img.dataset.t = '1'; img.src = alt; } };
    el.onclick = () => this._do(c.tap_action || { action: 'more-info' }, this._a);
  }
}

// Favourites of one kind from Music Assistant, newest added first, paged. Tapping a tile plays it: through the script if one is set, else on the chosen player, else on the active (or first) Music Assistant player.
class MiesShelf extends MiesBase {
  static getStubConfig() { return { kind: 'album', per_page: 8, columns: 4 }; }
  static getConfigForm() {
    const NUM = (n, min, max) => ({ name: n, selector: { number: { mode: 'box', min, max } } });
    return form([SEL('kind', OPT(['radio', 'album', 'podcast', 'playlist'])), { type: 'grid', name: '', schema: [NUM('per_page', 1, 25), NUM('columns', 2, 6)] },
      { name: 'player', selector: { entity: { domain: 'media_player' } } }, { name: 'script', selector: { entity: { domain: 'script' } } }, T('config_entry_id')],
    { per_page: 'Tiles per page, at most 25', player: 'Empty = the active Music Assistant player, else the first one', script: 'Optional. Runs with media_id (the URI) and media_type, instead of playing directly', config_entry_id: 'Empty = looked up automatically (needs admin)' },
    { kind: 'Show', per_page: 'Tiles per page', columns: 'Tiles per row', player: 'Play on', script: 'Play script (optional)', config_entry_id: 'Music Assistant config entry id' });
  }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 4 }; }
  setConfig(c) { this._c = { ...c }; this._page = 0; this._items = null; this._k = ''; this._at = 0; this._render(); this._load(); }
  connectedCallback() { super.connectedCallback && super.connectedCallback(); this._vis = () => { if (!document.hidden) this._load(); }; document.addEventListener('visibilitychange', this._vis); this._load(); }
  disconnectedCallback() { super.disconnectedCallback && super.disconnectedCallback(); document.removeEventListener('visibilitychange', this._vis); }
  set hass(h) { const f = !this._h; this._h = h; const sig = this._signature(); if (sig !== this._sig || f) { this._sig = sig; this._render(); } this._load(); }
  _signature() { const h = this._h; return h ? maPlayers(h).map(e => e.entity_id + e.state + (e.attributes.media_content_id || '') + (e.attributes.media_album_name || '')).join('#') : ''; }
  async _load() {
    const c = this._c, h = this._h; if (!c || !h) return;
    const per = Math.max(1, Math.min(25, +c.per_page || 8)), k = [c.kind, per, this._page, c.config_entry_id].join('|'); if (k === this._k && Date.now() - this._at < 60000) return; this._k = k; this._at = Date.now();   // reloads at most once a minute, so new favourites show up without a refresh button
    try {
      let id = c.config_entry_id;
      if (!id) { if (!this._entry) { const r = await h.callWS({ type: 'config_entries/get', domain: 'music_assistant' }); this._entry = r && r[0] && r[0].entry_id; } id = this._entry; }
      if (!id) throw new Error('config entry');
      const r = await h.callWS({ type: 'call_service', domain: 'music_assistant', service: 'get_library', return_response: true,
        service_data: { config_entry_id: id, media_type: c.kind || 'album', favorite: true, limit: per + 1, offset: this._page * per, order_by: 'timestamp_added_desc' } });
      if (k !== this._k) return;
      const items = (r.response && r.response.items) || []; this._more = items.length > per; this._items = items.slice(0, per); this._err = '';
    } catch (e) { if (k !== this._k) return; this._items = []; this._more = false; this._err = 'Set the Music Assistant config entry id'; }
    this._render();
  }
  _render() {
    const c = this._c, h = this._h; if (!c || !h) return;
    if (!this._items) { this.shadowRoot.innerHTML = this._style(); return; }
    const cols = Math.max(2, Math.min(6, +c.columns || 4)), kind = c.kind || 'album';
    const act = maPlayers(h).filter(e => e.state === 'playing' || e.state === 'buffering');
    const hit = it => act.some(e => { const t = e.attributes; if (t.media_content_id === it.uri) return true; if (it.media_type === 'album') { const ar = (it.artists && it.artists[0] && it.artists[0].name) || ''; return t.media_album_name === it.name && (!ar || t.media_album_artist === ar || t.media_artist === ar); } return false; });
    const tiles = this._items.map((it, i) => `<button class="p key tile ${hit(it) ? 'sel' : ''}" data-i="${i}" title="${esc(it.name)}">${it.image ? `<img class="art" loading="lazy" src="${esc(it.image)}">` : `<div class="tx">${esc(it.name)}</div>`}</button>`).join('');
    const pg = this._page > 0 || this._more ? `<div class="pg"><button class="disc" data-d="-1" style="${this._page > 0 ? '' : 'visibility:hidden'}">\u2039</button><span class="lab">${this._page + 1}</span><button class="disc" data-d="1" style="${this._more ? '' : 'visibility:hidden'}">\u203a</button></div>` : '';
    this.shadowRoot.innerHTML = `${this._style()}${this._err ? `<div class="lab">${esc(this._err)}</div>` : ''}<div class="sh" style="--n:${cols}">${tiles}</div>${pg}`;
    this.shadowRoot.querySelectorAll('.tile').forEach(b => b.onclick = () => { const it = this._items[+b.dataset.i]; if (c.script) h.callService('script', 'turn_on', { entity_id: c.script, variables: { media_id: it.uri, media_type: kind } }); else { const p = c.player || (activeOf(h) || maPlayers(h)[0] || {}).entity_id; if (p) h.callService('music_assistant', 'play_media', { entity_id: p, media_id: it.uri, media_type: kind }); } });
    this.shadowRoot.querySelectorAll('.pg .disc').forEach(b => b.onclick = () => { this._page = Math.max(0, this._page + +b.dataset.d); this._load(); });
  }
}

/* ---------- title ---------- */
class MiesTitle extends MiesBase {
  static getStubConfig() { return { text: 'Title' }; }
  static getConfigForm() { return form([T('text'), { type: 'grid', name: '', schema: [SEL('size', OPT(['normal', 'hero'])), SEL('align', OPT(['left', 'center', 'right'])), SEL('line', OPT(['none', 'underneath', 'beside', 'vertical']))] }], { size: 'Hero needs two grid rows', line: 'Vertical: no text, a line down the middle that takes the full height' }, { size: 'Text size', align: 'Alignment', line: 'Line' }); }
  // A vertical rule is one column wide and, with no rows of its own, takes the full height of a panel.
  get fillRows() { const c = this._c || {}; return c.line === 'vertical' && typeof (c.grid_options || {}).rows !== 'number'; }
  getGridOptions() { return this._c && this._c.line === 'vertical' ? { columns: 1, rows: 3, min_columns: 1, min_rows: 1 } : { columns: 12, rows: this._c && this._c.size === 'hero' ? 2 : 1, min_columns: 2, min_rows: 1 }; }
  _render() {
    const c = this._c; if (!c) return;
    if (c.line === 'vertical') { this.shadowRoot.innerHTML = `${this._style()}<div class="ttl vr"><span class="vl"></span></div>`; return; }
    const al = ['center', 'right'].includes(c.align) ? c.align : 'left', ln = ['none', 'beside'].includes(c.line) ? c.line : 'underneath', tx = String(c.text ?? '').trim();
    const bar = '<span class="ln"></span>', t = `<span class="tt">${esc(tx)}</span>`;
    // No text: one continuous line, whatever the alignment.
    const body = !tx ? (ln === 'none' ? '' : ln === 'beside' ? bar : '') : ln === 'beside' ? (al === 'left' ? `${t}${bar}` : al === 'right' ? `${bar}${t}` : `${bar}${t}${bar}`) : t;
    this.shadowRoot.innerHTML = `${this._style()}<div class="ttl ${al} ${c.size === 'hero' ? 'hero' : ''} ${ln === 'underneath' ? 'under' : ''} ${tx ? '' : 'nt'}">${body}</div>`;
  }
}

/* ---------- list ---------- */
// A list of rows. Batteries finds the sensors itself; List in an attribute prints a list that a sensor keeps (name and area).
class MiesList extends MiesBase {
  static getStubConfig() { return { source: 'entities', entities: [] }; }
  static getConfigForm() {
    const NUM = n => ({ name: n, selector: { number: { mode: 'box', step: 'any' } } });
    return form([
      { name: 'source', selector: { select: { mode: 'dropdown', options: [{ value: 'entities', label: 'Entities I pick' }, { value: 'battery', label: 'Batteries (found by itself)' }, { value: 'attribute', label: 'A list in an attribute' }] } } },
      { type: 'expandable', name: '', title: 'Entities I pick', expanded: true, schema: [{ name: 'entities', selector: { object: { multiple: true, label_field: 'entity', description_field: 'name', fields: { entity: { required: true, selector: { entity: {} } }, name: { selector: { text: {} } } } } } }, T('strip'), T('map'), NUM('decimals'), T('warn_when'),
        { name: 'tap', selector: { select: { mode: 'dropdown', options: [{ value: 'more-info', label: 'More info' }, { value: 'toggle', label: 'Toggle' }, { value: 'none', label: 'Nothing' }] } } }] },
      { type: 'expandable', name: '', title: 'Batteries', schema: [T('device_class'), NUM('below'), NUM('rows')] },
      { type: 'expandable', name: '', title: 'A list in an attribute', schema: [E('entity'), { name: 'attribute', selector: { attribute: {} }, context: { filter_entity: 'entity' } }] },
      { type: 'grid', name: '', schema: [{ name: 'columns', selector: { number: { min: 1, max: 4, mode: 'box' } } }, SEL('align', OPT(['left', 'center', 'right']))] },
      T('empty')],
    { entities: 'Each row: an entity and, if you like, its own name (v.1, v.2)', strip: 'Text cut out of every name, e.g. Valves open', columns: 'Entities side by side. Default 1', map: 'on=Open, off=Closed', decimals: 'Empty = as the entity reports it', device_class: 'Default: battery', below: 'Only rows below this number. Empty = all', rows: 'Most rows shown, default 10', warn_when: 'Comma list or numbers, e.g. on, <15. Batteries default: <15. Applies to every source except an attribute list', empty: 'Shown when there is nothing to list. Default: All good', attribute: 'A list of names, or of items with name and area' },
    { source: 'What to list', entities: 'Entities', strip: 'Remove from names', columns: 'Columns (side by side)', map: 'Rename states', decimals: 'Decimals', device_class: 'Device class', below: 'Only below', rows: 'Rows', warn_when: 'Warning (red) when value is', tap: 'Tap on a row', entity: 'Entity', attribute: 'Attribute', empty: 'Text when empty' });
  }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 4 }; }
  _rows() {
    const c = this._c, h = this._h; if (!c || !h) return [];
    if (!c.source || c.source === 'entities') {
      const dec = parseInt(c.decimals);
      const cut = String(c.strip ?? '').trim();
      return (Array.isArray(c.entities) ? c.entities : []).map(x => typeof x === 'string' ? { entity: x } : x || {}).map(x => h.states[x.entity] ? { id: x.entity, e: h.states[x.entity], nm: String(x.name ?? '').trim() } : null).filter(Boolean).map(r => {
        const st = r.e.state, num = parseFloat(st), u = r.e.attributes.unit_of_measurement, m = lookup(c.map, st);
        const txt = m ?? (!isNaN(num) && !isNaN(dec) ? num.toFixed(dec) : (st === 'unavailable' || st === 'unknown' ? st : st));
        const fn = r.e.attributes.friendly_name || r.id;
        return { id: r.id, name: r.nm || (cut ? fn.split(cut).join('').replace(/\s+/g, ' ').trim() || fn : fn), value: txt + (m === undefined && u ? ' ' + u : ''), n: st };
      });
    }
    if (c.source === 'attribute') {
      const v = c.entity && sv(h, c.entity, c.attribute); const arr = Array.isArray(v) ? v : [];
      return arr.map(x => typeof x === 'object' && x ? { name: x.name ?? '', side: x.area ?? '' } : { name: String(x), side: '' });
    }
    const dc = String(c.device_class || 'battery').trim(), below = parseFloat(c.below);
    return Object.keys(h.states).filter(id => id.startsWith('sensor.') && h.states[id].attributes.device_class === dc).map(id => ({ id, e: h.states[id], n: parseFloat(h.states[id].state) }))
      .filter(r => !isNaN(r.n) && (isNaN(below) || r.n < below)).sort((a, b) => a.n - b.n)
      .map(r => ({ id: r.id, name: r.e.attributes.friendly_name || r.id, value: Math.round(r.n) + (r.e.attributes.unit_of_measurement ? ' ' + r.e.attributes.unit_of_measurement : ''), n: r.n }));
  }
  set hass(h) { this._h = h; const sig = JSON.stringify(this._rows()); if (sig !== this._sig) { this._sig = sig; this._render(); } }
  _render() {
    const c = this._c; if (!c || !this._h) return;
    const all = this._rows(), max = (!c.source || c.source === 'entities') ? Infinity : Math.max(1, parseInt(c.rows) || 10), shown = all.slice(0, max), warn = c.warn_when === undefined || c.warn_when === '' ? (c.source === 'battery' ? '<15' : '') : c.warn_when, tap = c.tap || 'more-info';
    const cols = Math.max(1, Math.min(4, parseInt(c.columns) || 1)), al = ['center', 'right'].includes(c.align) ? c.align : 'left', cc = cols > 1 ? ' c' : '';
    const body = shown.length ? shown.map((r, i) => {
      const w = r.id && r.n !== undefined && inList(warn, String(r.n)), inner = `<span class="a">${esc(r.name)}</span>` + (r.value !== undefined ? `<span class="v">${esc(r.value)}</span>` : r.side ? `<span class="b">${esc(r.side)}</span>` : '');
      return r.id && tap !== 'none' ? `<button class="li${cc} ${w ? 'warn' : ''}" data-i="${i}">${inner}</button>` : `<div class="li${cc} ${w ? 'warn' : ''}">${inner}</div>`;
    }).join('') + (all.length > shown.length ? `<div class="li more">+${all.length - shown.length} more</div>` : '') : `<div class="li none">${esc(c.empty || 'All good')}</div>`;
    this.shadowRoot.innerHTML = `${this._style()}<div class="ls ${al}" style="--n:${cols}">${body}</div>`;
    this.shadowRoot.querySelectorAll('button.li').forEach(b => b.onclick = () => this._do({ action: tap }, shown[+b.dataset.i].id));
  }
}

/* ---------- panel ---------- */
// The panel reuses HA's own stack editor (add / edit / move cards tabs), so every nested card stays editable in the visual editor. A card's width in the panel is a field in that card's own editor.
// HA loads that editor lazily, and in a fresh browser nothing has asked for it yet. Building a stack card through the card helpers makes HA load it.
const stackEditorEl = async () => {
  const wait = (name, ms) => Promise.race([customElements.whenDefined(name), new Promise(r => setTimeout(r, ms))]);
  if (!customElements.get('hui-stack-card-editor')) {
    try { const hp = window.loadCardHelpers && await window.loadCardHelpers(); if (hp) hp.createCardElement({ type: 'vertical-stack', cards: [] }); } catch (e) { /* try the next way */ }
    await wait('hui-vertical-stack-card', 4000);
    const st = customElements.get('hui-vertical-stack-card');
    if (st && st.getConfigElement) { try { const el = await st.getConfigElement(); if (el) return el; } catch (e) { /* fall through */ } }
    await wait('hui-stack-card-editor', 3000);
  }
  return customElements.get('hui-stack-card-editor') ? document.createElement('hui-stack-card-editor') : null;
};
// Home Assistant's own condition editor. It is only loaded together with a card editor that uses it, so ask for the conditional card's.
const conditionsEditor = async () => {
  if (customElements.get('ha-card-conditions-editor')) return true;
  try {
    const hp = window.loadCardHelpers && await window.loadCardHelpers(); if (hp) hp.createCardElement({ type: 'conditional', conditions: [], card: { type: 'vertical-stack', cards: [] } });
    const cls = customElements.get('hui-conditional-card'); if (cls && cls.getConfigElement) await cls.getConfigElement();
  } catch (e) { console.warn('mies-panel: condition editor', e); }
  return !!customElements.get('ha-card-conditions-editor');
};
const inPanelEditor = el => { for (let n = el; n; n = n.parentNode || n.host) if (n.localName === 'mies-panel-editor') return true; return false; };
// The "Visibility" block of a card's form. ha-form builds it for the schema type mies_visibility.
class MiesVisibilityField extends HTMLElement {
  set hass(h) { this._hass = h; if (this._ed) this._ed.hass = h; }
  set data(v) { this._d = Array.isArray(v) ? v : []; if (this._ed) this._ed.conditions = this._d; }
  set label(v) { this._label = v; if (this._x) this._x.header = v; }
  connectedCallback() { this._build(); }
  async _build() {
    const show = inPanelEditor(this); this.style.display = show ? 'block' : 'none';
    if (!show || this._x) return;
    const x = this._x = document.createElement('ha-expansion-panel'); x.outlined = true; x.header = this._label || 'Visibility';
    const body = document.createElement('div'); body.style.padding = '4px 0 12px'; body.textContent = 'Loading\u2026'; x.appendChild(body); this.appendChild(x);
    if (!await conditionsEditor()) { body.textContent = "Home Assistant's condition editor did not load. Reload the page, or use the code editor."; return; }
    const ed = this._ed = document.createElement('ha-card-conditions-editor'); ed.hass = this._hass; ed.conditions = this._d || [];
    ed.addEventListener('value-changed', ev => { ev.stopPropagation(); this.data = ev.detail.value; this.dispatchEvent(new CustomEvent('value-changed', { detail: { value: this._d.length ? this._d : undefined }, bubbles: true, composed: true })); });
    const hint = document.createElement('p'); hint.textContent = 'The card shows when all conditions are met. No conditions: always shown.'; hint.style.cssText = 'margin:0 0 4px;color:var(--secondary-text-color)';
    body.textContent = ''; body.append(hint, ed);
  }
}
if (!customElements.get('ha-form-mies_visibility')) customElements.define('ha-form-mies_visibility', MiesVisibilityField);
const cardName = (c, i) => String(c.label || c.text || c.entity || (c.type || 'card').replace('custom:mies-', '')) ;
class MiesPanelEditor extends HTMLElement {
  setConfig(c) { this._c = { ...c }; this._push(); }
  set hass(h) { this._hass = h; if (this._ed) this._ed.hass = h; if (this._f) this._f.hass = h; }
  set lovelace(l) { this._ll = l; if (this._ed) this._ed.lovelace = l; }
  _emit(c) { delete c.title; delete c.widths; this._c = c; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: c }, bubbles: true, composed: true })); }
  async _push() {
    if (!this._ed && !this._failed) { this._ed = await stackEditorEl(); if (!this._ed) { this._failed = true; } else { this._ed.hass = this._hass; this._ed.lovelace = this._ll; this._ed.addEventListener('config-changed', ev => { ev.stopPropagation(); const c = { ...this._c, cards: ev.detail.config.cards }; delete c.title; this._emit(c); }); this.appendChild(this._ed); } }
    if (!this._c) return;
    if (this._failed && !this._msg) { this._msg = document.createElement('p'); this._msg.textContent = "Home Assistant's card list editor did not load. Reload the page, or use the code editor."; this.appendChild(this._msg); }
    if (!this._f) {
      const f = this._f = document.createElement('ha-form');
      f.schema = [{ name: 'transparent', selector: { boolean: {} } }];
      f.computeLabel = () => 'Transparent (no background, no inset)';
      f.hass = this._hass;
      f.addEventListener('value-changed', ev => { ev.stopPropagation(); const c = { ...this._c }; if (ev.detail.value.transparent) c.transparent = true; else delete c.transparent; this._emit(c); });
      this.insertBefore(f, this.firstChild);
    }
    this._f.data = { transparent: !!this._c.transparent };
    if (this._ed) this._ed.setConfig({ type: 'vertical-stack', cards: this._c.cards || [] });
  }
}

// A panel builds its cards inside Home Assistant's own card wrapper (hui-card), as stacks do. The wrapper applies each card's visibility conditions, with every condition type the editor offers.
class MiesPanel extends MiesBase {
  static getStubConfig() { return { cards: [] }; }
  static async getConfigElement() { return document.createElement('mies-panel-editor'); }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 4, min_rows: 2 }; }
  getCardSize() { return 2; }
  constructor() { super(); this.connectedWhileHidden = true; }   // stay attached while hidden, so conditions keep being watched and the panel can come back
  setConfig(c) { this._c = { ...c, cards: Array.isArray(c.cards) ? c.cards : [] }; this._build(); }
  set preview(v) { this._preview = v; this._layout(); }
  get preview() { return this._preview; }
  set hass(h) { this._h = h; (this._cells || []).forEach(w => { w._card.hass = h; }); this._layout(); }
  // Children sit on the same 56 px / 8 px lattice as a section, counted in this panel's columns. Columns: the child's own grid_options, else the size the child asks for. Rows: the size the child asks for, else its grid_options.
  async _build() {
    const c = this._c, token = this._tok = {}; if (!c) return;
    const helpers = !customElements.get('hui-card') && window.loadCardHelpers ? await window.loadCardHelpers() : null; if (token !== this._tok) return;
    this._cells = c.cards.map(cfg => {
      let el;
      try {
        if (customElements.get('hui-card')) { el = document.createElement('hui-card'); if (this._h) el.hass = this._h; el.preview = false; el.config = cfg; el.load(); }
        else { el = helpers.createCardElement(cfg); if (this._h) el.hass = this._h; }
      } catch (e) { el = document.createElement('div'); el.className = 'lab'; el.textContent = 'Card unavailable'; }
      const w = document.createElement('div'); w.className = 'c'; w._card = el; w._cfg = cfg; w.appendChild(el);
      // A card inside changed its visibility: lay the panel out again.
      el.addEventListener('card-visibility-changed', ev => { ev.stopPropagation(); this._layout(); });
      el.addEventListener('card-updated', ev => { ev.stopPropagation(); this._shown = null; this._layout(); });
      return w;
    });
    this.shadowRoot.innerHTML = this._style() + `<div class="pn ${c.transparent ? 'bare' : ''}"><div class="body"><div class="none lab" style="grid-column:1/-1"></div></div></div>`;
    const body = this.shadowRoot.querySelector('.body'); this._cells.forEach(w => body.appendChild(w));
    this._shown = null; this._layout();
  }
  _layout() {
    const c = this._c, body = this.shadowRoot.querySelector('.body'); if (!c || !body || !this._cells) return;
    const vis = this._cells.map(w => !w._card.hidden), sig = vis.join() + !!this._preview;
    if (sig === this._shown) return; this._shown = sig;
    const n = Math.max(1, Math.min(48, +(c.grid_options && c.grid_options.columns) || 12));
    const cells = this._cells.filter((w, i) => { w.style.display = vis[i] ? '' : 'none'; return vis[i]; });
    cells.forEach(w => {
      const el = w._card, inner = el._element || el;
      const g = el.localName === 'hui-card' ? el.getGridOptions() : { ...((el.getGridOptions && el.getGridOptions()) || {}), ...(w._cfg.grid_options || {}) };
      const cols = Math.max(1, Math.min(n, typeof g.columns === 'number' ? g.columns : n)), fill = !!inner.fillRows || g.rows === 'fill', rows = typeof g.rows === 'number' && !inner.fillRows ? Math.max(1, g.rows) : 1;
      w.style.gridColumn = `span ${cols}`; w.style.gridRow = `span ${rows}`; w._it = { cols, rows, fill };
    });
    // A card that fills (a vertical scale) spans every row of the panel below the cards that come before it: count the rows the other cards take, the way the grid places them.
    let gridRows = '';
    const its = cells.map(w => w._it), fills = cells.filter(w => w._it.fill);
    if (fills.length) {
      // Cards before the first fill (a title, say) sit above it. The fills are then laid as tall as can be; cards that fit beside them set how many rows that is. A card too wide to sit beside them, and all after it, go below.
      const BIG = 1000, occ = new Set(), free = (r, c0, w, h) => { for (let a = r; a < r + h; a++) for (let b = c0; b < c0 + w; b++) if (occ.has(a + ',' + b)) return false; return true; }, mark = (r, c0, w, h) => { for (let a = r; a < r + h; a++) for (let b = c0; b < c0 + w; b++) occ.add(a + ',' + b); };
      let r = 0, c0 = 0, end = 0, below = false;
      const put = i => { for (let guard = 0; guard < 30000; guard++) { if (c0 + i.cols > n) { r++; c0 = 0; continue; } if (free(r, c0, i.cols, i.rows)) { mark(r, c0, i.cols, i.rows); if (r < BIG) end = Math.max(end, r + i.rows); else below = true; c0 += i.cols; break; } c0++; } };
      const first = its.findIndex(i => i.fill);
      its.slice(0, first).forEach(put);
      const r0 = first > 0 ? end : 0;
      its.filter(i => i.fill).forEach(i => { for (let x = 0; x + i.cols <= n; x++) if (free(r0, x, i.cols, BIG)) { mark(r0, x, i.cols, BIG); break; } });
      r = r0; c0 = 0; end = r0;
      its.slice(first).filter(i => !i.fill).forEach(put);
      const nf = end - r0 || 4;
      // Nothing below them: one stretchy last row lets the fills reach the bottom of a panel that is taller than its cards.
      if (!below) { gridRows = `repeat(${r0 + nf},minmax(56px,auto)) minmax(0,1fr)`; fills.forEach(w => { w.style.gridRow = `${r0 + 1} / -1`; }); }
      else fills.forEach(w => { w.style.gridRow = `${r0 + 1} / span ${nf}`; });
    }
    body.style.setProperty('--n', n); body.style.gridTemplateRows = gridRows;
    const none = body.querySelector(':scope > .none');
    none.style.display = cells.length ? 'none' : ''; none.textContent = c.cards.length ? 'All cards hidden by their visibility' : 'No cards';
    // Nothing to show: the whole panel steps aside, with no gap. Never while editing, so it stays reachable.
    const hide = c.cards.length > 0 && !cells.length && !this._preview;
    if (hide !== this.hidden) { this.hidden = hide; this.style.display = hide ? 'none' : ''; this.dispatchEvent(new CustomEvent('card-visibility-changed', { detail: { value: !hide }, bubbles: true, composed: true })); }
  }
}


/* ---------- graph ---------- */
// History as thin smooth lines, no grid. Entities with the same unit share a chart. Each chart has a ruler baseline (ticks below), its time ends, then its legend below it.
const GCOL = { blue: 'var(--mies-led-blue,#2f6fa8)', orange: 'var(--mies-led-orange,#b4601f)', green: 'var(--mies-led-green,#4f7a4d)', red: 'var(--mies-led-red,#a63d32)', ink: 'var(--k-ink)', grey: 'var(--k-dim)' };
const GORDER = ['blue', 'orange', 'green', 'red'];
const GRAPH_CSS = `.g{background:var(--k-panel);padding:8px 16px 16px}.g .grp{padding-top:32px}.g .grp:first-child{padding-top:8px}.g .grp.dual,.g .grp.dual:first-child{padding-top:26px}
.g .ch{padding-bottom:10px}.g .pl{position:relative}.g .zero{stroke:var(--k-dim);stroke-width:1;stroke-dasharray:3 3;vector-effect:non-scaling-stroke}.g .gd{stroke:var(--k-dim);stroke-width:1;stroke-dasharray:1 4;stroke-linecap:round;vector-effect:non-scaling-stroke}.g .zl{position:absolute;left:8px;transform:translateY(-50%);padding-right:6px;background:var(--k-panel);font-size:calc(11px*var(--s));letter-spacing:.08em;color:var(--k-dim)}.g .zl.rg{left:auto;right:8px;padding:0 0 0 6px}.g svg{display:block;width:100%;overflow:visible}.g .ln{fill:none;stroke-width:2;vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}
.g .base{stroke:var(--k-line);stroke-width:1;vector-effect:non-scaling-stroke}.g .tk{stroke:var(--k-line);stroke-width:1;vector-effect:non-scaling-stroke}
.g .vs{position:absolute;top:0;left:0;width:0;border-left:1px solid var(--k-line)}.g .vs.rg{left:auto;right:0;border-left:0;border-right:1px solid var(--k-line)}
.g .vt{position:absolute;left:-5px;width:5px;height:0;border-top:1px solid var(--k-line)}.g .vt.mj{left:-10px;width:10px}.g .vt.rg{left:100%}.g .vt.rg.mj{left:100%}
.g .uc{position:absolute;top:-18px;left:0;font-size:calc(11px*var(--s));letter-spacing:.16em;text-transform:uppercase;color:var(--k-dim);white-space:nowrap}.g .uc.rg{left:auto;right:0}
.g .xa{display:flex;justify-content:space-between;font-size:calc(11px*var(--s));letter-spacing:.08em;color:var(--k-dim)}
.g .lg{display:flex;flex-wrap:wrap;gap:4px 24px;margin-top:12px}.g .it{min-width:0}.g .it .lab{display:flex;align-items:center;gap:8px}.g .smp{width:16px;height:0;border-top:2px solid;flex:none}.g .none{color:var(--k-dim)}`;
const nice = x => { const p = Math.pow(10, Math.floor(Math.log10(x))), f = x / p; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p; };
const isMul = (a, m) => Math.abs(a / m - Math.round(a / m)) < 1e-6;
// Monotone cubic through the points: smooth, and never overshoots the data.
const smoothPath = P => {
  const n = P.length; if (n < 2) return '';
  const dx = [], m = [], t = [];
  for (let i = 0; i < n - 1; i++) { dx[i] = P[i + 1][0] - P[i][0] || 1e-6; m[i] = (P[i + 1][1] - P[i][1]) / dx[i]; }
  t[0] = m[0]; t[n - 1] = m[n - 2]; for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
  for (let i = 0; i < n - 1; i++) { if (m[i] === 0) { t[i] = t[i + 1] = 0; continue; } const a = t[i] / m[i], b = t[i + 1] / m[i], q = a * a + b * b; if (q > 9) { const k = 3 / Math.sqrt(q); t[i] = k * a * m[i]; t[i + 1] = k * b * m[i]; } }
  let d = `M${P[0][0].toFixed(2)},${P[0][1].toFixed(2)}`;
  for (let i = 0; i < n - 1; i++) { const h3 = dx[i] / 3; d += `C${(P[i][0] + h3).toFixed(2)},${(P[i][1] + t[i] * h3).toFixed(2)} ${(P[i + 1][0] - h3).toFixed(2)},${(P[i + 1][1] - t[i + 1] * h3).toFixed(2)} ${P[i + 1][0].toFixed(2)},${P[i + 1][1].toFixed(2)}`; }
  return d;
};
class MiesGraph extends MiesBase {
  static getStubConfig() { return { hours: 24, entities: [] }; }
  static getConfigForm() {
    const N = { number: { mode: 'box', step: 'any' } };
    return form([
      { name: 'entities', selector: { object: { multiple: true, label_field: 'entity', description_field: 'name', fields: { entity: { required: true, selector: { entity: {} } }, name: { selector: { text: {} } }, color: { selector: { select: { mode: 'dropdown', options: Object.keys(GCOL) } } }, min: { selector: N }, max: { selector: N } } } } },
      { type: 'grid', name: '', schema: [{ name: 'hours', selector: { number: { min: 1, max: 720, mode: 'box' } } }, { name: 'rows', selector: { number: { min: 1, max: 8, mode: 'box' } } }] },
      { type: 'grid', name: '', schema: [{ name: 'ticks_y', selector: N }, { name: 'ticks_x', selector: N }, SEL('guides', OPT(['none', 'horizontal', 'vertical', 'both']))] }],
    { entities: 'All entities share one chart. The first unit gets the ruler on the left, a second unit the ruler on the right; a third unit gets a chart of its own below. Each row: entity, name, colour (blue, orange, green, red, ink, grey) and the range. Range: min default 0 (or the lowest value if below 0), max default the highest value', hours: 'Hours shown. Default 24', rows: 'Height of the chart in rows of 56 px. Default 2', ticks_y: 'Long mark on the left ruler every this many units. Empty = automatic', ticks_x: 'Long mark on the time ruler every this many hours. Empty = automatic', guides: 'Dotted lines across the chart at the long marks. Default none' },
    { entities: 'Entities', hours: 'Hours to show', rows: 'Chart height (rows)', ticks_y: 'Long mark every (units)', ticks_x: 'Long mark every (hours)', guides: 'Guide lines' });
  }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 4 }; }
  getCardSize() { return 4; }
  setConfig(c) { this._c = { ...c }; this._data = null; this._ent = (Array.isArray(c.entities) ? c.entities : []).map(x => typeof x === 'string' ? { entity: x } : x || {}).filter(x => x.entity); this._render(); this._load(); }
  set hass(h) { const first = !this._h; this._h = h; if (first) this._load(); const sig = this._ent.map(x => h.states[x.entity] ? h.states[x.entity].state : '').join('|'); if (sig !== this._sig) { this._sig = sig; this._render(); } }
  connectedCallback() { this._t = setInterval(() => this._load(), 300000); }
  disconnectedCallback() { clearInterval(this._t); }
  async _load() {
    const h = this._h, c = this._c; if (!h || !c || !this._ent.length) return;
    const hours = Math.max(1, +c.hours || 24), end = new Date(), start = new Date(end - hours * 3600e3), tok = this._ltok = {};
    try {
      const r = await h.callWS({ type: 'history/history_during_period', start_time: start.toISOString(), end_time: end.toISOString(), entity_ids: this._ent.map(x => x.entity), minimal_response: true, no_attributes: true, significant_changes_only: false });
      if (tok !== this._ltok) return;
      const B = 96, span = end - start, out = {};
      for (const id of Object.keys(r || {})) {
        const sum = new Array(B).fill(0), cnt = new Array(B).fill(0);
        for (const e of r[id]) { const v = parseFloat(e.s ?? e.state), t = e.lu ? e.lu * 1000 : Date.parse(e.last_updated || e.last_changed); if (isNaN(v) || isNaN(t)) continue; const b = Math.min(B - 1, Math.max(0, Math.floor((t - start) / span * B))); sum[b] += v; cnt[b]++; }
        const raw = sum.map((x, i) => cnt[i] ? [i / (B - 1), x / cnt[i]] : null).filter(Boolean);
        out[id] = raw.map((p, i) => { const a = raw[Math.max(0, i - 1)][1], z = raw[Math.min(raw.length - 1, i + 1)][1]; return [p[0], (a + p[1] + z) / 3]; });
      }
      this._data = out; this._render();
    } catch (e) { console.warn('mies-graph: no history', e); }
  }
  _render() {
    const c = this._c, h = this._h; if (!c) return;
    const hours = Math.max(1, +c.hours || 24), rws = Math.max(1, +c.rows || 2), H = rws * 56 + (rws - 1) * 8;
    const gl = []; this._ent.forEach(x => { const st = h && h.states[x.entity], u = (st && st.attributes.unit_of_measurement) || ''; let g = gl.find(q => q.u === u); if (!g) gl.push(g = { u, items: [] }); g.items.push({ ...x, st }); });
    const charts = gl.length ? [gl.slice(0, 2), ...gl.slice(2).map(g => [g])] : [];
    const step = [1, 2, 3, 6, 12, 24, 48, 168].find(s => hours / s <= 8) || 168;
    const tx = +c.ticks_x > 0 && hours / +c.ticks_x <= 200 ? +c.ticks_x : (hours >= 48 ? 24 : step * 2);
    const gm = ['horizontal', 'vertical', 'both'].includes(c.guides) ? c.guides : 'none', gH = gm === 'horizontal' || gm === 'both', gV = gm === 'vertical' || gm === 'both';
    const fmt = n => { const a = Math.abs(n), k = a < 10 ? 10 : 1; return (Math.round(n * k) / k).toLocaleString(h && h.locale && h.locale.language); };
    const lab = hours % 24 === 0 && hours >= 48 ? `\u2212${hours / 24} d` : `\u2212${hours} h`;
    const colOf = (i, k) => GCOL[String(i.color || '').toLowerCase()] || GCOL[GORDER[k % GORDER.length]];
    // One axis per unit: its range, its marks (short every minor step, long every major step).
    const axis = (g, major) => {
      const pts = g.items.map(i => (this._data && this._data[i.entity]) || []), all = pts.flat().map(p => p[1]), num = k => g.items.map(i => i[k]).filter(v => v !== undefined && v !== '' && !isNaN(+v)).map(Number);
      let lo = num('min').length ? Math.min(...num('min')) : all.length ? Math.min(0, ...all) : 0, hi = num('max').length ? Math.max(...num('max')) : all.length ? Math.max(...all) : 1;
      if (hi <= lo) hi = lo + 1;
      const M = major > 0 ? major : nice((hi - lo) / 4), pw = Math.pow(10, Math.floor(Math.log10(M))), mn = (hi - lo) / (M / (Math.round(M / pw) === 2 ? 4 : 5)) > 150 ? M : M / (Math.round(M / pw) === 2 ? 4 : 5);
      const marks = []; for (let k = Math.ceil(lo / mn - 1e-9); k <= Math.floor(hi / mn + 1e-9); k++) { const v = k * mn; marks.push({ v, mj: isMul(v, M) }); }
      return { g, pts, lo, hi, marks, Y: v => Math.max(0, Math.min(100, 100 - (v - lo) / (hi - lo) * 100)) };
    };
    const body = charts.map(gs => {
      const ax = gs.map((g, i) => axis(g, i === 0 ? +c.ticks_y : 0)), dual = ax.length > 1, a0 = ax[0];
      let ci = 0; ax.forEach(a => { a.cs = a.g.items.map(i => colOf(i, ci++)); });
      const paths = ax.map(a => a.pts.map((p, k) => p.length > 1 ? `<path class="ln" style="stroke:${a.cs[k]}" d="${smoothPath(p.map(q => [q[0] * 100, a.Y(q[1])]))}"/>` : '').join('')).join('');
      const tick = 800 / H, tick2 = 1300 / H, xt = new Map();
      for (let t = 0; t <= hours + 1e-9; t += step) xt.set(+t.toFixed(4), false);
      for (let t = 0; t <= hours + 1e-9; t += tx) xt.set(+t.toFixed(4), true);
      const X = t => 100 - t / hours * 100;
      const tk = [...xt].map(([t, mj]) => `<line class="tk" x1="${X(t).toFixed(2)}" x2="${X(t).toFixed(2)}" y1="100" y2="${(100 + (mj ? tick2 : tick)).toFixed(2)}"/>`).join('');
      const gd = (gH ? a0.marks.filter(m => m.mj && m.v > a0.lo + 1e-9).map(m => `<line class="gd" x1="0" x2="100" y1="${a0.Y(m.v).toFixed(2)}" y2="${a0.Y(m.v).toFixed(2)}"/>`).join('') : '') + (gV ? [...xt].filter(([t, mj]) => mj && t > 0 && t < hours).map(([t]) => `<line class="gd" x1="${X(t).toFixed(2)}" x2="${X(t).toFixed(2)}" y1="0" y2="100"/>`).join('') : '');
      const zero = a0.lo < 0 && a0.hi > 0;   // a range that crosses zero gets a dashed zero line, so plus and minus read
      const zl = ax.map((a, i) => a.lo < 0 && a.hi > 0 && (i === 0 || dual) ? `<span class="zl ${i ? 'rg' : ''}" style="top:${(a.Y(0) / 100 * H).toFixed(1)}px">0</span>` : '').join('');
      const rl = ax.map((a, i) => `<span class="vs ${i ? 'rg' : ''}" style="height:${H}px"></span>` + a.marks.map(m => `<i class="vt ${m.mj ? 'mj' : ''} ${i ? 'rg' : ''}" style="top:${(a.Y(m.v) / 100 * H).toFixed(1)}px"></i>`).join('')).join('');
      const cap = dual ? ax.map((a, i) => a.g.u ? `<span class="uc ${i ? 'rg' : ''}">${esc(a.g.u)}</span>` : '').join('') : '';
      const lg = ax.map(a => a.g.items.map((i, k) => { const nm = String(i.name || (i.st && i.st.attributes.friendly_name) || i.entity).trim(), v = i.st ? i.st.state : '\u2013', n = parseFloat(v); return `<div class="it"><div class="lab"><span class="smp" style="border-top-color:${a.cs[k]}"></span>${esc(nm)}</div><div class="tx">${esc(!isNaN(n) ? fmt(n) : v)}${a.g.u ? ' ' + esc(a.g.u) : ''}</div></div>`; }).join('')).join('');
      return `<div class="grp ${dual ? 'dual' : ''}"><div class="ch"><div class="pl"><svg viewBox="0 0 100 100" preserveAspectRatio="none" height="${H}">${gd}${zero ? `<line class="zero" x1="0" x2="100" y1="${a0.Y(0).toFixed(2)}" y2="${a0.Y(0).toFixed(2)}"/>` : ''}${paths}<line class="base" x1="0" x2="100" y1="100" y2="100"/>${tk}</svg>${rl}${zl}${cap}</div></div><div class="xa"><span>${lab}</span><span>now</span></div><div class="lg">${lg}</div></div>`;
    }).join('');
    this.shadowRoot.innerHTML = `${this._style()}<style>${GRAPH_CSS}</style><div class="g">${body || '<div class="none lab">No entities</div>'}</div>`;
  }
}

const REG = [['mies-reading', MiesReading, 'Mies reading', 'Information: label over text, LED when on'], ['mies-key', MiesKey, 'Mies key', 'Action: a square key'], ['mies-round', MiesRound, 'Mies round key', 'Action: a 56 px round key with an icon or short text'], ['mies-scale', MiesScale, 'Mies scale', 'Read-only scale with marker and target'], ['mies-keypad', MiesKeypad, 'Mies keypad', 'Code entry for an alarm panel'], ['mies-title', MiesTitle, 'Mies title', 'Section title with a rule'], ['mies-list', MiesList, 'Mies list', 'Low batteries, or a list kept in a sensor attribute'], ['mies-panel', MiesPanel, 'Mies panel', 'A panel that holds other cards, each with its own width'], ['mies-playing', MiesPlaying, 'Mies playing', 'The cover of what Music Assistant plays'], ['mies-shelf', MiesShelf, 'Mies shelf', 'Favourites from Music Assistant as cover tiles'], ['mies-graph', MiesGraph, 'Mies graph', 'History as thin lines, no grid']];
if (!customElements.get('mies-panel-editor')) customElements.define('mies-panel-editor', MiesPanelEditor);
window.customCards = window.customCards || [];
for (const [tag, cls, name, description] of REG) { if (!customElements.get(tag)) customElements.define(tag, cls); window.customCards.push({ type: tag, name, description, preview: true }); }
console.info(`%c MIES CARDS %c ${VERSION} `, 'background:#151515;color:#fff', 'background:#e3e1db;color:#151515');
