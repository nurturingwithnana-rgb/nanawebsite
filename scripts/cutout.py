"""Remove a photo's background, leaving the people on transparency.

Usage: python3 scripts/cutout.py <input.jpg> <output.png>
Needs: pip install "rembg[cpu]"  (downloads a ~900 MB model the first time)
"""
import sys

from PIL import Image
from rembg import new_session, remove

im = Image.open(sys.argv[1]).convert('RGB')
remove(im, session=new_session('birefnet-portrait')).save(sys.argv[2])
print('Saved', sys.argv[2])
