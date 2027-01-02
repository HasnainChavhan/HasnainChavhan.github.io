"""Test discovery, clean links, legacy bookmarks, browser privacy and offline use."""
import os, tempfile, pathlib
from playwright.sync_api import sync_playwright, expect

base = 'https://hasnainchavhan.github.io/' if os.getenv('PUBLIC') == 'true' else 'http://127.0.0.1:8040/'
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    ctx = browser.new_context(viewport={'width':1440, 'height':960})
    page = ctx.new_page()
    page.set_default_timeout(18000)
    errors = []
    page.on('pageerror',lambda exc:errors.append(str(exc)))
    page.on('console',lambda msg: print(msg.text[:130]) if msg.type=='error' else None)
    def go(path=''):
        page.goto(base+'tools/'+path)
    def click(label):
        page.get_by_role('button',name=label,exact=True).first.click()
    try:
        go()
        expect(page.locator('#cards article')).to_have_count(19)
        page.screenshot(path='hub.png')
        page.set_viewport_size({'width':390,'height':850})
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.screenshot(path='phone.png')
        page.get_by_label('Search apps').fill('sales')
        expect(page.locator('#cards')).to_contain_text('CodeLens BI')
        click('Save CodeLens BI')
        page.get_by_text('Favorites',exact=True).first.click()
        page.reload()
        expect(page.locator('#cards article')).to_have_count(1)
        expect(page.locator('#connection')).to_contain_text('Offline access ready',timeout=40000)
        go('?app=codelens-bi#workspace')
        expect(page).to_have_url(base+'tools/codelens-bi/#workspace')
        expect(page.locator('#output')).to_contain_text('2010-12')
        page.locator('#navlinks a[href="#report"]').click()
        page.on('dialog', lambda d: d.accept('April totals') if d.type=='prompt' else d.accept())
        click('Save report')
        expect(page.locator('#report')).to_contain_text('Saved on this device')
        go('#saved')
        page.reload()
        expect(page.locator('#reports')).to_contain_text('April totals')
        second=browser.new_context()
        other=second.new_page()
        other.goto(base+'tools/#saved')
        expect(other.locator('#reports')).to_contain_text('Choose Save report')
        second.close()
        ctx.set_offline(True)
        page.get_by_text('April totals',exact=True).click()
        expect(page.locator('#report')).to_contain_text('2010-12')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        go('#saved')
        click('Delete')
        expect(page.locator('#reports')).to_contain_text('Choose Save report')
        go('codeatlas/')
        with tempfile.TemporaryDirectory() as tmp:
            directory=pathlib.Path(tmp)
            (directory/'sample.py').write_text('print(42)')
            (directory/'.env').write_text('excluded')
            page.locator('input[type=file]').set_input_files(pathlib.Path(tmp).resolve(),timeout=32000)
            expect(page.locator('#output')).to_contain_text('sample.py')
            expect(page.locator('#output')).not_to_contain_text('.env')
        go('algolab/')
        page.locator('#controls input').fill('4,3,2,1')
        click('Start trace')
        click('Finish')
        assert page.locator('.tile').all_text_contents()==['1','2','3','4']
        keys=page.evaluate('async()=> (await (await caches.open("mhc-tools-offline-v1")).keys()).map(x=>x.url)')
        assert all(url.startswith(base+'tools/') and '?' not in url for url in keys)
        assert not errors, errors
        print('All 19 cards, favorites, legacy links, offline snapshots, profile isolation and offline sorting verified.')
    finally:
        print(page.url,errors)
        page.screenshot(path='last.png')
        browser.close()
