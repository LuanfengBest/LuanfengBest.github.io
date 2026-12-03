#!/usr/bin/env python3
"""Export only published portfolio pages and reviewed public assets for Pages."""
from concurrent.futures import ThreadPoolExecutor
from html import escape
from pathlib import Path, PurePosixPath
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
import json
import re
import shutil
import tempfile
import time
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SOURCE = 'https://luanfeng-portfolio.luanfengwei.workers.dev'
TARGET = 'https://luanfengbest.github.io'
OUTPUT = ROOT / 'public'
ALLOWED_ASSET_TYPES = {'.js', '.css', '.png', '.jpg', '.jpeg', '.svg', '.webp', '.json', '.txt', '.html', '.woff', '.woff2'}


def safe_path(path):
    if not isinstance(path, str) or not path.startswith('/') or path.startswith('//'):
        raise ValueError('Expected a same-origin absolute path')
    parts = urlsplit(path)
    if parts.query or parts.fragment or '%' in path or '\\' in path or any(p in ('.', '..') for p in path.split('/')):
        raise ValueError('Unsafe export path')
    if path.startswith(('/api/', '/studio/', '/.')):
        raise ValueError('Private and API routes must not be exported')
    return path


def download(path, allow_404=False):
    for attempt in range(3):
        try:
            with urlopen(Request(SOURCE + path, headers={'User-Agent': 'Luanfeng-Portfolio-Pages-Sync/1.0'}), timeout=40) as response:
                if urlsplit(response.url).netloc != urlsplit(SOURCE).netloc:
                    raise ValueError('Unexpected redirect outside the public site')
                if response.headers.get('Content-Length') and int(response.headers['Content-Length']) > 15_000_000:
                    raise ValueError('Unexpectedly large public asset')
                data = response.read(15_000_001)
                if len(data) > 15_000_000:
                    raise ValueError('Public asset exceeds size limit')
                return data
        except Exception:
            if attempt == 2:
                raise
            time.sleep(attempt + 1)


def published_state(data):
    state = json.loads(data)
    if not isinstance(state.get('changes'), dict) or type(state.get('publishedRevision')) is not int:
        raise ValueError('Invalid published content snapshot')
    if set(state) - {'changes', 'publishedRevision', 'editorMigrationPending'} or state.get('editorMigrationPending'):
        raise ValueError('Unexpected or incomplete CMS response')
    return {'changes': state['changes'], 'publishedRevision': state['publishedRevision']}


def transform(path, data, state):
    if PurePosixPath(path).suffix not in {'.html', '.js', '.xml', '.txt'} and not path.endswith('/'):
        return data
    text = data.decode('utf-8')
    if path.endswith(('.html', '/')):
        text = text.replace('href="' + SOURCE, 'href="' + TARGET).replace('content="' + SOURCE, 'content="' + TARGET)
        text = re.sub(r'<script\b[^>]*\bid=["\']portfolio-published-content["\'][^>]*>[\s\S]*?</script\s*>', '', text, flags=re.I)
        payload = json.dumps(state, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
        if '</head>' in text:
            text = text.replace('</head>', '<script id="portfolio-published-content" type="application/json">' + payload + '</script>\n</head>', 1)
    if path.endswith('assistant.js'):
        for endpoint in ('/api/assistant/status', '/api/assistant'):
            text = text.replace("fetch('" + endpoint + "'", "fetch('" + SOURCE + endpoint + "'")
        text = text.replace("credentials: 'same-origin'", "credentials: 'omit'")
    if path.endswith(('.js', '.html')):
        text = text.replace("fetch('/api/cms/published'", "fetch('/assets/published-content.json'")
    return text.encode('utf-8')


def export():
    manifest = json.loads((ROOT / 'public-assets.json').read_text())
    for path in manifest:
        safe_path(path)
        if not path.startswith('/assets/') or PurePosixPath(path).suffix not in ALLOWED_ASSET_TYPES:
            raise ValueError('Only reviewed public asset types can be exported')
    state = published_state(download('/api/cms/published'))
    sitemap = ET.fromstring(download('/sitemap.xml'))
    routes = []
    for node in sitemap.iter():
        if node.tag.endswith('}loc') or node.tag == 'loc':
            url = urlsplit(node.text)
            if url.scheme != 'https' or url.netloc != urlsplit(SOURCE).netloc or url.query or url.fragment:
                raise ValueError('Sitemap contains an unexpected origin')
            routes.append(safe_path(url.path))
    if '/' not in routes or '/projects/' not in routes or len(routes) > 100:
        raise ValueError('Missing or unexpected public routes')
    paths = sorted(set(routes + manifest))
    with tempfile.TemporaryDirectory(prefix='portfolio-pages-', dir=ROOT) as folder:
        staged = Path(folder)
        def save(path):
            data = transform(path, download(path), state)
            file = staged / path.lstrip('/')
            if path.endswith('/'):
                file /= 'index.html'
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_bytes(data)
        with ThreadPoolExecutor(max_workers=8) as pool:
            list(pool.map(save, paths))
        final_state = published_state(download('/api/cms/published'))
        if final_state != state:
            raise ValueError('Published content changed during export. Retry to keep a consistent snapshot.')
        (staged / 'assets/published-content.json').write_text(json.dumps(state, ensure_ascii=False), encoding='utf-8')
        (staged / '.nojekyll').touch()
        (staged / 'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: ' + TARGET + '/sitemap.xml\n')
        entries = ''.join('<url><loc>' + escape(TARGET + route) + '</loc></url>' for route in routes)
        (staged / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries + '</urlset>')
        (staged / '404.html').write_text('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found · Luanfeng Wei</title><style>body{font:18px/1.7 system-ui;background:#fbeae7;color:#2b2d77;padding:10vw}a{color:inherit}</style><h1>Page not found</h1><p><a href="/">Return to Luanfeng Wei’s portfolio / 返回首页</a></p></html>')
        (staged / 'mirror-status.json').write_text(json.dumps({'source': SOURCE, 'publishedRevision': state['publishedRevision'], 'routes': len(routes), 'assets': len(manifest)}, indent=2) + '\n')
        # Replace only a successfully completed export; a failed build leaves the deployed site intact.
        if OUTPUT.exists():
            shutil.rmtree(OUTPUT)
        shutil.copytree(staged, OUTPUT)
    print(f'Exported {len(routes)} public pages and {len(manifest)} assets; published revision {state["publishedRevision"]}.')


if __name__ == '__main__':
    export()
