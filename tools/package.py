#!/usr/bin/env python3
"""Build an installable ZIP from runtime files only.

The archive is deterministic for identical inputs: sorted entries, a fixed timestamp and
fixed permissions. Release jobs still compare the extracted files with the committed
manifest (tools/check-package.py), because compressed bytes may differ between zlib builds.
"""
from pathlib import Path
import zipfile
root=Path(__file__).resolve().parent.parent
out=root/'.artifacts/japanese-font-wordpress.zip';out.parent.mkdir(exist_ok=True)
if not (root/'gutenjpfont/dist/blocks.js').is_file():raise SystemExit('Build editor assets first')
files=[]
for pattern in ['*.php','*.css','*.png','readme.txt','LICENCE.txt','licenses/*','includes/*.php','assets/*.json','assets/*.js','assets/*.css','gutenjpfont/dist/*','gutenjpfont/gutenjpfont.php','gutenjpfont/src/init.php']:
 files.extend(root.glob(pattern))
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as z:
 for f in sorted(set(files)):
  if f.is_file() and not f.name.endswith('.map'):
   info=zipfile.ZipInfo('japanese-font-for-tinymce/'+f.relative_to(root).as_posix(),date_time=(2000,1,1,0,0,0))
   info.external_attr=0o100644<<16
   info.compress_type=zipfile.ZIP_DEFLATED
   z.writestr(info,f.read_bytes(),compresslevel=9)
print(out)
