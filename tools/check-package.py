#!/usr/bin/env python3
"""Compare a plugin ZIP or extracted directory with a release manifest.

Usage:
  check-package.py write      <zip|dir> <manifest>  record every file and its SHA-256
  check-package.py verify     <zip|dir> <manifest>  exit 1 on any missing, extra or changed file

A ZIP must hold everything under japanese-font-for-tinymce/, and paths are taken below it.
A directory (an SVN trunk, tag or export, or the plugin folder of an unpacked ZIP) is
compared from its own top level: a japanese-font-for-tinymce/ folder inside it is not
special, so a misplaced copy shows up as missing and extra files.
  check-package.py verify-url <base-url> <manifest> walk the directory listings below base-url
                                                    (e.g. an SVN tag over HTTP), fetch every file
                                                    and exit 1 on any missing, extra or changed
                                                    file; exits 1 when a listing cannot be read

The manifest lists "<sha256>  <path>" for every file under japanese-font-for-tinymce/,
sorted by path. It describes the ZIP that was tested, so the release job can refuse to
publish anything else.
"""
import hashlib, html.parser, sys, urllib.error, urllib.parse, urllib.request, zipfile
from pathlib import Path

PREFIX = 'japanese-font-for-tinymce/'

def entries(source):
    path = Path(source)
    files = {}
    if path.is_dir():
        base = path
        for f in sorted(base.rglob('*')):
            if f.is_symlink():
                raise SystemExit('symlink not allowed: %s' % f)
            if f.is_file():
                files[f.relative_to(base).as_posix()] = hashlib.sha256(f.read_bytes()).hexdigest()
    else:
        with zipfile.ZipFile(path) as z:
            for info in z.infolist():
                if info.is_dir():
                    continue
                if not info.filename.startswith(PREFIX):
                    raise SystemExit('entry outside %s: %s' % (PREFIX, info.filename))
                if info.filename[len(PREFIX):] in files:
                    raise SystemExit('duplicate entry: %s' % info.filename)
                files[info.filename[len(PREFIX):]] = hashlib.sha256(z.read(info)).hexdigest()
    if not files:
        raise SystemExit('no files in %s' % source)
    return files

def read_manifest(path):
    files = {}
    for line in Path(path).read_text(encoding='utf-8').splitlines():
        if not line.strip() or line.startswith('#'):
            continue
        digest, name = line.split('  ', 1)
        files[name] = digest
    if not files:
        raise SystemExit('empty manifest: %s' % path)
    return files

class Links(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            href = dict(attrs).get('href') or ''
            # Entries of a directory listing are relative names; skip parents, queries and other sites.
            if href and not href.startswith(('../', '/', '?', '#')) and '://' not in href and href != './':
                self.links.append(href)

def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'release-check'}), timeout=60) as response:
        return response.read(), response.headers.get('Content-Type', '')

def fetch(base, prefix=''):
    """Every file below base, found through its directory listings (SVN over HTTP, http.server)."""
    body, kind = get(base.rstrip('/') + '/' + urllib.parse.quote(prefix, safe='/'))
    if 'html' not in kind:
        raise SystemExit('no directory listing at %s%s' % (base, prefix))
    parser = Links()
    parser.feed(body.decode('utf-8', 'replace'))
    if not parser.links and not prefix:
        raise SystemExit('empty or unreadable listing at %s' % base)
    files = {}
    for href in parser.links:
        name = prefix + urllib.parse.unquote(href)
        if href.endswith('/'):
            files.update(fetch(base, name))
        else:
            data, _ = get(base.rstrip('/') + '/' + urllib.parse.quote(name, safe='/'))
            files[name] = hashlib.sha256(data).hexdigest()
    return files

def main(argv):
    if len(argv) != 4 or argv[1] not in ('write', 'verify', 'verify-url'):
        raise SystemExit(__doc__)
    if argv[1] == 'verify-url':
        expected = read_manifest(argv[3])
        actual = fetch(argv[2])
    else:
        actual = entries(argv[2])
    if argv[1] == 'write':
        Path(argv[3]).write_text(''.join('%s  %s\n' % (actual[n], n) for n in sorted(actual)), encoding='utf-8')
        print('wrote %d files to %s' % (len(actual), argv[3]))
        return 0
    if argv[1] == 'verify':
        expected = read_manifest(argv[3])
    missing = sorted(set(expected) - set(actual))
    extra = sorted(set(actual) - set(expected))
    changed = sorted(n for n in set(expected) & set(actual) if expected[n] != actual[n])
    for label, names in (('missing', missing), ('extra', extra), ('changed', changed)):
        for name in names:
            print('%s: %s' % (label, name))
    if missing or extra or changed:
        print('FAIL: %s does not match %s' % (argv[2], argv[3]))
        return 1
    print('OK: %d files match %s' % (len(actual), argv[3]))
    return 0

if __name__ == '__main__':
    sys.exit(main(sys.argv))
