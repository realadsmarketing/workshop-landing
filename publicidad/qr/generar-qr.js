// Genera el QR y la lámina de presentación. Necesita: npm i qrcode (en otra carpeta) y Playwright.
// Uso: node publicidad/qr/generar-qr.js
const QR = require('qrcode'); const fs = require('fs'); const path = require('path');
const { chromium } = require('playwright');
const URL_QR = 'https://realadsmarketing.github.io/workshop-landing/?utm_source=presentacion&utm_medium=qr&utm_campaign=workshop-dic';
const OUT = '/home/user/workshop-landing/publicidad/qr';
(async () => {
  const opc = { errorCorrectionLevel: 'M', margin: 4, color: { dark: '#0a1540', light: '#ffffff' } };
  await QR.toFile(path.join(OUT, 'qr-landing.png'), URL_QR, { ...opc, width: 2000 });
  fs.writeFileSync(path.join(OUT, 'qr-landing.svg'), await QR.toString(URL_QR, { ...opc, type: 'svg' }));
  const svg = await QR.toString(URL_QR, { ...opc, margin: 2, type: 'svg' });
  const F = '/home/user/workshop-landing/publicidad/fuentes';
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Inter;src:url(file://${F}/inter.woff2)}@font-face{font-family:Montserrat;src:url(file://${F}/montserrat.woff2);font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1920px;height:1080px;overflow:hidden;font-family:Inter;color:#fff;display:grid;grid-template-columns:1fr 640px;gap:90px;align-items:center;padding:0 130px;
background:radial-gradient(900px 600px at 0% 0%,rgba(239,6,67,.32),transparent 65%),radial-gradient(800px 700px at 100% 100%,rgba(239,6,67,.2),transparent 60%),linear-gradient(165deg,#0a1540,#0f1f57 55%,#0a1540)}
.logo{height:96px;display:block}
.chip{display:inline-flex;align-items:center;gap:14px;margin-top:56px;padding:14px 28px;border-radius:99px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);font-weight:600;font-size:30px}
.chip i{width:14px;height:14px;border-radius:50%;background:#ef0643;display:block}
h1{font-family:Montserrat;font-weight:800;font-size:92px;line-height:1.05;letter-spacing:-2px;margin-top:30px}
h1 span{background:linear-gradient(90deg,#ff4d7a,#ff8fab);-webkit-background-clip:text;color:transparent;white-space:nowrap}
.datos{display:flex;gap:18px;margin-top:48px}
.d{padding:22px 28px;border-radius:24px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16)}
.d small{display:block;font-size:20px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,.6)}
.d b{display:block;font-family:Montserrat;font-weight:800;font-size:36px;margin-top:6px}.d s{color:rgba(255,255,255,.5);text-decoration-color:#ef0643;text-decoration-thickness:3px;font-size:28px}
.qr{background:#fff;border-radius:40px;padding:36px;box-shadow:0 40px 80px rgba(0,0,0,.4)}
.qr svg{display:block;width:100%;height:auto}
.leyenda{margin-top:30px;text-align:center;font-family:Montserrat;font-weight:800;font-size:40px}
.leyenda span{display:block;font-family:Inter;font-weight:500;font-size:26px;color:rgba(255,255,255,.75);margin-top:8px}
</style></head><body>
<div>
  <img class="logo" src="file:///home/user/workshop-landing/public/brand/logo-blanco.png">
  <div class="chip"><i></i>Workshop en vivo por Zoom</div>
  <h1>Cierra el año con un sistema para <span>vender más</span></h1>
  <div class="datos">
    <div class="d"><small>Fechas</small><b>15 y 16 de dic.</b></div>
    <div class="d"><small>Horario (VE)</small><b>5 a 7 pm</b></div>
    <div class="d"><small>Inversión</small><b><s>$27</s> $9,99</b></div>
  </div>
</div>
<div><div class="qr">${svg}</div><div class="leyenda">Escanea y reserva tu cupo<span>Apunta la cámara de tu teléfono</span></div></div>
</body></html>`;
  const tmp = path.join(OUT, '_lamina.html'); fs.writeFileSync(tmp, html);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
  await p.screenshot({ path: path.join(OUT, 'lamina-qr-1920x1080.png') });
  await b.close(); fs.rmSync(tmp);
  console.log('listo');
})();
