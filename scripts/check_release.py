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
                   for path in ['index.html','tools/app.js','tools/core.js','tools/workspace.css']):
                break
        except OSError:
            pass
        sleep(10)
    else:
        raise RuntimeError('Pages has not served the expected version yet.')
    urls=set(urljoin(site,p) for p in re.findall('class="demo-link" href="([^"]+)"', Path('index.html').read_text()) if not p.startswith('tools/'))
    with ThreadPoolExecutor(6) as pool:
        assert all(list(pool.map(check,sorted(urls))))
