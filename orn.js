/* Falkenrath Ornamente: alles wird gerechnet, nichts von Hand gezeichnet.
   Guilloche (verschlungene Wellenbänder wie auf Etiketten und Wertpapieren), Blattkranz, Trauben, Siegel. */
const ORN=(()=>{
const f=n=>n.toFixed(1);
const poly=pts=>pts.map((p,i)=>(i?'L':'M')+f(p[0])+' '+f(p[1])).join('')+'Z';
/* geschlossene Wellenlinie um einen Kreis */
function wave(cx,cy,R,a,n,ph){const s=n*10,pts=[];for(let i=0;i<s;i++){const t=i/s*2*Math.PI,r=R+a*Math.sin(n*t+ph);pts.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return poly(pts)}
/* m gegeneinander versetzte Wellen ergeben das Flechtband */
function band(cx,cy,R,a,n,m,col,w,op){let d='';for(let j=0;j<m;j++)d+=wave(cx,cy,R,a,n,j/m*2*Math.PI);return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" opacity="${op==null?1:op}"/>`}
/* spitzes Blatt */
function leaf(x,y,deg,len,w,col){return `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(deg)})" d="M0 0Q${f(len*.45)} ${f(-w)} ${f(len)} 0Q${f(len*.45)} ${f(w)} 0 0Z" fill="${col}"/>`}
/* Kranz: zwei Zweige, die sich unten treffen und oben offen bleiben */
function wreath(cx,cy,R,col,n){let s='';n=n||11;for(const side of[-1,1]){for(let i=0;i<n;i++){const u=i/(n-1);const ang=(90+side*(12+u*128))*Math.PI/180;const x=cx+R*Math.cos(ang),y=cy+R*Math.sin(ang);const tan=ang*180/Math.PI-side*90;const L=9.5-u*3.2,W=2.9-u*.9;s+=leaf(x,y,tan-side*34,L,W,col)+leaf(x,y,tan+side*38,L*.92,W,col)}
  const a0=(90+side*10)*Math.PI/180,a1=(90+side*142)*Math.PI/180;s+=`<path d="M${f(cx+R*Math.cos(a0))} ${f(cy+R*Math.sin(a0))}A${R} ${R} 0 0 ${side>0?1:0} ${f(cx+R*Math.cos(a1))} ${f(cy+R*Math.sin(a1))}" fill="none" stroke="${col}" stroke-width=".7"/>`}
  return s}
/* Traube aus Beeren mit zwei Blättern und Ranke */
function grapes(cx,cy,r,col,col2){let s='';const rows=[3,4,3,2,1];rows.forEach((n,j)=>{for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*r*1.9,y=cy+j*r*1.62;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${col}"/><circle cx="${f(x-r*.3)}" cy="${f(y-r*.32)}" r="${f(r*.28)}" fill="${col2}" opacity=".55"/>`}});
  s+=`<path d="M${f(cx)} ${f(cy-r*1.2)}v${f(-r*2.2)}" stroke="${col}" stroke-width="${f(r*.35)}" stroke-linecap="round"/>`;
  s+=leaf(cx,cy-r*2.6,-158,r*5.2,r*1.7,col)+leaf(cx,cy-r*2.6,-22,r*5.2,r*1.7,col);
  s+=`<path d="M${f(cx)} ${f(cy-r*3.2)}c${f(r*2)} ${f(-r*2.4)} ${f(r*4.4)} ${f(-r*.4)} ${f(r*2.9)} ${f(r*.5)}c${f(-r*1)} ${f(r*.6)} ${f(-r*1.5)} ${f(-r*.9)} ${f(-r*.4)} ${f(-r*1)}" fill="none" stroke="${col}" stroke-width="${f(r*.24)}" stroke-linecap="round"/>`;
  return s}
const svg=(w,h,vb,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${body}</svg>`;
const uri=s=>'url("data:image/svg+xml,'+encodeURIComponent(s)+'")';
let uid=0;
/* Hauswappen der Kellerei */
function crest(size,o){o=o||{};const g=o.gold||'#c9a961',bg=o.bg||'#12261e',id='c'+(uid++);const serif=o.font||"'Bodoni Moda',Georgia,serif";
  return svg(size,size,'0 0 200 200',`<defs><path id="${id}t" d="M31 100A69 69 0 0 1 169 100"/><path id="${id}b" d="M23 100A77 77 0 0 0 177 100"/></defs>
<circle cx="100" cy="100" r="99" fill="${bg}"/><circle cx="100" cy="100" r="98" fill="none" stroke="${g}" stroke-width="1.2"/>
${band(100,100,90.5,4.6,44,4,g,.45)}
<circle cx="100" cy="100" r="83.5" fill="none" stroke="${g}" stroke-width=".8"/><circle cx="100" cy="100" r="59.5" fill="none" stroke="${g}" stroke-width=".8"/><circle cx="100" cy="100" r="57" fill="none" stroke="${g}" stroke-width=".35"/>
<text font-family="${serif}" font-size="9.4" font-weight="600" letter-spacing="2.1" fill="${g}" text-anchor="middle"><textPath href="#${id}t" startOffset="50%">SEKTKELLEREI FALKENRATH</textPath></text>
<text font-family="${serif}" font-size="7.6" font-weight="500" letter-spacing="2.4" fill="${g}" text-anchor="middle"><textPath href="#${id}b" startOffset="50%">HOHENLAY AM RHEIN</textPath></text>
<path d="M27 100l3-3 3 3-3 3zM167 100l3-3 3 3-3 3z" fill="${g}"/>
${wreath(100,100,45,g,11)}
<text x="100" y="121" font-family="${serif}" font-size="62" font-weight="500" fill="${o.fcol||g}" text-anchor="middle">F</text>`)}
/* Eckornament: drei Viertelbögen, ein Blattpaar auf der Diagonale */
function corner(col,rot){let arcs='';for(const R of[13,19,25])arcs+=`<path d="M${4+R} 4A${R} ${R} 0 0 1 4 ${4+R}" fill="none" stroke="${col}" stroke-width=".7"/>`;
  return svg(48,48,'0 0 48 48',`<g transform="rotate(${rot} 24 24)">${arcs}${leaf(9,9,45,17,3.6,col)}${leaf(23,23,45,9,2.2,col)}<circle cx="5.5" cy="5.5" r="2.1" fill="${col}"/><path d="M31 4h13M4 31v13" stroke="${col}" stroke-width=".7"/></g>`)}
/* Trenner: Linie, Traube, Linie. col3 färbt die Traube */
function divider(col,col2,col3){return svg(220,44,'0 0 220 44',`<path d="M4 24h76M140 24h76" stroke="${col}" stroke-width=".8"/><path d="M80 24l4-3 4 3-4 3zM132 24l4-3 4 3-4 3z" fill="${col}"/>${grapes(110,22,2.7,col3||col,col2)}`)}
/* Hintergrundmuster: verflochtene Wellen, nahtlos kachelbar */
function weave(col){let d='';for(let j=0;j<4;j++){const pts=[];for(let x=0;x<=120;x+=3){pts.push([x,30+13*Math.sin(x/120*2*Math.PI*2+j*Math.PI/2)])}d+=pts.map((p,i)=>(i?'L':'M')+f(p[0])+' '+f(p[1])).join('')}
  return svg(120,60,'0 0 120 60',`<path d="${d}" fill="none" stroke="${col}" stroke-width=".6"/>`)}
/* Wachssiegel mit unregelmäßigem Rand */
function seal(col,dark,light,ch,font){const pts=[];for(let i=0;i<72;i++){const t=i/72*2*Math.PI;const r=44+2.6*Math.sin(5*t+.6)+1.6*Math.sin(11*t+2)+1.1*Math.sin(17*t);pts.push([50+r*Math.cos(t),50+r*Math.sin(t)])}
  return svg(100,100,'0 0 100 100',`<defs><radialGradient id="sg" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="${light}"/><stop offset=".55" stop-color="${col}"/><stop offset="1" stop-color="${dark}"/></radialGradient></defs><path d="${poly(pts)}" fill="url(#sg)"/><circle cx="50" cy="50" r="31" fill="none" stroke="${dark}" stroke-width="2.2" opacity=".55"/><circle cx="50" cy="50" r="27.5" fill="none" stroke="${light}" stroke-width=".7" opacity=".5"/><text x="50" y="65" font-family="${font||"'Bodoni Moda',Georgia,serif"}" font-size="42" font-weight="600" fill="${dark}" opacity=".8" text-anchor="middle">${ch||'F'}</text>`)}
/* Rundstempel der Polizei */
function stamp(col){const id='s'+(uid++);return svg(120,120,'0 0 120 120',`<defs><path id="${id}" d="M16 60A44 44 0 0 1 104 60A44 44 0 0 1 16 60"/></defs><g fill="none" stroke="${col}"><circle cx="60" cy="60" r="56" stroke-width="2.4"/><circle cx="60" cy="60" r="34" stroke-width="1.2"/></g><text font-family="'Courier Prime','Courier New',monospace" font-size="9.5" font-weight="700" fill="${col}"><textPath href="#${id}" startOffset="0" textLength="268" lengthAdjust="spacing">KRIMINALPOLIZEI HOHENLAY ★ ASSERVATE ★ </textPath></text><text x="60" y="57" font-family="'Courier Prime','Courier New',monospace" font-size="13" font-weight="700" fill="${col}" text-anchor="middle">K 11</text><text x="60" y="72" font-family="'Courier Prime','Courier New',monospace" font-size="9" fill="${col}" text-anchor="middle">Eingang</text>`)}
/* kleines Medaillon für Stimmen */
function medal(ch,g,bg,fc){return svg(64,64,'0 0 64 64',`<circle cx="32" cy="32" r="31" fill="${bg}"/>${band(32,32,27.5,2.6,22,3,g,.5)}<circle cx="32" cy="32" r="23" fill="none" stroke="${g}" stroke-width=".8"/><text x="32" y="42" font-family="'Bodoni Moda',Georgia,serif" font-style="italic" font-size="28" font-weight="500" fill="${fc||g}" text-anchor="middle">${ch}</text>`)}
return{crest,corner,divider,weave,seal,stamp,medal,grapes,band,wreath,leaf,svg,uri}})();
