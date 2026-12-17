from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':980,'height':760});errs=[]
    pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/mies-theme/test/harness.html');pg.wait_for_timeout(500)
    r=pg.evaluate("""()=>{const o={};for(const t of['mies-reading','mies-key','mies-scale','mies-title','mies-round','mies-playing','mies-shelf','mies-keypad','mies-list']){const C=customElements.get(t);const f=C.getConfigForm();o[t]=f.schema.length+' fields, labels ok:'+f.schema.every(s=>s.type||f.computeLabel(s))}
      document.querySelectorAll('mies-key')[0].shadowRoot.querySelectorAll('button').length;o.calls=JSON.stringify(calls);return o}""")
    print(r,errs);pg.screenshot(path='/tmp/harness.png',full_page=True)
