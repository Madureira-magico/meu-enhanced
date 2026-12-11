# Busca a logo especial do dia (doodle) na página do Google e guarda em doodle.json.
# O Google manda várias imagens (um "G" pequeno, versões pequenas e a logo grande);
# fica com a mais larga, que é a logo principal.
import json, re, struct, urllib.request, datetime
from zoneinfo import ZoneInfo

UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
def baixa(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'pt-BR,pt;q=0.9'})
    return urllib.request.urlopen(req, timeout=30).read()

def tamanho(b):
    if b[:8] == b'\x89PNG\r\n\x1a\n': return struct.unpack('>II', b[16:24])
    if b[:6] in (b'GIF87a', b'GIF89a'): return struct.unpack('<HH', b[6:10])
    if b[:4] == b'RIFF' and b[8:12] == b'WEBP' and b[12:16] == b'VP8X':
        return (int.from_bytes(b[24:27], 'little') + 1, int.from_bytes(b[27:30], 'little') + 1)
    i = 2
    while b[:2] == b'\xff\xd8' and i < len(b) - 9:
        if b[i] != 0xFF: break
        m, n = b[i + 1], int.from_bytes(b[i + 2:i + 4], 'big')
        if m in (0xC0, 0xC1, 0xC2): h, w = struct.unpack('>HH', b[i + 5:i + 9]); return (w, h)
        i += 2 + n
    return (0, 0)

hoje = datetime.datetime.now(ZoneInfo('America/Sao_Paulo')).strftime('%Y-%m-%d')
html = baixa('https://www.google.com/?hl=pt-BR&gl=br').decode('utf-8', 'ignore')
achados = []
for m in re.findall(r'/logos/doodles/[^"\'\\ )<>]+?\.(?:png|gif|jpg|jpeg|webp)', html):
    if m not in achados:
        achados.append(m)
medidas = []
for a in achados:
    try:
        w, h = tamanho(baixa('https://www.google.com' + a))
    except Exception:
        w, h = 0, 0
    medidas.append({'url': 'https://www.google.com' + a, 'w': w, 'h': h})
largas = [x for x in medidas if x['h'] and x['w'] >= 1.8 * x['h']]
escolhida = max(largas or medidas, key=lambda x: (x['w'] * x['h'], x['url'].endswith('.gif')), default=None)
url = escolhida['url'] if escolhida and escolhida['w'] else ''
json.dump({'data': hoje, 'url': url, 'todas': medidas}, open('doodle.json', 'w'), ensure_ascii=False, indent=1)
print(hoje, url or '(sem doodle hoje)')
