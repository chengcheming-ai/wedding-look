/* 設計圖：依領口、袖子、裙襬、布料、花樣、亮點即時畫出衣服的線稿。編號和 season.js 的 design 一致 */
globalThis.SKETCH=(()=>{
let uid=0;
const RED='M69 50 C72 62 73 72 71 84',INK='#3d1119';
// 領口：[領線, 額外線條]
const NECK=[
['Q100 64 114 45',''],['L100 80 114 45',''],['L87 65 113 65 114 45',''],['Q100 53 114 45','',1],
['Q100 54 114 45','<path class="s" d="M86 45 L88 35 Q100 39 112 35 L114 45 Q100 54 86 45Z"/><path d="M100 38V50"/>'],
['Q100 58 114 45','<path class="w" d="M86 45 Q78 56 88 66 Q98 66 100 54 Q92 54 86 45Z M114 45 Q122 56 112 66 Q102 66 100 54 Q108 54 114 45Z"/>'],
['Q100 56 114 45','<path class="s" d="M100 57 Q84 46 82 60 Q84 72 100 60 Q116 72 118 60 Q116 46 100 57Z M98 60 L90 92 L98 90 L100 62 L104 90 L111 91 L102 60Z"/>'],
['Q100 62 114 45','<path class="s" d="M86 45 Q80 54 86 60 Q88 70 95 66 Q100 76 105 66 Q112 70 114 60 Q120 54 114 45 Q100 62 86 45Z"/>'],
['L100 78 114 45','<path d="M100 78 L120 112 M97 73 L121 118"/>'],
['L85 60 Q93 54 100 66 Q107 54 115 60 L114 45',''],
['L100 70 114 45','<path class="s" d="M86 45 L80 56 L94 68 L100 70Z M114 45 L120 56 L106 68 L100 70Z"/><path d="M100 70V122"/>'],
['Q100 54 114 45','<path class="t" d="M70 53 Q84 50 86 45 Q100 54 114 45 Q116 50 130 53 Q128 66 128 72 Q100 88 72 72 Q72 62 70 53Z"/>']];
// 袖子（畫右邊，左邊鏡射）：[外形, 類別, 額外線條]
const SLEEVE=[null,
['M131 50 Q143 56 146 68 Q136 72 129 80Z',''],
['M131 50 Q152 62 156 84 Q150 80 146 86 Q141 80 137 86 Q132 82 129 84Z','','<path d="M136 58 Q142 68 146 84"/>'],
['M131 50 C160 46 166 82 150 90 L131 88Z','','<path d="M150 90 L152 95 L132 93 L131 88 M140 54 Q148 68 144 88"/>'],
['M131 50 Q146 58 153 102 L137 107 Q134 92 129 84Z',''],
['M131 50 Q148 60 161 130 L147 134 Q138 100 129 84Z',''],
['M131 50 Q147 60 156 122 L172 154 Q154 160 138 154 L143 124 Q138 100 129 84Z','','<path d="M156 122 L143 124"/>'],
['M131 50 C156 58 182 128 168 154 L155 157 C142 150 136 106 129 84Z','','<path d="M168 154 L170 161 L157 164 L155 157 M150 78 Q164 120 162 154"/>'],
['M131 50 Q150 62 168 158 L155 162 Q140 104 129 84Z','t'],
['M131 50 Q150 62 168 158 L155 162 Q140 104 129 84Z','l'],
['M131 50 Q148 62 165 160 L154 163 Q139 104 129 84Z',''],
['M129 48 Q160 74 166 126 Q146 122 124 128 Q128 100 129 84Z','','<path d="M138 60 Q150 90 148 124"/>']];
const HEM=[
['L125 206 Q100 209 75 206',''],['L146 204 Q100 218 54 204','<path d="M88 126 Q80 170 76 208 M112 126 Q120 170 124 208"/>'],
['L140 222 Q100 232 60 222',''],['L142 248 L134 243 L126 250 L118 244 L109 251 L100 245 L91 251 L82 244 L74 250 L66 243 L58 248','<path d="M85 124 L74 250 M92 124 L91 251 M100 124 V245 M108 124 L109 251 M115 124 L126 250"/>'],
['L128 250 Q100 253 72 250','<path d="M116 252 L112 204"/>'],
['L146 246 Q138 254 130 247 Q122 255 114 248 Q106 256 98 248 Q90 256 82 248 Q74 255 66 247 Q60 253 54 246','<path d="M68 164 Q76 172 84 165 Q92 173 100 166 Q108 173 116 165 Q124 172 132 164 M61 205 Q70 214 80 206 Q90 215 100 207 Q110 215 120 206 Q130 214 139 205"/>'],
['Q130 166 121 206 L146 250 Q100 262 54 250 L79 206 Q70 166 79 122','<path d="M79 206 Q100 212 121 206"/>',1],
['L158 284 Q100 298 42 284','<path d="M88 126 Q72 210 70 289 M112 126 Q128 210 130 289 M100 128 V292"/>'],
['L129 286 Q100 289 71 286',''],
['L148 250 Q128 236 100 206 Q72 236 52 250','<path d="M148 250 Q100 270 52 250" stroke-dasharray="3 3"/>']];
const PANTS='M79 122 L121 122 Q130 150 134 282 L108 282 L100 168 L92 282 L66 282 Q70 150 79 122Z';
const PAT=[null,
'<circle cx="4" cy="4" r="1.6"/><circle cx="6.4" cy="5" r="1.2"/><circle cx="13" cy="13" r="1.6"/><circle cx="11" cy="14.4" r="1.1"/>|18',
'<circle cx="10" cy="10" r="4"/><circle cx="16" cy="12" r="4"/><circle cx="11" cy="16" r="4"/><circle cx="30" cy="30" r="5"/><circle cx="35" cy="26" r="4"/>|40',
'<ellipse cx="12" cy="10" rx="11" ry="7" opacity=".5"/><ellipse cx="34" cy="32" rx="12" ry="9" opacity=".4"/>|46',
'<circle cx="4" cy="4" r="1.7"/><circle cx="10" cy="10" r="1.7"/>|12','<path d="M3 0V6"/>|6','<path d="M0 0H12M0 0V12"/>|12',
'<path d="M0 0h4v4h4v4h-4v-4h-4z"/>|8','<path d="M4 14Q10 4 16 10T24 6M12 9q-3-5 1-6" fill="none"/>|26',null,'<path d="M0 8L4 2L8 8" fill="none"/>|8',null];
const FAB=['g','g','','<path d="M4 14Q9 6 14 12T22 8M10 16l3 4" fill="none"/><circle cx="8" cy="6" r="2" fill="none"/>|20','<path d="M0 2H8M2 0V8M5 5h2" stroke-dasharray="2 1.5"/>|8','v','<path d="M10 2Q18 10 10 18Q2 10 10 2Z" fill="none"/>|20','<path d="M0 0L6 6M6 0L0 6"/>|6','<path d="M0 0L3 4L6 0" fill="none"/>|6','<path d="M2 0V5"/>|4','<path d="M0 4L4 0"/>|5','<path d="M2 1v2M1 2h2M9 7v2M8 8h2"/>|13'];
const ACC=[
'<path class="s" d="M100 122 Q84 110 82 122 Q84 134 100 122 Q116 134 118 122 Q116 110 100 122Z M98 124 L90 156 L97 154 L101 125 L105 155 L111 153 L102 124Z"/>',
'<path class="d" d="M79 119 L121 119 L121 126 L79 126Z"/><rect class="o" x="96" y="118" width="8" height="9"/>',
[72,82,92,102,112].map(y=>`<circle class="p" cx="100" cy="${y}" r="2.6"/>`).join(''),
[72,86,100].map(y=>`<path d="M91 ${y}H109"/><circle class="o" cx="100" cy="${y}" r="2.4"/>`).join(''),
'<g class="s"><circle cx="122" cy="58" r="6"/><circle cx="130" cy="62" r="6"/><circle cx="125" cy="69" r="6"/><circle cx="117" cy="65" r="6"/></g><circle class="o" cx="124" cy="63" r="3"/>',
'@','<circle class="o" cx="118" cy="74" r="5"/><circle class="p" cx="118" cy="74" r="2.2"/>',
'<path class="s" d="M79 122 Q72 132 80 136 Q86 146 92 137 Q100 148 107 137 Q114 146 120 136 Q128 132 121 122Z"/>',
'<path d="M80 108 Q100 112 119 122 M80 116 Q100 118 120 124 M80 126 Q100 124 121 126 M81 134 Q100 130 121 128"/>',
'<path class="s" d="M85 43 Q100 52 115 43 L116 50 Q100 60 84 50Z M108 53 L118 98 L108 96 L102 55Z"/>',
[78,92,106].map(y=>`<circle class="o" cx="94" cy="${y}" r="2.6"/><circle class="o" cx="106" cy="${y}" r="2.6"/>`).join(''),'#'];
// 沒改的部分，從原款推測
function base(s,l){
 const h=f=>l[4].split(' ').includes(f),n=l[0]+l[2].join(),q=s==='qipao',o={pants:h('pants')};
 o.neck=h('high')?4:h('v')?(/交叉/.test(n)?8:1):/方領/.test(n)?2:/襯衫/.test(n)?10:0;
 o.sleeve=/喇叭/.test(n)?6:/泡泡/.test(n)?3:/透膚七分/.test(n)?5:/紗|網/.test(n)&&h('sleeve')?8:/七分/.test(n)?5:/寬袖/.test(n)?6:/法式/.test(n)?1:h('sleeve')?10:/短袖/.test(n)?4:0;
 o.hem=h('maxi')?(h('flare')?7:8):h('midi')?(/百褶/.test(n)?3:/層次/.test(n)?5:h('flare')?2:4):h('flare')?1:0;
 if(h('midi')&&h('flare')&&o.hem===2)o.hem=2;
 o.fabric=/緞/.test(n)?0:/蕾絲/.test(n)?3:/粗花呢/.test(n)?4:/絲絨/.test(n)?5:/緹花/.test(n)?6:/針織/.test(n)?8:/雪紡/.test(n)?2:/閃/.test(n)?11:-1;
 o.pattern=/水彩/.test(n)?3:/碎花/.test(n)?1:/花朵|紗花|印花/.test(n)?2:/點點/.test(n)?4:/直紋|細紋/.test(n)?5:/格紋/.test(n)?6:/刺繡/.test(n)?8:/滾邊/.test(n)?9:/漸層/.test(n)?11:-1;
 o.accent=/蝴蝶結/.test(n)?0:/腰帶|細鍊/.test(n)?1:/胸針/.test(n)?6:q?3:/綁帶/.test(n)?0:-1;
 o.jacket=h('suit')&&s!=='qipao';o.split=/skirt|blouse|tweed/.test(s);return o;
}
function draw(s,l,mod,hex,cls=''){
 const o=base(s,l);for(const k in mod)if(mod[k]>=0)o[k]=mod[k];
 const id='k'+(++uid),nk=NECK[o.neck],sl=SLEEVE[o.sleeve],hm=HEM[o.hem];
 const body=`M86 45 ${nk[0]} ${nk[2]?'L124 47 ':''}L131 50 C128 62 127 72 129 84 C128 100 122 112 121 122 L79 122 C78 112 72 100 71 84 C73 72 72 62 69 50 ${nk[2]?'L76 47 ':''}Z`;
 const skirt=o.pants?PANTS:`M79 122 L121 122 ${hm[0]} ${hm[2]?'':'Z'}`;
 const lum=parseInt(hex.slice(1,3),16)*.3+parseInt(hex.slice(3,5),16)*.6+parseInt(hex.slice(5),16)*.1,on=lum>150?'#3d1119':'#fff6e6';
 const defs=[],over=[],P=(d,i,op)=>{const [a,n]=d.split('|');defs.push(`<pattern id="${id}${i}" width="${n}" height="${n}" patternUnits="userSpaceOnUse"><g fill="${on}" stroke="${on}" stroke-width=".9">${a}</g></pattern>`);over.push([`url(#${id}${i})`,op])};
 const f=FAB[o.fabric];if(f==='g'||f==='v'){defs.push(`<linearGradient id="${id}f" x1="0" x2="1" y1="0" y2=".25"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".3" stop-color="#fff" stop-opacity="${f==='g'?(o.fabric?.3:.5):.05}"/><stop offset=".5" stop-color="#000" stop-opacity="${f==='g'?.12:.4}"/><stop offset=".72" stop-color="#fff" stop-opacity="${f==='g'?(o.fabric?.22:.42):.16}"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>`);over.push([`url(#${id}f)`,1])}else if(f)P(f,'f',.38);
 if(PAT[o.pattern])P(PAT[o.pattern],'p',o.pattern===8?.5:.72);
 if(o.pattern===11){defs.push(`<linearGradient id="${id}g" x1="0" x2="0" y1="45" y2="260" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>`);over.push([`url(#${id}g)`,1])}
 const ln=o.pattern===9?' stroke-width="3.4" stroke="#c9a266"':'',fill=(d,x='')=>`<path d="${d}" fill="${hex}"${x}/>`+over.map(([u,op])=>`<path d="${d}" fill="${u}" opacity="${op}" stroke="none"/>`).join('')+`<path d="${d}" fill="none"${ln}/>`;
 const arm=sl?(sl[1]?`<path d="${sl[0]}" fill="${hex}" opacity=".45"/>${sl[1]==='l'?`<path d="${sl[0]}" fill="none" stroke-dasharray="2 2.4" stroke-width="3"/>`:''}<path d="${sl[0]}" fill="none"/>`:fill(sl[0])+(sl[2]||'')):'';
 let ac=o.accent>=0?ACC[o.accent]:'';
 if(ac==='@')ac=[...Array(9)].map((_,i)=>{const t=i/8,y=o.neck===1||o.neck===8?46+34*(1-Math.abs(2*t-1)):46+13*Math.sin(Math.PI*t);return `<circle class="p" cx="${86+28*t}" cy="${y+3}" r="2.1"/>`}).join('');
 if(ac==='#')ac=`<path d="M79 122 L121 122 ${hm[0]}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="1.5 3.5" clip-path="url(#${id}c)"/>`,defs.push(`<clipPath id="${id}c"><rect x="0" y="198" width="200" height="110"/></clipPath>`);
 const jk=o.jacket?`<path class="s" d="M84 46 L69 50 C72 66 72 76 70 88 L73 ${o.pants?150:132} L97 ${o.pants?150:132} L98 96Z M116 46 L131 50 C128 66 128 76 130 88 L127 ${o.pants?150:132} L103 ${o.pants?150:132} L102 96Z"/><path d="M84 46 L82 66 L98 96 M116 46 L118 66 L102 96"/>`:'';
 return `<svg class="sk ${cls}" viewBox="26 26 148 276" role="img" aria-label="設計圖" style="--c:${hex}" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><defs>${defs.join('')}</defs>${arm}<g transform="matrix(-1 0 0 1 200 0)">${arm}</g>${fill(skirt)}${o.pants?'':hm[1]}${fill(body)}${o.split?'<path d="M79 122H121" stroke-width="3"/>':''}${nk[1]}${jk}${ac}</svg>`;
}
return {draw,base};
})();
