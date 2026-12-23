"""Generar el tarifario desde la misma fuente JavaScript que usa el sitio."""
import json, subprocess, sys
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib.utils import simpleSplit

ROOT=Path(__file__).resolve().parents[1]
data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import('./src/config/commercial.js').then(m=>console.log(JSON.stringify(m.catalog)))"],cwd=ROOT,text=True))
out=Path(sys.argv[1] if len(sys.argv)>1 else ROOT/'public/ByteShark-Tarifario-2027.pdf')
out.parent.mkdir(parents=True, exist_ok=True)
for n,f in [('Regular','DejaVuSans.ttf'),('Bold','DejaVuSans-Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(n,'/usr/share/fonts/truetype/dejavu/'+f))
W,H=A4
C=canvas.Canvas(str(out),pagesize=A4)
C.setTitle('ByteShark | Tarifario de servicios 2027')
C.setAuthor('ByteShark')
INK='#14273D'; SUB='#47586B'; BLUE='#1767A6'; PALE='#EDF5FB'; LIGHT='#E5EBF1'; RED='#8B2333'
M=38; WIDTH=W-2*M
def col(hex):return colors.HexColor(hex)
def txt(x,y,s,size=10,font='Regular',color=INK):
    C.setFillColor(col(color));C.setFont(font,size);C.drawString(x,y,s)
def right(x,y,s,size=10,font='Regular',color=INK):
    C.setFillColor(col(color));C.setFont(font,size);C.drawRightString(x,y,s)
def para(x,y,s,width=WIDTH,size=10,leading=14,font='Regular',color=SUB):
    for line in simpleSplit(s,font,size,width):
        txt(x,y,line,size,font,color);y-=leading
    return y
def rect(x,y,w,h,fill,stroke=None,r=0):
    C.setFillColor(col(fill));C.setStrokeColor(col(stroke or fill))
    if r:C.roundRect(x,y,w,h,r,fill=1,stroke=1 if stroke else 0)
    else:C.rect(x,y,w,h,fill=1,stroke=1 if stroke else 0)
def money(v):return 'Gratis' if v==0 else f'${v:,.0f}'
def page(n,title,subtitle):
    rect(0,H-90,W,90,INK)
    txt(M,H-29,'ByteShark',18,'Bold','#FFFFFF')
    right(W-M,H-26,'TARIFARIO 2027  /  MXN',9,'Bold','#B7DAF7')
    txt(M,H-58,title,22,'Bold','#FFFFFF')
    txt(M,H-76,subtitle,9,'Regular','#D4E1EE')
    C.setStrokeColor(col(LIGHT));C.line(M,43,W-M,43)
    txt(M,27,'byteshark.app/precios  •  contacto@byteshark.app',8,'Regular',SUB)
    right(W-M,27,f'{n} / 7',8,'Bold',SUB)
    return H-111
def section(y,title):
    txt(M,y,title,13,'Bold',BLUE);return y-16
def note(y,s):
    return para(M,y,s,size=9,leading=12,color=SUB)-6
def table(y,group):
    cols=[M,M+222,M+365,M+440]
    rect(M,y-20,WIDTH,20,INK,r=4)
    txt(cols[0]+7,y-13,'Servicio / alcance',9,'Bold','#FFFFFF')
    txt(cols[2]+4,y-13,'Desde',9,'Bold','#FFFFFF')
    txt(cols[3]+5,y-13,'Plazo',9,'Bold','#FFFFFF')
    y-=20
    for i,item in enumerate(group['items']):
        name=item[1]; desc=item[5]; price=money(item[3]); duration=item[4]
        if len(item)>7:
            price+= '/mes' if item[7]=='month' else '/año'
        nlines=simpleSplit(name,'Bold',9.4,350)
        dlines=simpleSplit(desc,'Regular',8.25,350)
        rh=max(30,8+len(nlines)*12+len(dlines)*10)
        if y-rh<53:raise RuntimeError(f'Overflow page {group["es"]}: {name} at {y-rh}')
        rect(M,y-rh,WIDTH,rh,'#F2F6F9' if i%2==0 else '#FFFFFF')
        yy=y-12
        for line in nlines:txt(M+7,yy,line,9.4,'Bold',INK);yy-=12
        for line in dlines:txt(M+7,yy,line,8.25,'Regular',SUB);yy-=10
        txt(cols[2]+4,y-13,price,9,'Bold',BLUE)
        for j,line in enumerate(simpleSplit(duration,'Regular',8.5,69)):
            txt(cols[3]+5,y-13-j*10,line,8.5,'Regular',SUB)
        y-=rh
    return y-13
groups={g['id']:g for g in data['groups']}
y=page(1,'Páginas web','Planes de pago único · diseño y textos habituales incluidos')
y=note(y,'Todos los precios son finales en pesos mexicanos (MXN), con impuestos incluidos. Los plazos son días hábiles aproximados desde que recibimos la información, anticipo y alcance confirmado.')
for plan in data['plans']:
    h=118 if len(plan['features'])==5 else 107
    rect(M,y-h,WIDTH,h,PALE,r=9)
    txt(M+13,y-19,plan['es'],14,'Bold')
    right(W-M-13,y-19,money(plan['price']),18,'Bold',BLUE)
    right(W-M-13,y-34,plan['days']+' días hábiles',8,'Regular',SUB)
    yy=y-39
    for feat in plan['features']:
        yy=para(M+14,yy,'• '+feat[0],WIDTH-30,size=9.1,leading=12,color=INK)
    y-=h+9
y=note(y-6,'Los sitios incluyen un crédito discreto de desarrollo en el pie de página. Retiro opcional: $500 MXN, pago único por sitio, impuestos incluidos. Se acuerda antes de contratar; se respetan acuerdos previos.')
y=section(y-8,'Infraestructura y administración')
y=note(y,'Administración estática opcional: $1,090/año; dominio estándar gestionado desde $590/año. Puedes mantener tus propias cuentas. Dominio, correo, infraestructura de pago y licencias de terceros se confirman antes de contratar.')
y=section(y,'Ejemplos de trabajo')
y=note(y,'Transformando Mi Ser, GM Asesores en Negocios y Reciclando Goles: ejemplos de sitios informativos. OAK Road Digital: sistema de registros y boletos. Son referencias de alcance, no precios históricos.')
assert y>53,y
C.showPage()
y=page(2,'Funciones web','Servicios individuales · contratables por separado')
y=table(y,groups['web'])
y=note(y,'Si una función ya viene incluida en tu plan, no se vuelve a cobrar. Si amplías una función existente, la estimación considera la diferencia. Los servicios externos y nuevas funciones se cotizan según alcance.')
assert y>53,y
C.showPage()
y=page(3,'Google Maps y SEO','Presencia local · indexación y posicionamiento')
y=section(y,groups['local']['es']);y=table(y,groups['local'])
y=section(y,groups['seo']['es']);y=table(y,groups['seo'])
y=note(y,'Google ofrece el perfil sin costo. Cobramos por el trabajo de configuración; la verificación, indexación y posiciones dependen de Google. No garantizamos resultados específicos.')
assert y>53,y
C.showPage()
y=page(4,'Auditorías y ciberseguridad','Diagnóstico de huella digital y revisión autorizada')
y=section(y,groups['audit']['es']);y=table(y,groups['audit'])
y=section(y,groups['security']['es']);y=table(y,groups['security'])
y=note(y,'Ciberseguridad: solo con autorización escrita y alcance definido. No equivale a una certificación o garantía de invulnerabilidad. Las correcciones y nuevas pruebas fuera del alcance se cotizan.')
y=section(y,'Referencia de mercado: Google Maps profesional')
vals=data['benchmark']['values'];avg=round(sum(vals)/len(vals))
rect(M,y-64,WIDTH,64,PALE,r=8)
txt(M+12,y-17,'ByteShark desde',9,'Bold',SUB);txt(M+12,y-40,money(1490),22,'Bold',BLUE)
txt(M+245,y-17,'Promedio de ofertas publicadas',9,'Bold',SUB);txt(M+245,y-40,money(avg),22,'Bold',RED)
y-=77
y=note(y,'Muestra puntual de 5 ofertas mexicanas de pago único con IVA comprobable, consultadas el 23/12/2026. Rango: '+money(min(vals))+'–'+money(max(vals))+'. Los alcances varían. No es un precio anterior de ByteShark ni representa todo el mercado.')
assert y>53,y
C.showPage()
y=page(5,'Software y sistemas','Precios de partida según requisitos y complejidad')
y=table(y,groups['systems'])
y=note(y,'Cada sistema requiere definición de funcionalidades, usuarios, integraciones, seguridad, servicios de terceros y entregables. No se incluyen comisiones externas, licencias o consumos de infraestructura salvo acuerdo. Se emite cotización definitiva.')
C.showPage()
y=page(6,'Fotografía y diseño','Contenido adicional, identidad y materiales digitales')
y=table(y,groups['content'])
y=note(y,'Fotografía: una visita programada en zona urbana de Celaya con edición básica; traslados fuera de zona e impresión se cotizan. El diseño web y la redacción de textos habituales están incluidos en los paquetes web.')
assert y>53,y
C.showPage()
y=page(7,'Operación anual y referidos','Continuidad opcional para tu proyecto')
y=table(y,groups['annual'])
y=section(y,'Programa de referidos')
rect(M,y-61,WIDTH,61,PALE,r=7)
txt(M+12,y-19,'10% crédito para clientes',13,'Bold',BLUE)
txt(M+12,y-36,'Por recomendar un proyecto liquidado.',9,'Regular',SUB)
txt(M+260,y-19,'5% descuento',13,'Bold',BLUE)
txt(M+260,y-36,'Nuevo cliente por recomendación.',9,'Regular',SUB)
y-=74
y=note(y,'Avísanos por WhatsApp antes de confirmar la cotización. Beneficios sobre mano de obra elegible antes de impuestos; excluye infraestructura, licencias, traslados y gastos externos. Una referencia por cliente nuevo, sin autorreferidos ni acumulación. Crédito futuro, no efectivo. Importe confirmado por escrito.')
y=note(y,'Mantenimiento: no incluye funciones nuevas, infraestructura de pago ni cambios ilimitados. Los precios son orientativos desde el alcance indicado; cotización final previa a contratar.')
assert y>53,y
C.showPage();C.save()
print(out)
