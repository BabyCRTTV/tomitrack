"""Load the same validated catalog as the installed clients, entirely offline."""
import hashlib
import json
import re
from pathlib import Path


def read_catalog():
    root = Path(__file__).resolve().parents[1] / 'catalog'
    data = json.loads((root / 'catalog.json').read_bytes())
    releases = []
    for part in data.pop('releaseParts'):
        name = part['name']
        if not re.fullmatch('[a-z0-9-]+', name):
            raise ValueError('Invalid catalog part')
        body = (root / 'releases' / (name + '.json')).read_bytes().replace(b'\r\n', b'\n')
        if hashlib.sha256(body).hexdigest() != part['sha256']:
            raise ValueError('Wrong catalog part version ' + name)
        rows = json.loads(body)
        if len(rows) != part['count']:
            raise ValueError('Wrong catalog part size ' + name)
        releases.extend(rows)
    data['releases'] = sorted(releases, key=lambda row: row['id'])
    return data
