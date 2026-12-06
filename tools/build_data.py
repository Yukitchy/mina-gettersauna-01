#!/usr/bin/env python3
"""research/*.json → app/data/saunas.json（アプリが読む正本）"""
import json, glob, os
R = os.path.join(os.path.dirname(__file__), '..', 'app', 'data')
# 巡礼済み（ユウキ申告 2026-12-06）
VISITED = {'kogane': '2026-09-10', 'spajapo': '2026-10-12', 'matsumoto': '2026-11-09'}
# エリア（並び順＝表示順）
REGION = [('東', '東の聖域', ['kogane', 'edoyu', 'hokuo', 'center']),
          ('北', '北の聖域', ['karumaru']),
          ('南', '南の聖域', ['kairyo', 'saunas', 'bunka']),
          ('西', '西の聖域', ['matsumoto', 'rooftop', 'marushin', 'spajapo']),
          ('浜', '海の聖域', ['skyspa'])]
AREA = {'kairyo': '渋谷', 'saunas': '渋谷', 'kogane': '錦糸町', 'rooftop': '西荻窪', 'matsumoto': '東中野', 'bunka': '池尻大橋', 'edoyu': '両国', 'center': '鶯谷', 'hokuo': '上野', 'karumaru': '池袋', 'marushin': '笹塚', 'spajapo': '東久留米', 'skyspa': '横浜'}
S = []
for f in sorted(glob.glob(os.path.join(R, 'research', '*.json'))):
    s = json.load(open(f))
    for k, _, ids in REGION:
        if s['id'] in ids: s['region'] = k
    s['area'] = AREA.get(s['id'], s['area'])
    S.append(s)
ORDER = [i for _, _, ids in REGION for i in ids]
S.sort(key=lambda s: ORDER.index(s['id']) if s['id'] in ORDER else 99)
out = {'checked': max((s.get('checked') or '') for s in S),
       'regions': [{'k': k, 'name': n} for k, n, _ in REGION],
       'saunas': S,
       'seedLog': [{'id': i, 'date': d} for i, d in VISITED.items()]}
json.dump(out, open(os.path.join(R, 'saunas.json'), 'w'), ensure_ascii=False, indent=1)
miss = [(s['id'], k) for s in S for k in ('price','hours','sauna','water','outdoor','loyly','photo','lat') if s.get(k) is None]
print(len(S), 'saunas / null:', miss)
