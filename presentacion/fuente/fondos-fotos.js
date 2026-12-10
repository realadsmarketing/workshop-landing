const { chromium } = require('playwright'); const fs = require('fs'); const F = process.argv[2], OUT = process.argv[3];
// [imagen, lado del texto, anclaje horizontal de la foto]
const fotos = [['p1-000.jpg', 'izq', 'right'], ['p2-000.jpg', 'der', 'left'], ['p11-000.jpg', 'izq', 'right'], ['p23-000.jpg', 'der', 'left']];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  for (const [f, lado, anc] of fotos) {
    const dir = lado === 'izq' ? '90deg' : '270deg';
    const esc = 0.8, w = 1920 * esc, h = 1080 * esc;
    const pos = anc === 'right' ? `right:${1920 * 0.02}px` : `left:${1920 * 0.02}px`;
    fs.writeFileSync(`${F}/_f.html`, `<body style="margin:0;width:1920px;height:1080px;position:relative;overflow:hidden;background:#0a1540">
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,#0a0e28 0%,#0a0f2c 60%,#0b1233 100%)"></div>
      <img src="img/${f}" style="position:absolute;bottom:0;${pos};width:${w}px;height:${h}px;
        -webkit-mask-image:linear-gradient(to right,transparent 0,#000 16%,#000 84%,transparent 100%);
        ">
      <div style="position:absolute;inset:0;background:linear-gradient(${dir},rgba(7,15,48,.95) 0%,rgba(7,15,48,.84) 36%,rgba(7,15,48,0) 58%)"></div>
      <div style="position:absolute;inset:0;background:radial-gradient(800px 500px at ${lado === 'izq' ? '0% 0%' : '100% 0%'},rgba(239,6,67,.22),transparent 65%)"></div></body>`);
    await p.goto('file://' + F + '/_f.html'); await p.waitForTimeout(300);
    await p.screenshot({ path: `${OUT}/foto-${f.split('-')[0]}.jpg`, type: 'jpeg', quality: 88 });
  }
  await b.close();
})();
