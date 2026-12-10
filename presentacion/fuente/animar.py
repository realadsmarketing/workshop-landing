"""
Agrega movimientos a la presentación (PowerPoint / Keynote / Google Slides):
- Transición de fundido entre láminas.
- Cada elemento aparece solo, uno tras otro, al entrar a la lámina (sin clics).
Uso: python3 animar.py entrada.pptx salida.pptx
"""
import re
import sys
import zipfile

ENTRADA, SALIDA = sys.argv[1], sys.argv[2]
PASO_MS = 140      # tiempo entre un elemento y el siguiente
DUR_MS = 500       # duración de cada aparición
MAX_RETRASO = 2600  # que nada tarde más de esto en aparecer


def animar(xml: str) -> str:
    arbol = xml[xml.index("<p:spTree>"):xml.index("</p:spTree>")]
    # Elementos de primer nivel del árbol (formas, textos, imágenes), en orden
    ids = []
    for m in re.finditer(r"<p:(sp|pic)>\s*<p:nv(?:Sp|Pic)Pr>\s*<p:cNvPr id=\"(\d+)\"", arbol):
        ids.append((m.group(1), m.group(2)))
    if not ids:
        return xml
    nid = [3]

    def siguiente():
        nid[0] += 1
        return nid[0]

    efectos = []
    for i, (tipo, spid) in enumerate(ids):
        retraso = min(i * PASO_MS, MAX_RETRASO)
        a, b, c, d = siguiente(), siguiente(), siguiente(), siguiente()
        efectos.append(
            f'<p:par><p:cTn id="{a}" fill="hold"><p:stCondLst><p:cond delay="{retraso}"/></p:stCondLst><p:childTnLst>'
            f'<p:par><p:cTn id="{b}" presetID="10" presetClass="entr" presetSubtype="0" fill="hold" grpId="0" nodeType="withEffect">'
            f'<p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            f'<p:set><p:cBhvr><p:cTn id="{c}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>'
            f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr>'
            f'<p:to><p:strVal val="visible"/></p:to></p:set>'
            f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{d}" dur="{DUR_MS}"/>'
            f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
            f'</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>'
        )
    bld = "".join(f'<p:bldP spid="{spid}" grpId="0" animBg="1"/>' for tipo, spid in ids if tipo == "sp")
    timing = (
        '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
        '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
        '<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/>'
        '<p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>'
        + "".join(efectos)
        + '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn>'
        '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
        '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst>'
        '</p:seq></p:childTnLst></p:cTn></p:par></p:tnLst>'
        + (f"<p:bldLst>{bld}</p:bldLst>" if bld else "")
        + "</p:timing>"
    )
    transicion = '<p:transition spd="med"><p:fade/></p:transition>'
    xml = re.sub(r"<p:transition.*?</p:transition>|<p:timing>.*?</p:timing>", "", xml, flags=re.S)
    return xml.replace("</p:clrMapOvr>", "</p:clrMapOvr>" + transicion + timing, 1) if "</p:clrMapOvr>" in xml \
        else xml.replace("</p:cSld>", "</p:cSld>" + transicion + timing, 1)


with zipfile.ZipFile(ENTRADA) as zin, zipfile.ZipFile(SALIDA, "w", zipfile.ZIP_DEFLATED) as zout:
    n = 0
    for item in zin.infolist():
        if item.filename.endswith("/"):
            continue  # sin entradas de carpeta
        datos = zin.read(item.filename)
        if re.fullmatch(r"ppt/slides/slide\d+\.xml", item.filename):
            datos = animar(datos.decode("utf-8")).encode("utf-8")
            n += 1
        zout.writestr(item.filename, datos)
print(f"movimientos agregados a {n} láminas → {SALIDA}")
