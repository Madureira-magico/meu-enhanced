# Robozinho 2.0 — busca o doodle do dia JÁ FILTRADO PELO BRASIL.
# Antes ele "olhava" a página google.com, mas o servidor do GitHub fica nos EUA,
# então vinha o doodle dos EUA. Agora pede no endpoint ddljson com gl=BR, que
# devolve o doodle que o público vê no Brasil. Guarda tudo em doodle.json.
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

def urls_do_texto(texto):
    # pega todos os caminhos de doodle e monta URL absoluta, sem repetir
    achados = []
    for m in re.findall(r'/logos/doodles/[^"\'\\ )<>]+?\.(?:png|gif|jpg|jpeg|webp)', texto):
        u = 'https://www.google.com' + m.replace('\\/', '/')
        if u not in achados:
            achados.append(u)
    return achados

def escolhe(urls, medir):
    """Escolhe a melhor imagem para a página CLARA (fundo branco) do Google falso.
    Prioridade: a grande animada de fundo branco ('law.gif'); senão a maior
    paisagem (medindo as dimensões, como antes), preferindo gif e fundo branco."""
    if not urls:
        return '', []
    # 1) atalho confiável: a variante grande animada branca que o Google usa
    for u in urls:
        if u.lower().endswith('law.gif'):
            return u, [{'url': x} for x in urls]
    # 2) senão, mede todas e escolhe a maior paisagem (evita o "G" pequeno)
    medidas = []
    for u in urls:
        try:
            w, h = medir(u)
        except Exception:
            w, h = 0, 0
        medidas.append({'url': u, 'w': w, 'h': h})
    def branca(u):  # prefere fundo branco (w) a versões escuras
        n = u.lower()
        return (n.endswith('w.gif') or n.endswith('w.png') or n.endswith('-l.png'))
    largas = [x for x in medidas if x['h'] and x['w'] >= 1.8 * x['h']]
    base = largas or medidas
    esc = max(base, key=lambda x: (branca(x['url']), x['url'].endswith('.gif'), x['w'] * x['h']), default=None)
    return (esc['url'] if esc and esc['w'] else (esc['url'] if esc else '')), medidas

def escolhe_escuro(urls):
    """Versão para a página ESCURA (tema escuro): a grande animada de fundo escuro
    (ex.: '-la22242a.gif'); senão a transparente grande ('-l.png'), que combina com
    qualquer fundo. Só por nome de arquivo, sem baixar nada."""
    gifs_escuros = [u for u in urls if u.lower().endswith('.gif') and not u.lower().endswith('law.gif')]
    if gifs_escuros:
        return gifs_escuros[0]
    transp = [u for u in urls if u.lower().endswith('-l.png')]
    if transp:
        return transp[0]
    return ''

def pega_texto():
    # fonte principal: ddljson filtrado pelo Brasil (respeita gl=BR mesmo de fora)
    try:
        t = baixa('https://www.google.com/async/ddljson?async=ntp:2&gl=BR&hl=pt-BR').decode('utf-8', 'ignore')
        if '/logos/doodles/' in t:
            return t
    except Exception:
        pass
    # reserva: a página normal (pode vir o doodle dos EUA, mas é só emergência)
    return baixa('https://www.google.com/?hl=pt-BR&gl=br').decode('utf-8', 'ignore')

if __name__ == '__main__':
    hoje = datetime.datetime.now(ZoneInfo('America/Sao_Paulo')).strftime('%Y-%m-%d')
    texto = pega_texto()
    urls = urls_do_texto(texto)
    url, medidas = escolhe(urls, lambda u: tamanho(baixa(u)))
    url_escuro = escolhe_escuro(urls)
    json.dump({'data': hoje, 'url': url, 'urlEscuro': url_escuro, 'todas': medidas},
              open('doodle.json', 'w'), ensure_ascii=False, indent=1)
    print(hoje, 'claro:', url or '(nenhum)', '| escuro:', url_escuro or '(nenhum)')
