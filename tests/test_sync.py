import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location('sync', Path(__file__).resolve().parents[1] / 'scripts/sync.py')
sync = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sync)


class ExportBoundaries(unittest.TestCase):
    def test_only_same_origin_public_paths(self):
        for path in ['/api/cms/draft', '/studio/index.html', '//evil.test/a', '/assets/../secret', '/assets/%2e%2e/secret', '/.env', '/assets/a.js?key=secret']:
            with self.subTest(path=path), self.assertRaises(ValueError):
                sync.safe_path(path)
        self.assertEqual(sync.safe_path('/projects/career-compass/'), '/projects/career-compass/')

    def test_private_or_incomplete_cms_snapshots_rejected(self):
        for source in ['{"changes":{},"publishedRevision":1,"draft_changes":{}}', '{"changes":{},"publishedRevision":1,"editorMigrationPending":true}', '{"changes":[],"publishedRevision":1}']:
            with self.assertRaises(ValueError):
                sync.published_state(source)

    def test_published_content_embedded_without_executable_script(self):
        state = {'changes': {'text.zh.example': {'value': '</script><script>alert(1)</script>'}}, 'publishedRevision': 4}
        html = '<head><link rel="canonical" href="' + sync.SOURCE + '/"><script id="portfolio-published-content" type="application/json">{}</script></head>'
        result = sync.transform('/', html.encode(), state).decode()
        self.assertEqual(result.count('id="portfolio-published-content"'), 1)
        self.assertIn(sync.TARGET, result)
        self.assertNotIn('<script>alert', result)
        self.assertIn('\\u003c/script>', result)

    def test_assistant_uses_existing_backend_without_cookies(self):
        source = b"fetch('/api/assistant/status', {credentials: 'same-origin'}); fetch('/api/assistant', {credentials: 'same-origin'});"
        result = sync.transform('/assets/assistant.js', source, {}).decode()
        self.assertEqual(result.count(sync.SOURCE), 2)
        self.assertNotIn("credentials: 'same-origin'", result)
        self.assertIn("credentials: 'omit'", result)

    def test_cms_fallback_uses_local_snapshot(self):
        source = b"fetch('/api/cms/published', {credentials: 'same-origin'})"
        self.assertIn(b"fetch('/assets/published-content.json'", sync.transform('/assets/cms-content.js', source, {}))


if __name__ == '__main__':
    unittest.main()
