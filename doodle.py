# Busca a logo especial do dia (doodle) na página do Google e guarda em doodle.json.
import json, re, urllib.request, datetime
from zoneinfo import ZoneInfo

hoje = datetime.datetime.now(ZoneInfo('America/Sao_Paulo')).strftime('%Y-%m-%d')
req = urllib.request.Request('https://www.google.com/?hl=pt-BR&gl=br', headers={
    'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
    'Accept-Language': 'pt-BR,pt;q=0.9'})
html = urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'ignore')
achados = []
for m in re.findall(r'/logos/doodles/[^"\'\\ )<>]+?\.(?:png|gif|jpg|webp)', html):
    if m not in achados:
        achados.append(m)
url = ''
if achados:
    pref = [a for a in achados if a.endswith('.png') and ('lsg' in a or '-l' in a.rsplit('/', 1)[-1])] or \
           [a for a in achados if a.endswith('.png')] or achados
    url = 'https://www.google.com' + pref[0]
json.dump({'data': hoje, 'url': url, 'todos': achados}, open('doodle.json', 'w'), ensure_ascii=False, indent=1)
print(hoje, url or '(sem doodle hoje)')
