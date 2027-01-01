"""Exercise browser journeys against local files or a published release."""
import json
import os
from playwright.sync_api import sync_playwright, expect

base = 'https://hasnainchavhan.github.io/' if os.getenv('PUBLIC')=='true' else 'http://127.0.0.1:8040/'
errors = []

def goto(app):
    print('Testing',app,flush=True)
    p.goto(base+'tools/?app='+app)
    expect(p.locator('#switch')).to_have_value(app)
    expect(p.locator('#controls input, #controls textarea').first).to_be_visible(timeout=20000)
    p.set_viewport_size(dict(width=375,height=820))
    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),app
    p.set_viewport_size(dict(width=1300,height=940))

def click(label):
    p.get_by_role('button',name=label,exact=True).first.click()

def upload(text,n=0):
    p.locator('input[type=file]').nth(n).set_input_files(dict(name='data.csv',mimeType='text/csv',buffer=text.encode()))

def shows(text):
    expect(p.locator('#output')).to_contain_text(text,timeout=22000)

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    p = browser.new_page()
    p.set_default_timeout(7000)
    p.on('pageerror',lambda exc: errors.append(str(exc)))
    try:
        p.goto(base)
        expect(p.locator('.project .demo-link')).to_have_count(19)
        click('Browser tools')
        expect(p.locator('.project:visible')).to_have_count(13)
        goto('codelens-bi')
        shows('2010-12')
        p.screenshot(path='desktop.png')
        p.set_viewport_size(dict(width=375,height=840))
        p.screenshot(path='mobile.png',full_page=True)
        click('2010-12')
        shows('2010-12-01')
        upload('date,market,orders,units,revenue\n2025-01-01,Shop,3,5,27.18')
        shows('27.18')
        goto('ledgerbridge')
        header='reference,currency,amount\n'
        upload(header+'a,INR,15.22')
        upload(header+'a,INR,17.32',1)
        click('Reconcile')
        shows('2.10')
        with p.expect_download():
            click('Export JSON')
        upload(header+'a,INR,1.345')
        click('Reconcile')
        expect(p.locator('#notice')).to_contain_text('decimal')
        for app in ['aegisrisk','aegisml']:
            goto(app)
            shows('ROC AUC')
            upload('label,probability\n1,0.5\n0,0.1')
            shows('100.0%')
            p.locator('input[type=range]').press('ArrowRight')
            shows('51%')
        goto('nexusrag')
        upload('policies\nOrders close Friday')
        p.locator('input[type=search]').fill('Orders')
        click('Retrieve passages')
        shows('Friday')
        goto('kira-local')
        upload('one\nsecond line')
        click('Open reader')
        click('Next')
        shows('Line 2')
        goto('kira-routine')
        p.locator('input[type=text]').fill('Check calendar')
        click('Add daily task')
        click('Complete')
        p.reload()
        shows('Undo')
        with p.expect_download():
            click('Export calendar')
        goto('distro-orchestra')
        p.locator('textarea').fill('excellent wonderful great\nxyzabc')
        click('Analyze reviews')
        shows('xyzabc')
        goto('algolab')
        p.locator('input').fill('3,1,2')
        click('Start trace')
        click('Finish')
        assert p.locator('.tile').all_text_contents()==['1','2','3']
        goto('sentinel-audit')
        upload(json.dumps(dict(auditReportVersion=2,vulnerabilities={'package':dict(severity='high',isDirect=True,fixAvailable=True)})))
        shows('Available')
        goto('parksight')
        shows('Locations')
        print(p.locator('#output strong').first.inner_text())
        p.route('https://api.data.gov.sg/**',lambda route:route.abort())
        goto('parksmart-pro')
        shows('Archived snapshot')
        click('Save')
        shows('Remove')
        goto('codeatlas')
        p.locator('input[type=text]').fill('HasnainChavhan/HasnainChavhan.github.io')
        click('Load tree')
        shows('index.html')
        assert not errors,errors
    finally:
        print(p.locator('#notice').inner_text(),errors)
        browser.close()
