"""Verify the published directory and the public HTML entry points."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import re
from time import sleep
from urllib.request import urlopen
from urllib.parse import urljoin

site = 'https://hasnainchavhan.github.io/'

def fetch(url):
    with urlopen(url, timeout=85) as response:
        if response.status != 200:
            raise RuntimeError(response.status)
        return response.read()

def check(url):
    for i in range(2):
        try:
            page=fetch(url)
            if b'<html' in page.lower() and b"service unavailable" not in page.lower()[:400]:
                print('Reached', url, flush=True)
                return True
        except OSError as exc:
            print(url, type(exc).__name__, str(exc)[:90], flush=True)
        sleep(4)
    return False

if __name__ == '__main__':
    for attempt in range(24):
        try:
            if all(fetch(site+path).strip()==Path(path).read_bytes().strip()
                   for path in ['index.html','tools/app.js','tools/companions.js','tools/pages.css','tools/index.html','tools/sw.js','tools/directory.js']):
                break
        except OSError:
            pass
        sleep(10)
    else:
        raise RuntimeError('Pages has not served the expected version yet.')
    urls=set(urljoin(site,p) for p in re.findall('data-hosted="true" [^>]*href="([^"]+)"', Path('index.html').read_text()) if not p.startswith('tools/'))
    with ThreadPoolExecutor(6) as pool:
        assert all(list(pool.map(check,sorted(urls))))
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='chrome')
        failures = []
        for url in sorted(urls):
            page = browser.new_page()
            try:
                page.goto(url, wait_until='domcontentloaded', timeout=90000)
                page.locator('button:visible, textarea:visible, input:visible, select:visible').first.wait_for(timeout=45000)
                print('Interactive control', url, page.title(), flush=True)
            except Exception as exc:
                print('Failed', url, type(exc).__name__, page.title(), flush=True)
                failures.append(url)
            finally:
                page.close()
        browser.close()
        assert not failures, failures
