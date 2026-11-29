import sys, json, os
from playwright.sync_api import sync_playwright
out=sys.argv[1]; port=sys.argv[2]; base=f'http://localhost:{port}'
os.makedirs(out,exist_ok=True)
paths=[f'/{l}{p}' for l in ['kk','ru','en'] for p in ['','/education','/experience','/beyond','/contact']]+['/abc','/xx/contact','/en/unknown']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w,tag in [(1280,'d'),(375,'m')]:
        pg=b.new_page(viewport={'width':w,'height':800})
        for path in paths:
            pg.goto(base+path); pg.wait_for_timeout(300)
            html=pg.evaluate("document.documentElement.outerHTML")
            open(f"{out}/{tag}{path.replace('/','_')}.html",'w').write(f"<!--title:{pg.title()}-->\n"+html)
        # interactions
        pg.goto(base+'/ru/contact'); pg.wait_for_timeout(300); pg.locator('form button[type=submit]').click(); pg.wait_for_timeout(200)
        open(f'{out}/{tag}_state_form_errors.html','w').write(pg.evaluate("document.querySelector('main').outerHTML"))
        if w==375:
            pg.goto(base+'/kk'); pg.wait_for_timeout(300); pg.locator('.menu-button').click(); pg.wait_for_timeout(200)
            open(f'{out}/{tag}_state_menu_open.html','w').write(pg.evaluate("document.querySelector('header').outerHTML"))
        pg.goto(base+'/en/education'); pg.wait_for_timeout(300); pg.get_by_role('button',name='ҚАЗ').click(); pg.wait_for_timeout(300)
        open(f'{out}/{tag}_state_switch.txt','w').write(pg.url+' '+pg.title()+' '+pg.evaluate('document.documentElement.lang'))
    b.close()
print(len(os.listdir(out)),'snapshots')
