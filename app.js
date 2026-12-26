const $=s=>document.querySelector(s),stage=$('#stage'),bg=$('#bg'),body=document.body;
const {scenes:SCENE,colors:COLOR,styles:STYLE,acc:ACC,design:DES,hex:HEX}=SEASON;
// 上線並加入 GoatCounter 統計碼後才會真正計數；不會送出名字和身高
function track(n){if(window.goatcounter&&goatcounter.count)goatcounter.count({path:'ev/'+n,title:n,event:true})}
const img=n=>`img/${n}.webp`,tn=n=>`img/t/${n}.webp`,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LOCAL=location.protocol==='file:',PREVIEW=LOCAL&&new URLSearchParams(location.search).has('preview');
const esc=s=>s.replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const st={name:'',who:'',scene:'hotel',season:'',weather:'',want:'',mood:'',worry:'',color:'',h:0,prop:'even',shape:'any',style:'knee',look:0,neck:-1,sleeve:-1,hem:-1,fabric:-1,pattern:-1,accent:-1,outer:0,bag:0,shoe:0,gem:0,hair:0,model:'tw'};
const you=()=>st.name||'你';

/* ---------- 認識你：每題點一下就往前，下一題開頭會先回應上一題 ---------- */
const ASK=[
{k:'who',bg:()=>'wine',q:()=>`${st.name?esc(st.name)+'，':''}是誰要結婚了？`,o:{bestie:['我的好姊妹','那你一定會被拍很多照。'],friend:['老同學、老朋友','好久不見的人都會在，要漂亮一點。'],coworker:['同事','隔天還要上班見面，好看又不過頭最剛好。'],family:['家人、親戚','長輩會牽著你的手聊天，喜氣一點準沒錯。'],partner:['另一半的朋友','很多人第一次見到你，第一眼很重要。'],boss:['主管、客戶','要得體，也要讓人記得你。']}},
{k:'scene',place:true},
{k:'season',bg:()=>st.scene,q:()=>'婚禮在哪一個季節？',o:{spring:['春天','春天的顏色最好挑。'],summer:['夏天','布料輕一點，整晚都舒服。'],autumn:['秋天','最好穿的季節，層次可以多一點。'],winter:['冬天','放心，保暖和好看可以一起。']}},
{k:'weather',bg:()=>st.scene,q:()=>'<b class="k">那幾天的天氣，</b><b class="k">大概是？</b>',only:()=>SKY[st.season]||SKY.spring,o:{sun:['晴朗舒服','太好了，什麼料子都能穿。'],hot:['悶熱會流汗','那就不要緊貼身體，頭髮也收起來。'],rain:['會下雨','裙襬短一點，鞋子選不怕濕的。'],cool:['早晚偏涼','帶一件好看的小外套就夠了。'],wind:['風很大','裙子要穩，頭髮要固定好。'],cold:['冷到要穿大衣','大衣也算造型的一部分。'],any:['還不知道','那我挑晴天雨天都能穿的。']}},
{k:'want',pics:true,q:()=>'你想穿什麼樣式去？',o:{dress:['及膝洋裝','waist1','一件就完成，最不會出錯。'],long:['長洋裝','modest1','長裙襬，走起路來特別好看。'],skirt:['上衣配裙子','skirt1','拆開來，平常也能穿。'],pants:['褲裝','suit2','褲裝也可以很隆重。'],jacket:['小外套套裝','tweed2','外套一穿，就有赴宴的樣子。'],qipao:['改良旗袍','qipao4','長輩看了一定開心。']},skip:['any','還沒想法，先幫我挑','沒關係，我每種都幫你看一看。']},
{k:'mood',pics:true,q:()=>'門打開的那一刻，你想讓大家看見什麼樣的你？',o:{gentle:['溫柔的','puff2','溫柔不是沒有個性，我懂。'],sharp:['俐落的','suit4','好，不拖泥帶水。'],shine:['亮眼的','puff3','亮眼，但不搶新娘的光。'],calm:['安靜有氣質的','modest3','不搶話，但大家都會看你。'],fun:['有點特別的','print4','你應該不想跟別人撞衫。'],classic:['古典的','qipao1','有些美，放多久都不會舊。']}},
{k:'worry',bg:()=>st.scene,q:()=>'<b class="k">老實說，</b><b class="k">你最擔心哪一件事？</b>',o:{feet:['站太久，腳會痛','鞋子交給我，不會讓你偷偷脫鞋。'],petite:['看起來不夠高','比例可以靠腰線和裙長調整。'],arms:['露手臂不自在','那就不露，一樣好看。'],same:['跟別人撞衫','我會挑比較少見的。'],loud:['太隆重，搶了風頭','好，把光留給新人。'],once:['買了只穿一次','我會挑平常也能穿的。']}}];
// 每個季節只列合理的天氣
const SKY={spring:['sun','rain','cool','wind','hot','any'],summer:['sun','hot','rain','wind','any'],autumn:['sun','cool','rain','wind','hot','any'],winter:['cold','cool','rain','wind','sun','any']};
// 樣式對應的款式分類
const WANT={dress:['knee','waist','puff','lace','print'],long:['long','modest','lace'],skirt:['skirt','blouse'],pants:['suit'],jacket:['tweed'],qipao:['qipao']};
const said=k=>{const q=ASK.find(x=>x.k===k),o=q?.skip?.[0]===st[k]?q.skip:q?.o?.[st[k]];return o?o[o.length-1]:''};

/* ---------- 推薦（全部在瀏覽器裡計算） ---------- */
const W={
mood:{gentle:'puff3 print3 lace1 waist1 blouse1',sharp:'suit4 tweed2 knee2',shine:'lace3 qipao2 waist2 tweed1',calm:'long4 modest2 blouse2 skirt1',fun:'print2 tweed2 suit2 puff1 qipao1',classic:'qipao3 knee3 modest3 waist1'},
who:{bestie:'lace1 puff1 print1 waist1',friend:'waist1 skirt1 tweed1',coworker:'knee2 blouse2 suit1 skirt1',family:'modest2 qipao2 knee1',partner:'waist2 knee1 tweed1',boss:'suit2 knee2 modest1 tweed1'},
scene:{hotel:'lace1 tweed1 waist1 long1',chinese:'qipao3 modest1',lunch:'print1 blouse1 skirt1 knee1 puff1',church:'modest2 waist1 long1 knee1',garden:'print3 skirt2 puff2 lace-1',beach:'print2 long2 skirt1 suit-2 tweed-2'},
worry:{same:'lace1 qipao1 tweed1',loud:'blouse2 knee1 skirt1 long1 lace-1 qipao-1',once:'skirt3 blouse3 suit2 tweed2 qipao-2'}};
const styleScore=s=>Object.keys(W).reduce((a,k)=>{const m=(W[k][st[k]]||'').match(new RegExp(`(?:^| )${s}(-?\\d)`));return a+(m?+m[1]:0)},0);
const PROP={long:'上身較長',even:'差不多',leg:'腿較長'};
const SHAPE={any:'都還好',shoulder:'肩膀較寬',hip:'臀部較寬',straight:'線條較直',curve:'腰線明顯'};
const small=b=>b.h?b.h<158:b.worry==='petite';
// [成立條件, 款式特徵, 加減分, 理由]
const RULES=[
[small,'short',2,'裙襬在膝上，腿的線條會拉長'],[small,'knee',2,'裙襬在膝蓋附近，不會壓身高'],[small,'waist',1,'腰線清楚，整個人更修長'],[small,'midi',-1],
[b=>b.h>=168,'maxi',2,'你的身高撐得起長裙襬'],[b=>b.h>=168,'pants',1,'長褲的直線條很適合你的身高'],[b=>b.h>=168,'short',-1],
[b=>b.h>=158&&b.h<168,'midi',1,'中長裙襬和你的身高很平衡'],[b=>b.h>=158&&b.h<168,'knee',1,'及膝長度和你的身高很平衡'],
[b=>b.prop==='long','waist',2,'腰線往上提，腿看起來更長'],[b=>b.prop==='leg','maxi',1,'長裙襬能延續你的腿部線條'],[b=>b.prop==='leg','pants',1,'長褲正好展現腿長'],
[b=>b.shape==='shoulder','v',2,'V 形領口讓肩線更柔和'],[b=>b.shape==='shoulder','flare',1,'裙襬有份量，上下比較平衡'],[b=>b.shape==='shoulder','vol',-3],
[b=>b.shape==='hip','flare',2,'傘狀裙襬順著臀線散開，活動自在'],[b=>b.shape==='hip','vol',1,'肩膀有設計，上下比較平衡'],
[b=>b.shape==='straight','flare',1,'裙襬做出弧度，線條更有變化'],[b=>b.shape==='straight','vol',1,'袖子的份量增加層次'],
[b=>b.shape==='curve','waist',2,'收腰剪裁順著你的腰線'],
[b=>b.worry==='arms','sleeve',4,'袖子遮住手臂，舉杯也自在'],[b=>b.worry==='loud','shiny',-4],
[b=>b.weather==='cold','sleeve',2,'有袖子，冷天比較暖'],[b=>b.weather==='cool','sleeve',1,'有袖子，早晚涼也不怕'],
[b=>b.weather==='rain','maxi',-3],[b=>b.weather==='rain','knee',2,'裙襬不會沾到地上的水'],[b=>b.weather==='rain','pants',1,'下雨天，褲裝最好走'],
[b=>b.weather==='wind','flare',-1],[b=>b.weather==='wind','pants',2,'風再大，也不用顧裙子'],
[b=>b.weather==='hot','high',-1],[b=>b.weather==='hot','suit',-2],[b=>b.weather==='hot','half',3,'短袖套裝，正式又不悶'],[b=>b.weather==='hot'&&b.worry!=='arms','sleeve',-1],
[b=>b.mood==='calm','plain',2,'沒有多餘的裝飾，很安靜'],[b=>b.mood==='shine','shiny',3,'有一點光澤，燈光會找到你'],[b=>b.scene==='chinese','high',2,'立領和中式餐廳很搭']];
const has=(l,f)=>l[4].split(' ').includes(f);
const hits=l=>RULES.filter(r=>r[0](st)&&has(l,r[1]));
// 選「想讓大家看見什麼樣的你」時點到的那張照片，那一套要加分
const picked=(s,l)=>ASK.find(q=>q.k==='mood').o[st.mood]?.[1]===s+(STYLE[s][2].indexOf(l)+1);
const score=(s,l)=>styleScore(s)+(picked(s,l)?2.5:0)+hits(l).reduce((a,r)=>a+r[2],0)*.8+(l[5]?.6:0);
const all=()=>Object.keys(STYLE).flatMap(s=>STYLE[s][2].map((l,i)=>({s,i,l,v:score(s,l)})));
// 分數接近時，依名字和答案固定換一批，不會每個人都看到同一套
const luck=x=>{let h=7;for(const c of st.name+st.who+st.season+st.weather+st.h+x.s+x.i)h=(h*31+c.codePointAt(0))%9973;return h/9973*3.2};
// 前 3 套：先照選好的樣式挑，再讓分類盡量不重複
function top3(){
 const want=WANT[st.want]||Object.keys(STYLE);let L=all().filter(x=>want.includes(x.s));
 if(st.worry==='arms'){const y=L.filter(x=>has(x.l,'sleeve'));if(y.length>=3)L=y}
 L=L.map(x=>(x.v+=luck(x),x)).sort((a,b)=>b.v-a.v);
 const out=[],n={};for(let cap=1;out.length<3&&cap<4;cap++)for(const x of L)if(out.length<3&&!out.includes(x)&&(n[x.s]||0)<cap){out.push(x);n[x.s]=(n[x.s]||0)+1}
 return out;
}
const MOODY={gentle:'溫柔',sharp:'俐落',shine:'亮眼',calm:'安靜',fun:'特別',classic:'古典'};
function why(x){
 const r=[];if(picked(x.s,x.l))r.push('就是你剛剛一眼看中的那張');else if(st.mood&&new RegExp(`(?:^| )${x.s}[2-9]`).test(W.mood[st.mood]))r.push(`有你要的${MOODY[st.mood]}`);
 r.push(...hits(x.l).filter(a=>a[2]>0).sort((a,b)=>b[2]-a[2]).slice(0,2).map(a=>a[3]));
 if(st.worry==='arms'&&!has(x.l,'sleeve'))r.unshift('配一件外搭，手臂就遮住了');
 if(st.worry==='once'&&/skirt|blouse|suit|tweed/.test(x.s))r.push('換雙鞋，平常也能穿');
 if(x.l[5])r.push(x.l[5]);return r.slice(0,3);
}
// 腰到下襬的估算長度：腰高約身高 62%，再減去下襬離地的比例
// 改設計：-1 表示照原款
const allow=k=>!DES.find(d=>d[0]===k)[2].split(' ').includes(st.style);
const mods=()=>Object.fromEntries(DES.map(d=>[d[0],allow(d[0])?st[d[0]]:-1]));
const changed=()=>DES.filter(d=>mods()[d[0]]>=0).map(d=>[d[1],d[3][st[d[0]]][0]]);
const sketch=(extra={},cls)=>SKETCH.draw(st.style,look(),{...mods(),...extra},HEX[st.color],cls);
const covered=()=>{const m=mods().sleeve;return m<0?has(look(),'sleeve'):DES[1][3][m][2].includes('arms')};
const HEM={short:.36,knee:.29,midi:.18,maxi:.04,pants:.02};
function hem(l){if(!st.h)return'';const k=(l===look()&&mods().hem>=0?DES[2][3][st.hem][3]:0)||Object.keys(HEM).find(x=>has(l,x)),c=Math.round(((st.prop==='long'?.608:st.prop==='leg'?.632:.62)-HEM[k])*st.h);return `${k==='pants'?'褲長':'裙長'}約 ${c-2} 到 ${c+2} 公分（從腰量起）`}
const fits=tags=>{const c=new Set([st.who,st.scene,st.season,st.weather,st.mood,st.worry,st.style,st.color,small(st)?'petite':'']);return tags.split(' ').filter(t=>c.has(t)).length};
function colors(){return Object.entries(COLOR).map(([k,v])=>[k,fits(v[2])+(v[3]?.5:0)-(k==='black'&&/family/.test(st.who)?3:0)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
// 不適合當天的配件往後排：大衣只給冷天、涼鞋只給晴天熱天、整身黑要避開
const off=(k,t)=>{const h=x=>t.split(' ').includes(x),w=st.weather,cold=w==='cold';let n=0;
 if(k==='outer')n+=h('coat')!==cold&&(h('coat')||cold)?9:0;
 if(h('open')&&!/sun|hot/.test(w))n+=9;
 if(h('open')&&/winter/.test(st.season))n+=9;
 if(h('dry')&&w==='rain')n+=9;
 if(h('blk')&&st.color==='black')n+=9;return n};
function dress(){
 const l=look(),arms=st.worry==='arms'&&!covered();
 for(const [k,,,list] of ACC)st[k]=list.map((x,i)=>[i,fits(x[2])+(x[2].split(' ').includes(st.worry)?3:0)+(x[4]?.4:0)-off(k,x[2])]).sort((a,b)=>b[1]-a[1])[0][0];
 // 套裝已有外套；熱天在戶外也不加外搭
 if(st.weather!=='cold'&&!arms&&(has(l,'suit')||(st.weather==='hot'&&/garden|beach/.test(st.scene))))st.outer=-1;
}
// 把清單依適合程度排序；熱天避開厚布料，怕露手臂避開短袖
const rank=list=>list.map((a,i)=>[i,fits(a[2])+(a[2].split(' ').includes(st.worry)?3:0)-(st.weather==='hot'&&/cold|winter/.test(a[2])?9:0)-(st.weather==='cold'&&/hot|summer/.test(a[2])?9:0)]).sort((a,b)=>b[1]-a[1]).map(a=>a[0]);
const look=()=>STYLE[st.style][2][st.look],lookImg=()=>st.style+(st.look+1);
const accOf=k=>st[k]<0?null:ACC.find(a=>a[0]===k)[3][st[k]];

/* ---------- 共用元件 ---------- */
let shown='';
function back(n,{soft=false,e}={}){
 const key=n+soft;if(key===shown)return;shown=key;
 const d=document.createElement('div');d.innerHTML=`<img src="${img(n)}" alt="">`;if(soft)d.classList.add('soft');
 if(e){const r=e.currentTarget.getBoundingClientRect();d.classList.add('wipe');d.style.setProperty('--x',r.left+r.width/2+'px');d.style.setProperty('--y',r.top+r.height/2+'px')}
 bg.append(d);setTimeout(()=>{while(bg.firstChild!==d&&d.parentNode)bg.firstChild.remove()},1600);
}
const preload=a=>a.forEach(n=>{new Image().src=n});
const go_=(t,id='')=>`<button class="go" ${id&&`id="${id}"`} type="button"><span>${t}</span></button>`;
const plain=(t,id)=>`<button class="plain" id="${id}" type="button">${t}</button>`;
const tag=t=>t?'<em class="now">本季</em>':'';
function sheet(title,items,cur,pick,{groups,skip}={}){
 const d=$('#drawer');let g='';
 d.innerHTML=`<div class="head"><h2>${title}</h2><button class="x" type="button">收起</button></div>${groups?`<div class="tabs"><button type="button" data-g="" aria-pressed="true">全部</button>${groups.map(([k,n])=>`<button type="button" data-g="${k}" aria-pressed="false">${n}</button>`).join('')}</div>`:''}<div class="grid">${items.map(x=>`<button type="button" data-id="${x.id}" data-in="${x.g||''}" aria-pressed="${x.id===cur}">${x.svg||`<img loading="lazy" src="${tn(x.img)}" alt="">`}<b>${x.name}${tag(x.now)}</b><span>${x.line}</span></button>`).join('')}</div>${skip?`<div class="foot">${plain(skip,'none')}</div>`:''}`;
 const done=v=>{d.close();pick(v)};
 d.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>done(b.dataset.id));
 d.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{g=b.dataset.g;d.querySelectorAll('[data-g]').forEach(x=>x.setAttribute('aria-pressed',x===b));d.querySelectorAll('[data-id]').forEach(x=>x.hidden=!!g&&x.dataset.in!==g);d.scrollTop=0});
 if(skip)$('#none').onclick=()=>done(-1);
 d.querySelector('.x').onclick=()=>d.close();d.showModal();d.scrollTop=0;
}
$('#drawer').onclick=e=>{if(e.target===e.currentTarget)e.currentTarget.close()};

/* ---------- 每一幕 ---------- */
const ACT={
card(){
 back('wine');
 stage.innerHTML=`<section class="act" id="card">${INVITE.falling}<div class="fan" aria-hidden="true"><img src="${img('tweed2')}" alt=""><img src="${img('waist3')}" alt="">${INVITE.card(esc(you()))}</div><form><p class="reply">喜酒穿搭推薦</p><h1>收到喜帖了，<b class="k">要穿什麼去？</b></h1><p class="mood">回答 ${ASK.length} 個小問題，我從 ${all().length} 套裡挑 3 套給你，連包包、鞋子和髮型都配好。</p><label for="nm">先告訴我，喜帖上寫誰的名字？</label><input id="nm" maxlength="8" autocomplete="off" placeholder="你的名字或小名" value="${esc(st.name)}"><button class="go"><span>幫我挑一套</span></button></form><button class="plain" id="say" type="button">意見反饋</button></section>`;
 $('#say').onclick=()=>feedback('card');
 preload(['hotel','chinese'].map(img));
 $('#nm').oninput=e=>{st.name=e.target.value.trim();$('.you').textContent=you()};
 $('form').onsubmit=e=>{e.preventDefault();$('#nm').blur();$('#card').classList.add('open');track('open');setTimeout(()=>go('ask',0),calm?0:900)};
},
ask(i){
 const q=ASK[i],prev=i?said(ASK[i-1].k):'';if(!q)return;
 const next=()=>i<ASK.length-1?go('ask',i+1):go('color');
 const hi=prev?`<p class="reply">${prev}</p>`:'';
 if(q.place){
  back(st.scene);
  stage.innerHTML=`<section class="act">${hi}<h2 tabindex="-1">喜酒辦在哪裡？</h2><p class="mood" aria-live="polite">${SCENE[st.scene][1]}</p><div class="words">${Object.entries(SCENE).map(([k,v])=>`<button type="button" data-v="${k}" aria-pressed="${k===st.scene}">${v[0]}</button>`).join('')}</div>${go_('就是這裡')}</section>`;
  preload(Object.keys(SCENE).map(img));
  stage.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{st.scene=b.dataset.v;back(st.scene);$('.mood').textContent=SCENE[st.scene][1];stage.querySelectorAll('[data-v]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  $('.go').onclick=next;return;
 }
 q.pics?back(st.scene,{soft:true}):back(q.bg(),{soft:q.bg()===st.scene});
 stage.innerHTML=`<section class="act ${q.pics?'pics':''}">${hi}<h2 tabindex="-1">${q.q()}</h2><div class="cards" data-k="${q.k}">${Object.entries(q.o).filter(([k])=>!q.only||q.only().includes(k)).map(([k,v],n)=>`<button type="button" data-v="${k}" style="--n:${n}" aria-pressed="${st[q.k]===k}">${q.pics?`<img src="${tn(v[1])}" alt="">`:''}<span>${v[0]}</span></button>`).join('')}</div>${q.skip?`<div class="row"><button class="plain" type="button" data-v="${q.skip[0]}">${q.skip[1]}</button></div>`:''}</section>`;
 let busy=false;
 stage.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{if(busy)return;busy=true;st[q.k]=b.dataset.v;stage.querySelectorAll('[data-v]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('.cards').classList.add('done');setTimeout(next,calm?0:620)});
},
color(){
 const O=colors();if(!st.color)st.color=O[0];back(st.color);
 const sw=k=>`<button type="button" data-v="${k}" aria-pressed="${k===st.color}"><i style="background-image:url(${tn(k)})"></i><span>${COLOR[k][0]}</span>${tag(COLOR[k][3])}</button>`;
 const line=()=>COLOR[st.color][1]+(COLOR[st.color][3]?COLOR[st.color][3]+'。':'');
 const three=O.slice(0,3).includes(st.color)?O.slice(0,3):[st.color,...O.slice(0,2)];
 stage.innerHTML=`<section class="act"><p class="reply">${said('worry')}</p><h2 tabindex="-1"><b class="k">我先替你抽了三塊布，</b><b class="k">摸摸看。</b></h2><p class="mood" aria-live="polite">${line()}</p><div class="cloth">${three.map(sw).join('')}</div><div class="row">${go_('就是這塊')}${plain(`看全部 ${O.length} 塊`,'all')}</div></section>`;
 const bind=()=>stage.querySelectorAll('[data-v]').forEach(b=>b.onclick=e=>{st.color=b.dataset.v;back(st.color,{e});$('.mood').textContent=line();stage.querySelectorAll('[data-v]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 bind();preload(three.map(img));
 $('#all').onclick=()=>{$('.cloth').classList.add('full');$('.cloth').innerHTML=O.map(sw).join('');$('#all').remove();bind()};
 $('.go').onclick=()=>go('body');
},
body(){
 back(st.color,{soft:true});
 const row=(k,o)=>`<div class="chips" data-k="${k}">${Object.entries(o).map(([v,n])=>`<button type="button" data-o="${v}" aria-pressed="${st[k]===v}">${n}</button>`).join('')}</div>`;
 stage.innerHTML=`<section class="act" id="body"><h2 tabindex="-1">最後，站直讓我看看。</h2><p class="mood">裙長差三公分，整個人就不一樣。</p><div class="tall"><output for="h">${st.h||160}</output><span>公分</span></div><input id="h" type="range" min="140" max="185" value="${st.h||160}" aria-label="身高，公分"><p class="askl">上身和腿的比例</p>${row('prop',PROP)}<p class="askl">身形線條</p>${row('shape',SHAPE)}<div class="row">${go_('量好了')}${plain('先不填','skip')}</div><p class="small">用來挑款式和試拍，不會記錄下來。</p></section>`;
 $('#h').oninput=e=>{$('output').textContent=e.target.value};
 stage.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{st[b.parentNode.dataset.k]=b.dataset.o;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 const on=()=>curtain('<b class="k">讓我想一下，</b><b class="k">什麼最適合你。</b>',()=>go('read'));
 $('.go').onclick=()=>{st.h=+$('#h').value;on()};
 $('#skip').onclick=()=>{st.h=0;st.prop='even';st.shape='any';on()};
},
read(){
 back(st.scene,{soft:true});track('read');
 const n=k=>ASK.find(x=>x.k===k).o[st[k]]?.[0]||'';
 const sky=st.weather&&st.weather!=='any'?n('weather'):'',L=[`${n('who')||'朋友'}的婚禮，在${SCENE[st.scene][0].replace('儀式','').replace('婚禮','')}。`,`${n('season')||'那天'}${sky?'，'+sky:''}。`,WANT[st.want]?`你想穿${n('want')}去。`:'樣式還沒決定，交給我。',st.mood?`你想讓人先看見${n('mood').replace(/的$/,'')}的自己。`:'',st.worry?`而你擔心的是${n('worry').replace('，','')}。`:''].filter(Boolean);
 stage.innerHTML=`<section class="act" id="read"><h2 tabindex="-1">${esc(you())}，我大概認識你了。</h2>${L.map((x,i)=>`<p class="say" style="--n:${i}">${x}</p>`).join('')}<p class="say" style="--n:${L.length}">所以，我從 ${all().length} 套裡挑了 3 套給你。</p><div class="row">${go_('看看我挑的')}</div></section>`;
 preload(top3().map(x=>img(x.s+(x.i+1))));
 $('.go').onclick=()=>go('look',0);
},
look(i){
 const T=top3(),x=typeof i==='string'?{s:i.split('.')[0],i:+i.split('.')[1],own:true}:T[i];x.l=STYLE[x.s][2][x.i];
 st.style=x.s;st.look=x.i;back(st.scene,{soft:true});const w=why(x),l=x.l;
 stage.innerHTML=duo(lookImg(),l[3],`${l[0]}的款式參考照片`,`<p class="of">${x.own?STYLE[x.s][0]:['我最想讓你試的一套','第二套，換個心情','第三套，給你一點意外'][i]}</p><h2 tabindex="-1">${l[0]}</h2><p class="mood">${l[1]}</p>${w.length||st.h?`<ul class="fit">${w.map(a=>`<li>${a}</li>`).join('')}${st.h?`<li>${hem(l)}</li>`:''}</ul>`:''}<div class="chip"><i style="background-image:url(${tn(st.color)})"></i><span>款式看照片，顏色用${COLOR[st.color][0]}</span></div><div class="row">${go_('穿上這套')}${plain(x.own?'回到推薦的 3 套':i<2?'看下一套':'再看第一套','next')}${plain('自己翻衣櫃','closet')}</div>`);
 const key=x.s+x.i;$('.go').onclick=()=>{track('look-'+lookImg());if(st.base!==key){for(const d of DES)st[d[0]]=-1;st.base=key}go('design')};
 $('#next').onclick=()=>go('look',x.own?0:(i+1)%3);
 $('#closet').onclick=()=>sheet(`整個衣櫃，${all().length} 套`,all().map(a=>({id:a.s+'.'+a.i,g:a.s,img:a.s+(a.i+1),name:a.l[0],line:STYLE[a.s][0],now:a.l[5]})),x.s+'.'+x.i,v=>go('look',v),{groups:Object.entries(STYLE).map(([k,v])=>[k,v[0]])});
},
design(){
 back(st.color,{soft:true});const l=look(),n=changed().length;
 const row=([k,name,,list])=>{const v=st[k],a=v>=0?list[v]:null;return `<button type="button" data-s="${k}"><small>${name}</small><b>${a?a[0]:'照原款'}</b></button>`};
 stage.innerHTML=`<section class="act" id="look"><div class="pic paper">${sketch({},'big')}<img src="${tn(lookImg())}" alt="${l[0]}的原款照片"><p>${COLOR[st.color][0]}．${n?`改了 ${n} 個地方`:'原款'}</p></div><div class="txt long"><h2 tabindex="-1">有想改的地方嗎？</h2><p class="mood">${l[0]}的設計圖。點一下就能換，不改也很好看。</p><div class="parts">${DES.filter(d=>allow(d[0])).map(row).join('')}<button type="button" data-s="color"><small>顏色</small><b><i style="background:${HEX[st.color]}"></i>${COLOR[st.color][0]}</b></button></div><div class="row">${go_(n?'就穿這件':'就穿原款')}${plain('幫我改一版','mix')}${n?plain('全部還原','undo'):''}</div></div></section>`;
 const redo=k=>{const y=$('#look').scrollTop;show('design');$('#look').classList.add('still');$('#look').scrollTop=y;$(`[data-s=${k}]`)?.focus({preventScroll:true})};
 stage.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const k=b.dataset.s;
  if(k==='color')return sheet('顏色，適合你的排在前面',colors().map(c=>({id:c,img:c,name:COLOR[c][0],line:COLOR[c][1],now:COLOR[c][3]})),st.color,v=>{st.color=v;redo(k)});
  const [,name,,list]=DES.find(d=>d[0]===k);
  sheet(`${name}，適合你的排在前面`,rank(list).map(i=>({id:String(i),svg:sketch({[k]:i}),name:list[i][0],line:list[i][1]})),String(st[k]),v=>{st[k]=+v;track('design-'+k);redo(k)},{skip:'照原款'})});
 // 依答案改兩到三處，每按一次換一版
 $('#mix').onclick=()=>{const D=DES.filter(d=>allow(d[0]));for(const d of D)st[d[0]]=-1;st.mix=(st.mix||0)+1;for(let j=0;j<Math.min(3,D.length);j++){const d=D[(st.mix+j*2)%D.length];st[d[0]]=rank(d[3])[(st.mix+j)%3]}track('design-mix');redo('neck');$('#mix').focus({preventScroll:true})};
 if(n)$('#undo').onclick=()=>{for(const d of DES)st[d[0]]=-1;redo('color')};
 $('.go').onclick=()=>{dress();curtain('<b class="k">別動，</b><b class="k">我幫你把配件戴上。</b>',()=>go('fit'))};
},
fit(){
 back(st.color,{soft:true});const l=look();
 const row=([k,n,,list])=>{const a=accOf(k);return `<button type="button" class="slot" data-s="${k}">${a?`<img src="${tn(k+(st[k]+1))}" alt="" style="object-position:${a[3]||'50% 50%'}">`:'<i></i>'}<span><small>${n}</small><b>${a?a[0]+tag(a[4]):'這次不用'}</b><small>${a?a[1]:`有 ${list.length} 種可以選`}</small></span><u>換</u></button>`};
 stage.innerHTML=duo(lookImg(),l[3],'',`<h2 tabindex="-1">轉過來，讓我看看。</h2><p class="mood">${l[0]}，${COLOR[st.color][0]}。不喜歡的，點一下就換。</p><div class="slots">${ACC.map(row).join('')}</div><div class="row">${go_('拍一張看看')}${plain('改設計','re')}</div>`);
 $('.txt').classList.add('long');if(changed().length){$('.pic').classList.add('paper');$('.pic').innerHTML=sketch({},'big')}
 stage.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const [k,n,skip,list]=ACC.find(a=>a[0]===b.dataset.s);
  const order=list.map((a,i)=>[i,fits(a[2])-off(k,a[2])]).sort((a,b)=>b[1]-a[1]).map(a=>a[0]);
  sheet(`${n}，適合你的排在前面`,order.map(i=>({id:String(i),img:k+(i+1),name:list[i][0],line:list[i][1],now:list[i][4]})),String(st[k]),v=>{st[k]=+v;const y=$('#look').scrollTop;show('fit');$('#look').scrollTop=y;$(`[data-s=${k}]`).focus({preventScroll:true})},{skip})});
 $('.go').onclick=()=>go('shoot');$('#re').onclick=()=>go('design');
},
shoot(){
 back(st.scene);track('studio');
 stage.innerHTML=`<section class="act" id="shoot"><div class="print"><div class="film" aria-live="polite">${changed().length?sketch({},"ref"):`<img class="ref" src="${img(lookImg())}" alt="" style="object-position:${look()[3]}">`}<p class="lab">${SHOOT_API?changed().length?"你的設計圖，按下快門穿上它":"款式參考，按下快門換成你的造型":"款式參考，試拍即將開放"}</p></div><p class="cap">${esc(st.name)||'你的造型'}<small>${SCENE[st.scene][0]}，${COLOR[st.color][0]}</small></p></div><div class="txt"><h2 tabindex="-1">站到光裡面來。</h2><p class="mood" id="msg">先用模特兒替你試拍，免費 2 張。看喜歡，再換成你自己。</p><p class="askl">模特兒</p><div class="chips"><button type="button" data-m="tw">台系</button><button type="button" data-m="jp">日系</button><button type="button" data-m="kr">韓系</button></div><div class="row">${go_('按下快門','snap')}${plain('再調整一下','re')}${plain('回首頁，重新挑一套','over')}</div><div class="pay"><p>想換成你自己的臉？</p><p class="small">再拍 3 張不同場景，加上一組提示詞。貼進你平常用的 AI 工具，就能換到自己的照片上，照片不用交給我們。</p>${plain('加購 3 張和提示詞，NT$49','cta')}</div><div class="row foot">${plain('複製搭配清單','copy')}${plain('出處與隱私說明','credit')}</div><div class="say"><p>用起來還順手嗎？</p>${plain('給我們一點意見','say')}</div></div></section>`;
 const M=()=>stage.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===st.model));M();
 stage.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{st.model=b.dataset.m;M()});
 $('#snap').onclick=snap;$('#over').onclick=home;$('#re').onclick=()=>history.back();
 $('#cta').onclick=()=>{track('cta-49');if(PREVIEW&&window.PACK)go('pack');else $('#dlg').showModal()};
 $('#credit').onclick=()=>$('#cred').showModal();
 $('#say').onclick=()=>feedback('shoot');
 $('#copy').onclick=async e=>{const b=e.currentTarget;track('copy');b.textContent=await copy(freeList())?'已複製':'瀏覽器不允許複製'};
},
pack(){if(!window.PACK)return show('shoot');back(st.color,{soft:true});PACK.render(stage)}
};
/* 試拍：只送出選項編號、身高比例，不送名字 */
let shots=0;
async function snap(){
 const b=$('#snap'),f=$('.film'),m=$('#msg');
 if(!SHOOT_API){m.textContent='攝影棚還在佈置，暫時不能拍。你可以先複製搭配清單帶走。';track('snap-off');return}
 if(LOCAL){m.textContent='電腦上的預覽版不能試拍，請打開公開網頁再按快門。';return}
 b.disabled=true;f.className='film wait';f.innerHTML='<p>顯影中，大約十秒</p>';track('snap');
 let r={},code=0;
 try{const {style,look,color,scene,outer,bag,shoe,gem,hair,model,h,prop}=st,m=mods();
  const x=await fetch(SHOOT_API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({style,look,color,scene,outer,bag,shoe,gem,hair,model,h,prop,...m,shot:shots%2?'scene':'full'}),signal:AbortSignal.timeout(60000)});code=x.status;r=await x.json()}catch{}
 if(!f.isConnected)return;b.disabled=false;f.className='film';
 if(r.image){shots++;const src=(/^\/9j/.test(r.image)?'data:image/jpeg;base64,':'data:image/png;base64,')+r.image;
  f.innerHTML=`<img class="dev" src="${src}" alt="依你的造型生成的 AI 模特兒照片">`;
  m.innerHTML=`${r.left?`這是 AI 模特兒。還可以免費再拍 ${r.left} 張。`:'這是 AI 模特兒。今天的免費 2 張拍完了。'} <a download="我的喜酒造型${shots}.jpg" href="${src}">存下這張</a>，離開這一頁就看不到了。`;
  if(!r.left)done();return}
 f.innerHTML='<p>這張沒有顯影</p>';
 m.textContent=code===402?'今天的免費 2 張已經拍完，明天可以再來。':code===429?'今天來拍照的人太多，底片用完了，明天再來。':'這張沒拍成功，不會扣你的免費次數，請再按一次。';
 if(code===402||code===429)done();else window.errlog?.('shoot','試拍失敗 代碼'+code);
}
function duo(n,p,alt,txt){return `<section class="act" id="look"><div class="pic"><img src="${img(n)}" alt="${alt}" style="object-position:${p}"></div><div class="txt">${txt}</div></section>`}
function freeList(){const l=look();return `${st.name?st.name+'的喜酒造型\n':''}${SCENE[st.scene][0]}．${STYLE[st.style][0]}．${COLOR[st.color][0]}\n\n`+[...l[2],...changed().map(x=>`${x[0]}改成${x[1]}`),...ACC.map(a=>accOf(a[0])?.[0]).filter(Boolean)].map(x=>'・'+x).join('\n')+(st.h?`\n\n${hem(l)}`:'')+`\n\n提醒：${SCENE[st.scene][2]}\n台灣、日本、韓國都通用：避開整身白、整身黑，肩膀露出來時加一件外搭。`}
async function copy(t){
 try{await navigator.clipboard.writeText(t);return true}catch{}
 const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();
 let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok;
}
let drop;
function curtain(html,then){
 const c=$('#curtain'),reset=()=>{c.style.transition='none';c.className='';c.offsetWidth;c.style.transition=''};
 if(c.className==='down')return; // 布幕正在落下，避免連點
 clearTimeout(drop);reset();
 c.style.backgroundImage=`url(${img(st.color||'wine')})`;c.firstElementChild.innerHTML=html;c.offsetWidth;c.classList.add('down');
 setTimeout(()=>{then();c.classList.add('up');drop=setTimeout(reset,1100)},calm?900:2300);
}

/* ---------- 前進與返回 ---------- */
const STEP={card:0,ask:1,color:9,body:10,read:11,look:12,design:13,fit:14,shoot:15,pack:15};
function show(a,i=0){
 if(!ACT[a]||(a!=='card'&&a!=='ask'&&!st.color&&a!=='color'))a='card';
 if($('#drawer').open)$('#drawer').close();
 body.className='at-'+a;$('#thread').style.setProperty('--w',(STEP[a]+(a==='ask'?i:0))/15);
 ACT[a](i);if(a!=='card')stage.querySelector('h2')?.focus({preventScroll:true});
}
function go(a,i=0){history.pushState({a,i},'');show(a,i)}
addEventListener('popstate',e=>show(e.state?.a||'card',e.state?.i));
$('#back').onclick=()=>history.back();
// 回首頁：清掉這一輪的回答，名字和身高留著
function home(){Object.assign(st,{who:'',season:'',weather:'',want:'',mood:'',worry:'',color:''});shots=0;track('home');go('card')}
// 今天不能再拍了：主按鈕換成回首頁
function done(){$('#snap').hidden=true;const o=$('#over');o.className='go';o.innerHTML='<span>回首頁，重新挑一套</span>';o.parentNode.prepend(o)}
$('#home').onclick=home;

/* ---------- 意見反饋 ---------- */
let fbKind='',fbFrom='card';
const kinds=()=>document.querySelectorAll('[data-k]').forEach(b=>{if(b.closest('#fb'))b.setAttribute('aria-pressed',b.dataset.k===fbKind)});
function feedback(from){fbFrom=from;fbKind='';kinds();$('#fbm').textContent='';$('#fbf').hidden=false;$('#fbok').hidden=true;$('#fb').showModal()}
document.querySelectorAll('#fb [data-k]').forEach(b=>b.onclick=()=>{fbKind=b.dataset.k;kinds()});
$('#fbf').onsubmit=async e=>{e.preventDefault();
 const text=$('#fbt').value.trim(),m=$('#fbm'),b=$('#fbf .send');
 if(text.length<2){m.textContent='先寫幾個字再送出。';$('#fbt').focus();return}
 if(LOCAL){m.textContent='電腦上的預覽版不能送出，請打開公開網頁。';return}
 b.disabled=true;m.textContent='送出中';let code=0;
 try{code=(await fetch(SHOOT_API.replace(/shoot$/,'feedback'),{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kind:fbKind||'other',text,from:fbFrom}),signal:AbortSignal.timeout(20000)})).status}catch{}
 b.disabled=false;
 if(code===200){track('feedback');$('#fbt').value='';$('#fbf').hidden=true;$('#fbok').hidden=false;return}
 m.textContent=code===429?'今天收到的意見已滿，請明天再告訴我們。':'沒有送出成功，你寫的內容還在，請再按一次。';
 if(code!==429)window.errlog?.('feedback','反饋送出失敗 代碼'+code);
};
document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{track('answer-'+b.dataset.a);$('#ask').hidden=true;$('#thanks').hidden=false});
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('#src').innerHTML=`本季標記依 ${SEASON.label} 趨勢整理，${SEASON.updated} 更新：<br>`+SEASON.sources.map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join('<br>');
if(PREVIEW)for(const f of ['server/prompts.js','paid/paid.js']){const s=document.createElement('script');s.src=f;s.async=false;document.head.append(s)}
history.replaceState({a:'card',i:0},'');show('card');
