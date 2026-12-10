const { chromium } = require('playwright'); const fs = require('fs'); const F = process.argv[2], OUT = process.argv[3];
const fotos = [['p1-000.jpg', 'izq'], ['p2-000.jpg', 'der'], ['p11-000.jpg', 'izq'], ['p23-000.jpg', 'der']];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  for (const [f, lado] of fotos) {
    const dir = lado === 'izq' ? '90deg' : '270deg';
    fs.writeFileSync(`${F}/_f.html`, `<body style="margin:0;width:1920px;height:1080px;position:relative;background:url(img/ext-${f}) center/cover">
      <div style="position:absolute;inset:0;background:linear-gradient(${dir},rgba(8,12,38,.95) 0%,rgba(8,12,38,.84) 36%,rgba(8,12,38,0) 58%)"></div>
      <div style="position:absolute;inset:0;background:radial-gradient(800px 500px at ${lado === 'izq' ? '0% 0%' : '100% 0%'},rgba(239,6,67,.22),transparent 65%)"></div></body>`);
    await p.goto('file://' + F + '/_f.html'); await p.waitForTimeout(200);
    await p.screenshot({ path: `${OUT}/foto-${f.split('-')[0]}.jpg`, type: 'jpeg', quality: 90 });
  }
  await b.close();
})();
