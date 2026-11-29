"""Compare two folders produced by snapshot_pages.py; asset hashes are normalised."""
import os, re, sys
a, b = sys.argv[1], sys.argv[2]
norm = lambda s: re.sub(r'/assets/index-[\w-]+\.(js|css)', r'/assets/index-HASH.\1', s)
diff = [f for f in sorted(os.listdir(a)) if norm(open(f'{a}/{f}').read()) != norm(open(f'{b}/{f}').read())]
print(f'compared: {len(os.listdir(a))}, identical: {len(os.listdir(a)) - len(diff)}, different: {len(diff)}', diff)
