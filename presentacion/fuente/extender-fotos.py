import numpy as np
from PIL import Image
import sys
F = sys.argv[1]
W, H, ESC = 1920, 1080, 0.8

def suavizar(v, k=81):
    ker = np.ones(k) / k
    pad = np.pad(v, (k // 2, k // 2), mode='edge')
    return np.convolve(pad, ker, mode='valid')

for f, anc in [('p1-000.jpg', 'right'), ('p2-000.jpg', 'left'), ('p11-000.jpg', 'right'), ('p23-000.jpg', 'left')]:
    im = Image.open(f'{F}/img/{f}').convert('RGB').resize((int(W * ESC), int(H * ESC)), Image.LANCZOS)
    w, h = im.size
    x0 = W - w - 38 if anc == 'right' else 38
    y0 = H - h
    a = np.asarray(im).astype(np.float32)
    # Color del fondo del estudio en una fila cerca del borde superior, sin el pelo
    fila = a[8:20].mean(axis=0)                                   # (w, 3)
    esfondo = (fila[:, 2] - fila[:, 0] > 22) & (fila[:, 2] > 34)
    noes = ~esfondo
    noes = np.convolve(noes.astype(float), np.ones(81), mode='same') > 0   # aleja 40 px del pelo
    esfondo = ~noes
    xs = np.arange(w)
    limpio = np.stack([np.interp(xs, xs[esfondo], fila[esfondo, c]) for c in range(3)], axis=1)
    limpio = np.stack([suavizar(limpio[:, c]) for c in range(3)], axis=1)
    lados = np.median(np.concatenate([a[:, :6], a[:, -6:]], axis=1).reshape(-1, 3), axis=0)
    # Fila de fondo a lo ancho de todo el lienzo
    filaW = np.empty((W, 3), np.float32)
    filaW[x0:x0 + w] = limpio
    filaW[:x0] = limpio[0]; filaW[x0 + w:] = limpio[-1]
    dist = np.maximum(np.clip(x0 - np.arange(W), 0, None), np.clip(np.arange(W) - (x0 + w - 1), 0, None))
    tl = np.clip(dist / 200.0, 0, 1)[:, None]
    filaW = filaW * (1 - tl) + lados * tl
    # Arriba de la foto: misma fila, un poco más oscura hacia el borde (como la viñeta del estudio)
    lienzo = np.empty((H, W, 3), np.float32)
    yy = np.arange(y0)[:, None, None]
    lienzo[:y0] = filaW[None] * (0.82 + 0.18 * (yy / max(y0 - 1, 1)))
    # A los lados de la foto (debajo del borde superior): color de los lados
    lienzo[y0:] = lados
    lienzo[y0:, x0:x0 + w] = a
    # Mezcla: la foto se funde arriba (24 px) y a los lados (110 px) con el fondo construido
    fondo = np.empty_like(lienzo)
    fondo[:] = lienzo
    fondo[y0:] = np.repeat(filaW[None], h, axis=0) * 0 + lados
    fondo[y0:, :] = filaW[None] * 0 + lados
    # en la zona de la foto, el fondo de referencia es la fila limpia (para el borde superior)
    ref = np.repeat(filaW[None], h, axis=0)
    ry = np.clip(np.arange(h) / 24.0, 0, 1)[:, None]
    rx = np.minimum(np.clip((np.arange(W) - x0) / 110.0, 0, 1), np.clip((x0 + w - 1 - np.arange(W)) / 110.0, 0, 1))[None, :]
    mx = np.clip(rx, 0, 1)
    zonaFoto = np.zeros((h, W, 3), np.float32) + lados
    zonaFoto[:, x0:x0 + w] = a
    # primero borde superior (foto ↔ fila limpia), luego lados (resultado ↔ color de lados)
    sup = zonaFoto * ry[..., None] + ref * (1 - ry[..., None])
    lat = sup * mx[..., None] + (ref * (1 - ry[..., None]) + lados * ry[..., None]) * (1 - mx[..., None])
    lienzo[y0:] = lat
    Image.fromarray(lienzo.clip(0, 255).astype(np.uint8)).save(f'{F}/img/ext-{f}', quality=94)
    print(f, 'ok', esfondo.mean().round(2))
