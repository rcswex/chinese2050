'use strict';
/* 上网，和五样可以动手的小体验。 */
((L)=>{
 const {h:esc,icon,heading,pill,paint,add,on,onceReady,teardown,root,main,replace,url,setTitle,returning}=L;
 const q=(s,d=main)=>d.querySelector(s),qa=(s,d=main)=>[...d.querySelectorAll(s)];
 const still=matchMedia('(prefers-reduced-motion:reduce)');
 const list=[
  ['burst','内爆和外放','【爆】往里，【炸】往外。点一点，看感觉往哪边走。','ch12s1','第 12.1 节'],
  ['shell','破壳','一个熟词，叠一叠，换一换，看它拆不拆得开。','ch06s5','第 6.5 节'],
  ['cut','断句','一串感觉字，说到第几个字要停？','ch11s7','第 11.7 节'],
  ['overflow','溢出','同是ABB式，有的只是骚话，有的过了阈值。','apE','附录 E'],
  ['live','不许说怕','直播攀天梯，三百二十米。规矩只有一条：全程不说“怕”字。','apB','附录 B'],
  ['who','身份辨认','一开口，别人就知道你是谁。猜猜下面这些人。','ch00','序篇']];
 const top=k=>'<div class="tabs">'+list.map(x=>pill('#play/'+x[0],x[1],k===x[0])).join('')+'</div>';
 const frame=(k,lead,body)=>{const x=list.find(v=>v[0]===k);setTitle(x[1]);
  paint(`<div class="wrap subpage play">${heading('动手试',x[1],lead,top(k))}<div class="play-${{overflow:'yi',who:'sh'}[k]||k}">${body}</div><p class="play-back"><a class="textlink" href="#read/${x[3]}">读${x[4]} ${icon('right',15)}</a></p></div>`)};

 /* ---------- 内爆和外放 ---------- */
 const yin=['勾','漂亮',...'熟滑润顺嫩柔娇姣骚爽作酥爆掉'],yang=[...'闷沉猛糙邪痞寸冲炸'];
 const modes={
  '爆':['女域','感觉积到极处，在里面突然迸开。外面的人只看见一颤，轮廓还在。','这一脚踢爆了，下一步还有力。','随后是【掉】，支撑卸尽，自己还知道。'],
  '炸':['男域','压力蓄到极处，向外迸散。轮廓留不住，散出去的到了别人那里。','闷到最后，炸！','随后是【空】，里面什么也不剩。'],
  '猛爆一':['男域','【猛】是程度副词，说爆得厉害。这是化石，整个取用，方向仍然朝里。','静了一会儿，又一记猛爆。',''],
  '猛爆二':['男域','猛到爆。【爆】是【猛】的结果，近于【炸】，方向朝外。','他直接给全场猛爆了。',''],
  '骚爆':['女域','从她那里放出来的是【骚】，爆的是全场。每个人都在自己里面爆。','她转过身来，给全场骚爆了。','']};
 function burst(p){
  const names=Object.keys(modes);let mode=names.includes(p.get('m'))?p.get('m'):'爆';
  const arc=(chars,down)=>{const n=chars.length,w=560;return `<svg viewBox="0 0 ${w} 176" class="arc" role="group" aria-label="${down?'男域九核':'女域十六核'}"><path d="M30 ${down?36:140}Q${w/2} ${down?214:-38} ${w-30} ${down?36:140}" fill="none" stroke="currentColor" opacity=".38"/>${chars.map((c,i)=>{const t=n>1?i/(n-1):0,x=30+(w-60)*t,y0=down?36:140,y1=down?214:-38,y=(1-t)*(1-t)*y0+2*t*(1-t)*y1+t*t*y0,hot=c==='爆'||c==='炸';return `<g ${hot?`role="button" tabindex="0" data-m="${c}" aria-label="${c}"`:''} class="${hot?'hot':''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${hot?'<circle r="27"/>':''}<text text-anchor="middle" dy=".36em" font-size="${hot?32:c.length>1?15:20}">${c}</text></g>`}).join('')}</svg>`};
  frame('burst','两条弧上，【爆】和【炸】只差一个方向。',`<div class="bu-grid"><section class="bu-left"><h2>女域</h2>${arc(yin,0)}<h2>男域</h2>${arc(yang,1)}
   <div class="bu-more"><span>也可以试</span><button type="button" class="chip" data-m="猛爆一">猛爆（爆得厉害）</button><button type="button" class="chip" data-m="猛爆二">猛爆（猛到爆）</button><button type="button" class="chip" data-m="骚爆">给全场骚爆了</button></div></section>
   <section class="bu-stage"><canvas width="10" height="10" aria-hidden="true"></canvas><div class="bu-say" aria-live="polite"></div></section></div>`);
  const cv=q('canvas'),g=cv.getContext('2d');let W=0,H=0,raf=0,t0=0,P=[],dead=false;
  const rnd=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
  const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)};
  const color=()=>{const c=getComputedStyle(cv);return{k:c.getPropertyValue('--bk').trim(),in:c.getPropertyValue('--bi').trim(),out:c.getPropertyValue('--bo').trim()}};
  const ease=x=>x<0?0:x>1?1:1-Math.pow(1-x,3),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  function seed(){P=[];for(let i=0;i<230;i++){const a=rnd()*6.283,r=Math.sqrt(rnd());P.push({a,r,f:rnd(),s:.8+rnd()*1.8})}}
  /* 一个身体：轮廓和里面的感觉。d 是方向，in 朝里，out 朝外。 */
  function body(x,y,R,t,d,c,k=1,n=230){
   const hold=1.5,T=t-hold,co=clamp(t/hold,0,1),shake=T<0?Math.sin(t*46)*1.6*co*co*k:0;
   if(d==='in'){
    const e=ease(T/.55),swell=T>0?Math.sin(Math.min(1,T/.5)*3.14)*.07*k:0;
    g.lineWidth=2.2;g.strokeStyle=c.k;g.beginPath();g.arc(x+shake,y,R*(1+swell),0,7);g.stroke();
    for(let i=0;i<n;i++){const p=P[i],in0=p.r*(1-.86*co*co),r=(T<0?in0:in0*(1-e)+e*(.1+.86*Math.sqrt(p.f)))*R*.94,a=p.a+T*.12*(T>0),z=p.s*(T>0?1+.9*(1-clamp(T/1.4,0,1)):1)*k;g.globalAlpha=T>1.1?clamp(1-(T-1.1)/2.4,.28,1):.9;g.fillStyle=c.in;g.beginPath();g.arc(x+shake+Math.cos(a)*r,y+Math.sin(a)*r,z*R/120+.35,0,7);g.fill()}
   }else{
    const press=1-.13*co*co;
    if(T<0){g.lineWidth=2.2+2*co;g.strokeStyle=c.k;g.beginPath();g.arc(x+shake,y,R*press,0,7);g.stroke()}
    else{const e=ease(T/1.3);g.lineWidth=3*(1-e)+.6;g.strokeStyle=c.k;g.globalAlpha=1-e;for(let i=0;i<11;i++){const a=i*.571,rr=R*press+e*R*1.15;g.beginPath();g.arc(x+Math.cos(a+.25)*e*R*.5,y+Math.sin(a+.25)*e*R*.5,rr*.9,a,a+.42);g.stroke()}g.globalAlpha=1;g.setLineDash([2,7]);g.globalAlpha=clamp((T-.8)*.5,0,.45);g.lineWidth=1.2;g.beginPath();g.arc(x,y,R,0,7);g.stroke();g.setLineDash([])}
    for(let i=0;i<n;i++){const p=P[i],r0=p.r*press*(1-.25*co),r=(T<0?r0:r0+ease(T/(1.1+p.f))*(1.1+p.f*2.6)*k)*R;g.globalAlpha=T>0?clamp(1-T/(1.5+p.f*1.6),0,1):.9;g.fillStyle=c.out;g.beginPath();g.arc(x+shake+Math.cos(p.a)*r,y+Math.sin(p.a)*r,p.s*R/120*(1+.3*co)+.35,0,7);g.fill()}
   }g.globalAlpha=1}
  function crowd(t,c){const y=H*.24,R=Math.min(W,H)*.1,rows=3;
   g.globalAlpha=1;body(W/2,y,R,Math.min(t,1.2),'in',c,1,90);
   if(t>.9){const e=ease((t-.9)/1.1);g.strokeStyle=c.in;for(let i=0;i<4;i++){const u=clamp(e*1.25-i*.09,0,1);g.globalAlpha=(1-u)*.65;g.lineWidth=2;g.beginPath();g.arc(W/2,y,R*1.1+u*H*.72,.45,2.69);g.stroke()}}
   g.globalAlpha=1;for(let j=0;j<rows;j++){const n=7+j*2,rr=Math.min(W/(n*2.9),H*.052);for(let i=0;i<n;i++){const x=W/2+(i-(n-1)/2)*rr*2.75,yy=H*(.53+.16*j);body(x,yy,rr,clamp(t-.55-j*.26-Math.abs(i-(n-1)/2)*.05,0,9),'in',c,1.2,26)}}}
  function shot(now){if(dead)return;const t=still.matches?(mode==='炸'||mode==='猛爆二'?2.1:2.3):(now-t0)/1000,c=color();g.clearRect(0,0,W,H);const R=Math.min(W,H)*.23;
   if(mode==='骚爆')crowd(t,c);else body(W/2,H/2,R,mode==='猛爆二'?Math.max(0,t*1.5):t,mode==='炸'||mode==='猛爆二'?'out':'in',c,mode[0]==='猛'?1.5:1);
   if(!still.matches&&t<6)raf=requestAnimationFrame(shot);else raf=0}
  function go(m){mode=m;const v=modes[m],name=m.replace(/[一二]/,'');qa('[data-m]').forEach(b=>{b.setAttribute(b.tagName==='BUTTON'?'aria-pressed':'aria-current',String(b.dataset.m===m))});
   q('.bu-say').innerHTML=`<h3>${name}<small>${v[0]}　${m==='炸'||m==='猛爆二'?'向外':'向内'}</small></h3><p>${v[1]}${v[3]}</p><blockquote>${v[2]}</blockquote><button type="button" class="hintlink" data-again>${icon('reset',15)}再来一次</button>`;
   q('[data-again]').onclick=()=>go(mode);replace(url('play/burst',m==='爆'?{}:{m}));cancelAnimationFrame(raf);seed();size();t0=performance.now();raf=requestAnimationFrame(shot)}
  on(q('.bu-grid'),'click',e=>{const b=e.target.closest('[data-m]');if(b)go(b.dataset.m)});
  on(q('.bu-grid'),'keydown',e=>{const b=e.target.closest('g[data-m]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();go(b.dataset.m)}});
  on(window,'resize',()=>{size();cancelAnimationFrame(raf);t0=performance.now()-2600;raf=requestAnimationFrame(shot)});
  teardown(()=>{dead=true;cancelAnimationFrame(raf)});go(mode)}

 /* ---------- 破壳 ---------- */
 const ways=['叠字','否定','换字','换位'];
 const shells=[
  {w:'闷骚',h:['闷','骚'],m:'外表不张扬，内里有意表现。',t:{
   叠字:[0,'他今天闷骚骚的。','可以读作今天有些意思往外渗，也可能只是添一层亲昵。单凭叠字，还不能断定。'],
   否定:[1,'有点骚，可一点儿也没闷着。','留下【骚】，去掉【闷】，话仍然成立。'],
   换位:[1,'他骚得人发闷。','两字调过来，发闷的成了别人。']},e:'两个字都能单独作主，拆开了。'},
  {w:'沉迷',h:['沉','迷'],m:'深陷其中，难以自拔。',t:{
   叠字:[1,'他沉迷迷地看了她一整场。','沉在目光，迷在人。一个归男域，一个归梦域。'],
   否定:[1,'目光沉沉，人清醒得很。','留下【沉】，去掉【迷】。'],
   换字:[1,'轻迷迷的。','迷意还在，重量不在了。'],
   换位:[2,'迷沉沉的。','两项各自能换掉，彼此却不能互换。']},e:'换得掉，去得掉，拆开了。'},
  {w:'隐形',h:['隐','形'],m:'看不出来。不必先想隐去的是什么形。',t:{
   否定:[1,'你那是假隐形。脚还在帘子外头呢。','说隐是假的，形从头到尾没有藏住。'],
   换字:[1,'拼形、融形、换形、润形。','同一行列的新词立起来，便把旧词里的【形】叫醒了。'],
   叠字:[2,'隐形形的。','不这样叠。']},e:'一项可以查验，一项可以更换，拆开了。'},
  {w:'荡漾',h:['荡','漾'],m:'水波起伏，心情起伏。',t:{
   否定:[1,'荡停了，还漾着。','【荡】是在两处之间来回，【漾】是事后的余波。一个停了，一个还在。']},e:'两项能分开说，拆开了。'},
  {w:'炸了',h:['炸','了'],m:'消息传开，众人反应强烈。',t:{
   叠字:[0,'全网炸炸了。','可以重新听出【炸】，也可能只添一点诙谐。还要看下一句怎样接。']},e:''},
  {w:'掉了',h:['掉','了'],m:'松开了，没有了。',t:{
   叠字:[1,'她们集体掉掉了。','前一个【掉】是女域的终止字，后一个是标记，功能不同，拆开了。'],
   换字:[2,'文件被搞掉掉了。','两个【掉】都说收不回来，功能相同，仍是整个取用。']},e:'叠的是同一个字，就看两个字做的事是否一样。',x:{换字:'换前面的字'}},
  {w:'爽透',h:['爽','透'],m:'爽到极点。',t:{
   叠字:[2,'散场两个钟头了，还爽透透的。','多半仍听作程度很高。'],
   否定:[1,'爽早过了，那边的鼓点还往这边透。','爽已经过去，【透】还在，两字便分开了。']},e:'单说拆不开，补上后一句才拆得开。'},
  {w:'猛醒',h:['猛','醒'],m:'突然醒悟。',t:{
   叠字:[1,'头一抬，猛醒醒的，又闭上了。','【猛】落在动作上，【醒】有了反复，几次要醒而没有全醒。']},e:'要用在这样的场面里，才算拆开。'},
  {w:'恍惚',h:['恍','惚'],m:'神志不清，看不真切。',t:{
   否定:[2,'恍过了，还惚着。','【惚】很少单独作谓语，拆下来不能独立成句。'],
   叠字:[2,'恍惚惚的。','多了一层口气，里面没有分开。']},e:''}];
 function shell(p){
  let n=Math.max(0,shells.findIndex(x=>x.w===p.get('w'))),done={};
  frame('shell','化石词听到便懂，不必逐字去想。挑一个，试着把它拆开。',`<div class="sh-words" role="group" aria-label="选一个词"></div><div class="sh-grid"><div class="sh-egg"><svg viewBox="0 0 420 260" aria-hidden="true"><path class="l" d="M210 22C96 22 26 70 26 130s70 108 184 108l-14-44 22-38-26-34 24-38-18-30z"/><path class="r" d="M210 22c114 0 184 48 184 108s-70 108-184 108l-14-44 22-38-26-34 24-38-18-30z"/></svg><b class="a"></b><b class="b"></b><p></p></div><div class="sh-side"><div class="sh-ways"></div><div class="sh-log" aria-live="polite"></div></div></div>`);
  const draw=()=>{const x=shells[n],seen=ways.filter(k=>done[k]),ok=seen.some(k=>x.t[k][0]===1),all=Object.keys(x.t).every(k=>done[k]);
   q('.sh-words').innerHTML=shells.map((v,i)=>`<button type="button" class="tab" aria-pressed="${i===n}" data-n="${i}">${v.w}</button>`).join('');
   q('.sh-egg').className='sh-egg'+(ok?' open':seen.length?' tap':'');q('.sh-egg .a').textContent=x.h[0];q('.sh-egg .b').textContent=x.h[1];q('.sh-egg p').textContent=x.m;
   q('.sh-ways').innerHTML=ways.filter(k=>x.t[k]).map(k=>`<button type="button" class="btn${done[k]?' active':''}" data-k="${k}">${x.x&&x.x[k]||k}</button>`).join('');
   q('.sh-log').innerHTML=seen.map(k=>{const [v,s,y]=x.t[k];return `<div class="v${v}"><small>${['还不能断定','拆开了','没有拆开'][v]}</small><blockquote>${s}</blockquote><p>${y}</p></div>`}).join('')+(all?`<p class="sh-end"><b>${ok?'破壳。':'仍是化石。'}</b>${x.e}</p>`:seen.length?'':'<p class="sh-wait">还是整整一块。</p>')};
  on(q('.play-shell'),'click',e=>{const a=e.target.closest('[data-n]'),b=e.target.closest('[data-k]');if(a){n=+a.dataset.n;done={};replace(url('play/shell',{w:shells[n].w}));draw();q(`[data-n="${n}"]`).focus()}else if(b){const k=b.dataset.k;done={...done};delete done[k];done[k]=1;draw();q(`[data-k="${k}"]`).focus({preventScroll:true})}});draw()}

 /* ---------- 断句 ---------- */
 const samples=['暖润','暖黄酥润','柔滑酥嫩软姣','柔滑酥嫩软姣骚','糙热沉韧闷硬劲','松松软软酥酥柔柔','骚柔酥爆躁滑嫩熟作'];
 const inv=new Map(FutureLexiconData.inventory.map(x=>[x.head,x])),logic=new Set([...'疑辨明确执昏傻推判因']);
 const good=c=>inv.has(c)&&!logic.has(c);
 function split(t){const c=[...t],r=[];for(let i=0;i<c.length;i+=2)r.push(c.slice(i,i+2).join(''));return r}
 const body4=c=>{const r=[];for(let i=0;i<c.length;i+=4)r.push(c.slice(i,i+4).join(''));return r};
 const dup=t=>/^(.)\1$/.test(t),pairs=t=>t.length%2===0&&split(t).every(dup);
 function cutOut(t){const c=[...t],n=c.length,g=split(t),two=pairs(t),seg=body4(c);
  const say=two?seg.join('、')+'的。':n<=4?g.map(x=>x+'的').join('，')+'。':seg.map(x=>x+'的').join('、')+'。';
  const off=two?'':g.length>2?'先是'+g[0]+'，再是'+g.slice(1,-1).join('、')+'，最后是'+g.at(-1)+'。':g.length>1?'先是'+g[0]+'，再是'+g[1]+'。':n===2?'先是'+c[0]+'，再是'+c[1]+'。':'';
  const verse=n>2&&n<=7&&!two?'她接住了，'+t+'。':'';
  const again=!two&&c.find((x,i)=>c.indexOf(x)<i&&c[i-1]!==x);
  const note=n===1?'一个字，还没有成簇。':n<=3?'两字一组'+(n===3?'，末字落单':'')+'，口头说来正合适。':n===4?'两组，说得完，也听得清。四个字自成一句，是文学的写法。':n<=6?'到了日常口语一次能承载的上沿。再长，就要用“的”来断开。':n===7?'诗里的一簇，最长七个字。平常说话须断开。':two?'八个字听来像两个四字簇，中间要加顿号。':'超过七个字，气息和节奏撑不住，多见于广告一类的过度修辞。';
  return{g,n,two,say,off,verse,note,again}}
 function cut(p){
  let t=[...(p.get('t')||samples[3])].filter(good).slice(0,12).join('')||samples[3];
  frame('cut','写一串感觉字，先照两字一组断开，再换成说得出口的话。',`<label class="ct-in"><span>感觉字</span><input type="text" maxlength="16" autocomplete="off" spellcheck="false" value="${esc(t)}"></label><div class="ct-pick">${samples.map(s=>`<button type="button" class="chip" data-s="${s}">${s}</button>`).join('')}</div><p class="ct-err" role="status"></p><div class="ct-line" aria-live="polite"></div><p class="ct-note"></p><div class="ct-out"></div>`);
  const box=q('input');
  const draw=()=>{const raw=[...box.value.replace(/[\s，。、]/g,'')],bad=[...new Set(raw.filter(c=>!good(c)))];t=raw.filter(good).slice(0,12).join('');
   q('.ct-err').textContent=bad.some(c=>logic.has(c))?'“'+bad.filter(c=>logic.has(c)).join('')+'”属逻辑域，不同感觉字并列。':bad.length?'“'+bad.join('')+'”不在字表里，已略过。':raw.length>12?'只排前十二个字。':'';
   qa('[data-s]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.s===t)));
   if(!t){q('.ct-line').innerHTML='';q('.ct-note').textContent='';q('.ct-out').innerHTML='';return}
   const r=cutOut(t);let k=0;
   q('.ct-line').innerHTML=r.g.map((x,i)=>`<span class="${x.length<2?'one':''}${k++,i*2>=(r.two?8:4)&&!r.two?' far':''}">${esc(x)}</span>`).join('<i></i>');
   q('.ct-note').textContent=r.n+'个字，'+r.g.length+'组。'+r.note+(r.again?'“'+r.again+'”又出现一次，容易在那里听作另起一组。':'');
   const rows=[[r.n>4&&!r.two?'平常说话，用“的”断开':'平常说话',r.say],['拆开来说，有先后',r.off],['诗和文学，自成一个分句',r.verse]].filter(x=>x[1]);
   q('.ct-out').innerHTML=rows.map(([a,b])=>`<div><small>${a}</small><blockquote>${esc(b)}</blockquote></div>`).join('');replace(url('play/cut',{t}))};
  box.addEventListener('input',e=>{if(!e.isComposing)draw()});box.addEventListener('compositionend',draw);
  on(q('.ct-pick'),'click',e=>{const b=e.target.closest('[data-s]');if(b){box.value=b.dataset.s;draw()}});draw()}

 /* ---------- 溢出 ---------- */
 function overflow(){frame('overflow','一句话含多少骚，叫骚域涵量。过了溢出阈值，听着就到了性暗示，这叫溢出。选两个字，拼一个ABB式，再换语域，看它过不过阈值。',`<div class="grid"><section class="pan"><p class="word" id="yi-w" aria-live="polite"></p><p class="ver" id="yi-v"></p><p class="why" id="yi-y"></p><div class="pick"><div><h3>领头的字</h3><div class="ks" id="yi-a"></div></div><div><h3>叠在后面的字</h3><div class="ks" id="yi-b"></div></div><p class="yi-tip">虚线框里的字，同现在领头的字拼起来，还没有判定过。</p></div></section>
<section class="pan"><h2>在哪里说</h2><div class="ctx" id="yi-c"></div><p class="cn" id="yi-cn"></p><div class="rows" id="yi-r"></div><div class="key"><span>骚域涵量</span><span>溢出的部分</span></div><div class="say" id="yi-s" hidden></div></section></div>
<div class="note"><p>条的长短是示意，只表先后，没有测量过。没有画出的说法，或者不成立，或者还没有判定。</p>
<details><summary>附注：式子</summary><p class="fx">骚域涵量 ＝ λa.λb. h(a) ＋ 2h(b)</p><p>h 是单字的骚域涵量。【骚】为1，别的字在0和1之间。叠在后面的字占两格，所以加倍。</p><p class="fx">骚域涵量(a躁躁) ＝ 3g(h(a))</p><p>【躁】是前引字，叠在后面，把前一个字放大，放大的幅度记作 g。“骚躁躁”得3，相当于那个不存在的“骚骚骚”，是单个ABB式理论上的最大值。【闷】【沉】领头，把骚压住，要乘一个小于1的数。</p><p class="fx">溢出 ＝ λs.λc. 骚域涵量(s) ＋ c ＞ θ</p><p>θ 是溢出阈值，不随场合移动。c 是语域添上的分量，在常域里很小，在涉及性暗示的语域里很大。详见<a href="#read/apE">附录E</a>。</p></details></div>`);
const TH=2.1,MAX=4.4,C=[0,0,1.35],$=i=>document.getElementById('yi-'+i),h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const A='骚娇酥滑柔爽闷沉'.split(''),B='骚躁娇酥柔爽作爆沉掉傻执'.split('');
// n 涵量（示意）；v 断语；y 说明；no 不成立或不说；e 刚好踏在阈值上
const D={
'骚躁躁':{n:3,v:'成立，溢出到最大',y:'单个ABB式理论上的最大值，相当于那个不存在的“骚骚骚”。'},
'娇躁躁':{n:2.84,v:'成立，溢出',y:'比“娇骚骚”溢出还多，几乎到了最大。'},
'娇骚骚':{n:2.57,v:'常用，溢出',y:'已经超出普通的骚话，到了性暗示。用得多，近于化石。'},
'酥骚骚':{n:2.33,v:'成立，溢出',y:'只会说“酥骚骚”，不说“骚酥酥”。'},
'骚娇娇':{n:2.17,v:'不说，刚过阈值',y:'一般说“娇骚”。它也算溢出，只是不如“娇骚骚”大。'},
'柔骚骚':{n:2.1,e:1,v:'刚好踏在阈值上',y:'算不算溢出，要看上下文。'},
'爽骚骚':{n:2.1,e:1,v:'刚好踏在阈值上',y:'算不算溢出，要看上下文。'},
'酥躁躁':{n:1.55,v:'成立，不溢出',y:'在常域里不容易溢出。'},
'滑躁躁':{n:1.48,v:'成立，不溢出',y:'在常域里不容易溢出。'},
'骚柔柔':{n:1.2,v:'成立，不溢出',y:'普通的骚话。'},
'骚爽爽':{n:1.2,v:'成立，不溢出',y:'普通的骚话。'},
'沉骚骚':{n:.95,v:'少说，不溢出',y:'大概等于“闷骚”。'},
'闷骚骚':{n:.95,v:'成立，不溢出',y:'“闷骚”是化石，整个取用。“闷骚骚”把它拆开来说，骚仍然压着。'},
'骚作作':{v:'成立',y:'【作】读 zuò。在常域里溢不溢出，尚未判定。'},
'骚爆爆':{v:'成立',y:'在常域里溢不溢出，尚未判定。'},
'骚沉沉':{v:'很难说',y:'一个往外显，一个往下压。溢不溢出，尚未判定。'},
'骚酥酥':{no:1,v:'不说',y:'只会说“酥骚骚”。'},
'骚掉掉':{no:1,v:'不成立',y:'【掉】是终止字，不能再延续，叠不起来。'},
'柔傻傻':{no:1,v:'不成立',y:'【傻】属逻辑域，同【柔】接不起来。'},
'柔执执':{no:1,v:'不成立',y:'【执】属逻辑域，同【柔】接不起来。'},
'骚骚骚':{no:1,v:'不存在',y:'它的分量由“骚躁躁”说出来。'}};
const CT=[['常域','日常说话。语域添上的分量很小。'],['熟人之间','涵量不变，该溢出的照样溢出。大家都知道那是开玩笑，或者是溢美之词。'],['涉及性暗示的语域','涵量升高，阈值没有动。任何骚词听着都像溢出。']];
let a='骚',b='柔',c=0;const R={};const pc=x=>x/MAX*100+'%';
function but(box,l,f){const o={};l.forEach((x,i)=>{const e=h('button','',x);e.type='button';e.onclick=()=>f(x,i);$(box).append(e);o[x]=e});return o}
const ea=but('a',A,x=>{a=x;draw()}),eb=but('b',B,x=>{b=x;draw()}),ec=but('c',CT.map(x=>x[0]),(x,i)=>{c=i;draw()});
Object.keys(D).filter(k=>D[k].n).forEach(k=>{const r=h('button','row'),i=h('i'),u=h('u'),o=h('u','o');r.type='button';i.append(u,o);r.append(h('b','',k),i);r.onclick=()=>{a=k[0];b=k[1];draw()};$('r').append(r);R[k]={r,u,o}});
const th=h('div','th');th.append(h('span','','溢出阈值'));$('r').append(th);
function place(){const i=$('r').querySelector('i');th.style.left=i.offsetLeft+i.offsetWidth*TH/MAX-1+'px'}
function draw(){const k=a+b+b,d=D[k]||{un:1,v:a===b?'不成ABB式':'尚未判定',y:a===b?'领头的字要同后面叠着的字不一样。':'这个说法还没有判过，先不下断语。'},hot=c===2;
 for(const x in ea)ea[x].setAttribute('aria-pressed',x===a);for(const x in eb){eb[x].setAttribute('aria-pressed',x===b);eb[x].className=D[a+x+x]?'':'un'}
 CT.forEach((x,i)=>ec[x[0]].setAttribute('aria-pressed',i===c));$('cn').textContent=CT[c][1];
 $('w').textContent=k;$('w').className='word'+(d.no||a===b?' no':'');
 let v=d.v,y=d.y;if(hot&&!d.no&&!d.un){const was=d.n>TH;v=k==='骚躁躁'?'溢出，仍然最大':was?'溢出，比在常域里更多':'听着像溢出';y=was?'语域添了分量，阈值没有动。':d.n?'在常域里'+(d.e?'刚好踏在阈值上，':'不溢出，')+'到了这里就过了阈值。':'到了这里，任何骚词听着都像溢出。'}
 $('v').textContent=v;$('y').textContent=y;const over=!d.no&&!d.un&&(hot||d.n>TH);$('v').className='ver'+(over?' y':d.no||d.un?' n':'');
 for(const x in R){const n=D[x].n+C[c];R[x].r.classList.toggle('on',x===k);R[x].r.setAttribute('aria-pressed',x===k);R[x].u.style.width=pc(Math.min(n,TH));R[x].o.style.left=pc(TH);R[x].o.style.width=pc(Math.max(0,n-TH))}
 const t=hot?['“她做爱的时候，骚躁躁的。”','“那么骚吗？”']:k==='骚躁躁'&&!c?['“……骚躁躁的。”','“……别说骚话了，有点过了。”']:null;$('s').hidden=!t;if(t)$('s').replaceChildren(...t.map(x=>h('p','',x)));place()}
draw();L.on(window,'resize',place);L.onceReady(place);L.probeOverflow={set(x,i){a=x[0];b=x[1];c=i;draw()},D}
 }
 /* ---------- 身份辨认 ---------- */
 function who(){frame('who','这些话都发在2050年的网上。先猜是谁说的，再看哪几个字露出了身份。','<div class="bar" id="sh-bar"></div><div id="sh-m"></div>');
const Q=[{"a":"我 found my great-grandma's recipe book today. 我 can't read a single line, but 我 know which page is dumplings. It's the one with the grease stains. 你 ever cook from a page 你 can't read?","b":"今天我找到了太外婆的菜谱。一行字也读不懂，可是哪一页写的是饺子，我知道，油渍都在那一页上。你照着自己看不懂的菜谱做过菜吗？","by":"ruth.reads.slowly","ip":"美国","q":"发帖的是谁？","o":["海外的第三代","正在学汉语的外国人","在国外出差的人","装洋人的人"],"r":0,"ans":"通篇英文，只剩“我”和“你”还是汉字。这是长在海外的第三代，家里的话传到这里，留下了两个字。","m":[["我","别的词都换了，说到自己，仍写这个字。"],["你","另一个留下来的字。"],["great-grandma's recipe book","太外婆的菜谱，家里从前是写汉字的。"],["can't read a single line","一行也读不懂，可见没有学过。"]]},{"a":"夜班来了个MI，door-to-balloon 41分钟，cath lab全员到齐◼下班腿是软的，☷","b":"夜班送来一位急性心肌梗死的病人，从进门到打通血管，只用了四十一分钟，导管室的人全到齐了。事情办得圆满。下班的时候，我的腿是软的，只想躺平。","by":"四楼夜班","ip":"香港","q":"发帖的是谁？","o":["住院的病人","医院导管室的医护","救护车司机","卖医疗器械的人"],"r":1,"ans":"夹的外文全是一个行当里的词，平常的话仍说汉语。这是同行说给同行听的，外行只看得懂最后一句。","m":[["MI","急性心肌梗死。同行之间只说这两个字母。"],["door-to-balloon","从进门到打通血管的时间。"],["cath lab","导管室。"],["41","讲专业的时候，数字多用阿拉伯数字。"]]},{"a":"昨夜大雪。電車全部停止。我、徒歩二時間帰宅。足冷、心熱。深夜、拉麺二杯完食。最高也。","b":"昨天夜里下大雪，电车全停了。我走了两个小时才回到家。脚是凉的，心里是热的。半夜里，我把两碗拉面吃得一点不剩，痛快极了。","by":"雪国の定食屋","ip":"日本","q":"发帖的是谁？","o":["写新古文的中国人","日本人","从前发电报的人","海外的第三代"],"r":1,"ans":"这是日本人写的“伪中国语”，只把汉字排在一起，不写假名。中国人读得懂，也一眼看得出来。","m":[["電車","日本汉字词。"],["徒歩","中国人说“走路”。“歩”字比“步”多一点。"],["帰宅","“归”的日本写法。"],["完食","吃得一点不剩，日本的说法。"],["最高也","日本人说痛快极了。末尾添一个“也”，学的是古文的样子。"]]},{"a":"offer 到了！躁得我绕楼〣圈◎各家回话：妈“好着呢！”◎爸“◼”◎导师“可”◎老板“知悉”◎室友“酥了酥了”◎表姐“我 am so proud of 你”◎前任“congrats（”※末了这半个括号，我迷辨了一夜","b":"录用通知到了！高兴得我坐不住，绕着楼走了三圈。各家都回了话。妈妈说：“好着呢！”爸爸回了一个方块，意思是圆满。导师说：“可以。”老板说：“知道了。”室友说，高兴得人都软了。表姐在国外，说：“我真为你骄傲。”从前那一位说：“恭喜（”，末尾留着半个括号。说明一下，就是这半个括号，我恍恍惚惚地琢磨了一夜。","by":"楼下转了三圈","ip":"","q":"这位表姐是谁？","o":["只用英语的侨民","英语老师","新加坡人","外企的同事"],"r":0,"ans":"整句话是英语的架子，只有“我”“你”两个字是汉字。她已经只用英语了。","m":[["我 am so proud of 你","句子照英语排，汉字只剩头尾两个。"]],"pre":"只看表姐说的一句"},{"a":"offer 到了！躁得我绕楼〣圈◎各家回话：妈“好着呢！”◎爸“◼”◎导师“可”◎老板“知悉”◎室友“酥了酥了”◎表姐“我 am so proud of 你”◎前任“congrats（”※末了这半个括号，我迷辨了一夜","b":"录用通知到了！高兴得我坐不住，绕着楼走了三圈。各家都回了话。妈妈说：“好着呢！”爸爸回了一个方块，意思是圆满。导师说：“可以。”老板说：“知道了。”室友说，高兴得人都软了。表姐在国外，说：“我真为你骄傲。”从前那一位说：“恭喜（”，末尾留着半个括号。说明一下，就是这半个括号，我恍恍惚惚地琢磨了一夜。","by":"楼下转了三圈","ip":"","q":"这位前任可能是谁？","o":["日本人","新加坡人","只用英语的侨民","退休的人"],"r":1,"ans":"可能是新加坡人。“恭喜”这样简单的词也换成英语，是说话时两种话混着用惯了。只凭一个词，还不能断定。","m":[["congrats（","简单的词也夹英语。后面半个括号是中文网上的写法，表示还有话，可见这个人也常上中文网。"]],"pre":"还是这一条，再看前任说的"},{"a":"今儿个跑了一天衙门，给娃上学堂的事。头子说纸不够，叫我明儿再来画押。我坐了一黑明的铁车来的，婆娘在屋里操心着呢。","b":"今天跑了一整天政府机关，办孩子上学的事。负责人说材料不齐，叫我明天再来签字。我坐了一天一夜的火车才到这里，妻子在家里惦记着。","by":"Эрса_坐铁车","ip":"俄罗斯","q":"发帖的是谁？","o":["拍古装戏的演员","写新古文的人","俄罗斯的东干人","北京的老街坊"],"r":2,"ans":"这是东干人。祖上从陕西、甘肃一带走到中亚，明清时的词一直说到现在。东干语平常不用汉字写，这一条是语音转成的文字。","m":[["衙门","指政府机关。国内多半只在戏里听到。"],["头子","负责人。没有贬义。"],["画押","签字。"],["铁车","火车。"],["一黑明","一天一夜。"],["婆娘","妻子。"]]},{"a":"很多人不相信咖啡可以有下雨天的味道。放心，我会让你感受到。明天早上七点，在桥的旁边，我等待你们。","b":"","by":"阿伦的咖啡车","ip":"福建","q":"发帖的是谁？","o":["外国人","翻译字幕的人","看多了外国剧的人","单看这几句，看不出"],"r":3,"ans":"看不出。这样的译文腔，谁都会说，也人人听得懂，不显示身份。","m":[["我会让你感受到","像外国片的字幕，可是平常也有人这么说。"],["等待","说“等你们”就够了。多一个字，仍然看不出是谁。"]]},{"a":"上中国网第〥年，给我妈发短信，末尾写了半个括号（","b":"我常上中国的网，今年是第五年了。给我妈发短信，末尾写了半个括号，还有话，就没有说出来。","by":"marek天天上网","ip":"波兰","q":"发帖的是谁？","o":["刚学汉语的外国人","常上中文网的外国人","海外的第三代","中国的大学生"],"r":1,"ans":"波兰人，上中文网已经第五年。外国侨民和一般的外国人不受简帖体影响，常上中文网的人会。","m":[["上中国网","从外面上来的人才这样说。国内的人只说“上网”。"],["第〥年","苏州码子用得很熟，不像刚学的。"],["（","话没说完，只写半个括号。给不懂中文的妈妈发短信也写，是写惯了。"]]},{"a":"rebuttal写到凌晨4点◎R2非要补ablation，卡又排不上，co-author全在睡◎有没有人borderline最后翻盘的？","b":"给审稿人的答辩书，写到凌晨四点。第二位审稿人一定要我补一组对照实验，机器又排不上队，合写的人全在睡觉。有没有人分数卡在线上，最后还是录用了的？","by":"还在跑第7组","ip":"深圳","q":"发帖的是谁？","o":["报社的编辑","律师","在赶论文答复的研究者","翻译"],"r":2,"ans":"投了论文，正在写给审稿人的答复。这几个词只有同行懂。有评论问“R2是谁”，问的人是外行。","m":[["rebuttal","给审稿人的答复。"],["R2","第二位审稿人。"],["ablation","对照实验，把各个部分逐一拿掉再比。"],["co-author","合写论文的人。"],["borderline","分数正好卡在录用线上。"]]},{"a":"明儿就搬了。今儿街坊都来搭手，你搬张椅子，我抱盆花，说说笑笑就到了晌午。末了院里只剩一棵枣树，谁也没提它。","b":"","by":"住了三十年的老院子","ip":"北京","q":"发帖的是谁？","o":["住了多年的老人","做直播的年轻人","刚来中国的外国人","写简帖的学生"],"r":0,"ans":"老人。通篇没有一个符号，也没有苏州码子。退休的人没有受到简帖体影响，别的人多少会夹一点。","m":[["明儿","北京一带的老口语。"],["街坊","老邻居之间的叫法。"],["搭手","帮忙。"],["晌午","中午。年轻人少说了。"]]},{"a":"风糙◎灯润◎\n一个 jogger 跑过去，\nearbuds 里漏出半句旧戏：\n“衙门朝南开——”\n\n江水黑透，漾着 LED 的愛。\n我只确到桥，没确到岸。\n\n对面谁在挥手，\nsmile 是姣的，影子是糙的。\n☵\n我游过去半个我。\n\n另一半还在等红灯（","b":"风粗野，灯光温润。\n一个夜跑的人跑过去，\n耳机里漏出半句旧戏：\n“衙门朝南开——”\n\n江水全黑了，水面上灯光荡漾，像一种博大的爱。\n我只能肯定脚下是桥，不能肯定那边是岸。\n\n对面不知是谁在挥手，\n笑是娇媚的，影子是粗犷的。\n我陷进去了。\n恍惚间，有半个我已经过去了。\n\n另一半还在等红灯……","by":"half_of_me","ip":"","q":"写诗的是谁？","o":["海外的第三代","英语老师","新加坡人","装洋人的人"],"r":3,"ans":"装洋人。有人在评论里点破，发帖人也承认了：“装了一下。隔着一条江，‘笑’字太近。”","m":[["smile","“笑”字现成，偏用外文。"],["是姣的","紧跟着的“姣”用得这样准，汉语是很好的，不缺一个“笑”字。"],["衙门","这里是戏里的词，不显示身份。"]]},{"a":"雨夜归。灯下一碗面，热。葱少许，话不多。吃罢，心定。","b":"下雨的夜里回到家，灯下有一碗面，还是热的。葱放得不多，话也说得不多。吃完了，心就定了。","by":"南窗","ip":"","q":"发帖的是谁？","o":["写惯新古文的人","日本人","学文言的中学生","退休的人"],"r":0,"ans":"写惯新古文的人。句子短，省得干净，字却都是今天的。有评论说中了，发帖人答：“写着玩的。白天给客户写信，一个字都不敢省。”","m":[["葱少许","省去了“放得”，顺序也是古文的。"],["话不多","留着一句今天的口语，所以不是仿古。"],["吃罢","“罢”是旧时的说法，在这里收得住句子。"]]}],$=i=>document.getElementById('sh-'+i),h=(t,c,...x)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...x.filter(y=>y!=null));return e};
let n=0,hit=0;const bar=$('bar');
const sg=(s,f)=>{let p=0;s.replace(/[\u2630-\u2637\u4dc0-\u4dff]|◼(?=[^\s”」』，。！？（◎])/gu,(x,i)=>{f.append(s.slice(p,i),h('span',x==='◼'?'ko':'gua',x));p=i+x.length});f.append(s.slice(p));return f};
function text(q){const box=h('div','t'+(q.a.length>110?' long':''));q.a.split('\n').forEach(l=>{const p=h('p');let i=0;while(i<l.length){let b=null,at=1e9;q.m.forEach((m,k)=>{let j=l.indexOf(m[0],i);while(j>=0&&q.skip&&q.skip[k]&&j<q.skip[k])j=l.indexOf(m[0],j+1);if(j>=0&&(j<at||j===at&&m[0].length>q.m[b][0].length)){at=j;b=k}});if(b===null){sg(l.slice(i),p);break}sg(l.slice(i,at),p);const e=sg(q.m[b][0],h('mark'));e.dataset.k=b;p.append(e);i=at+q.m[b][0].length}box.append(p)});return box}
function show(){const q=Q[n];bar.replaceChildren(...Q.map((x,i)=>h('i',i<n?'d':'')),h('span','',n+1+'／'+Q.length));
 const T=text(q),nm=h('b','',q.pre||'网名和IP先遮住'),sm=h('small','','猜过再看'),av=h('div','q','？'),card=h('div','card',h('div','who',av,h('div','',nm,sm)),T);
 const ask=h('h2','ask',q.q),ops=h('div','ops'),ans=h('div','ans');ans.setAttribute('aria-live','polite');
 q.o.forEach((o,i)=>{const b=h('button','',o);b.type='button';b.onclick=()=>pick(i);ops.append(b)});
 function pick(i){[...ops.children].forEach((b,k)=>{b.disabled=true;if(k===q.r)b.classList.add('ok');if(k===i)b.classList.add('my')});if(i===q.r)hit++;
  nm.textContent=q.by;sm.textContent=q.ip?'IP'+q.ip:'广场';av.textContent=[...q.by][0];T.classList.add('sh');if(q.b)card.append(h('div','tr',...q.b.split('\n').map(x=>h('p','',x))));
  const dl=h('dl'),on=k=>{[...dl.children].forEach((d,j)=>d.classList.toggle('on',j===k));T.querySelectorAll('mark').forEach(e=>e.classList.toggle('on',+e.dataset.k===k))};
  q.m.forEach((m,k)=>{const d=h('div','',sg(m[0],h('dt')),h('dd','',m[1]));d.onclick=()=>on(k);dl.append(d)});T.querySelectorAll('mark').forEach(e=>{e.tabIndex=0;e.onclick=()=>on(+e.dataset.k);e.onkeydown=v=>{if(v.key==='Enter')on(+e.dataset.k)}});
  const nx=h('button','next',n<Q.length-1?'下一条':'看完了');nx.type='button';nx.onclick=()=>{n++;n<Q.length?show():end();$('bar').scrollIntoView({block:'center'})};ans.append(h('p','',q.ans),dl,nx)}
 $('m').replaceChildren(card,ask,ops,ans)}
function end(){bar.replaceChildren(...Q.map(()=>h('i','d')));const b=h('button','next','再猜一遍');b.type='button';b.onclick=()=>{n=hit=0;show()};$('m').replaceChildren(h('div','end',h('div','card',h('h2','',Q.length+'问，猜中'+hit+'问。'),h('p','','各种说法在网上同时都有，一开口，多半就看得出是谁。通用的仍是普通话。')),b))}
show()
 }
 /* ---------- 直播弹幕 ---------- */
 function live(){
  const T=L.liveText,Y=m=>372-m*1.25,X=m=>300+m*.16;
  const rungs=Array.from({length:45},(_,i)=>{const m=i*7.2;return `M${X(m)-9} ${Y(m)}h18`}).join('');
  const man=c=>`<g class="man ${c}"><circle cy="-24" r="5"/><path class="b" d="M0-19v12"/><path class="a"/><path class="g"/>${c==='tian'?'<rect x="-15" y="-19" width="8" height="11" rx="2"/>':''}</g>`;
  frame('live','攀一架三百二十米的天梯。文字照录附录 B。',`<div class="lv"><div class="lv-stage"><svg viewBox="0 -142 640 534" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path class="rock" d="M1700 420V-60l-500 18-330-20-300 16-96-3-56 8-36 2 9 52-15 44 18 60-22 46 14 58-20 52 12 54-8 93z"/><path class="far" d="M-620 420l150-190 70 60 120-170 90 140 60-50 130 180l60-120 44 40 60-150 52 110 34-30 40 150"/><g class="lad"><path d="M${X(0)-9} ${Y(0)}L${X(320)-9} ${Y(320)}M${X(0)+9} ${Y(0)}L${X(320)+9} ${Y(320)}"/><path d="${rungs}"/></g><path class="mk" d="M${X(100)+14} ${Y(100)}h16M${X(200)+14} ${Y(200)}h16"/><g class="mt"><text x="${X(100)+36}" y="${Y(100)+5}">100</text><text x="${X(200)+36}" y="${Y(200)+5}">200</text><text x="${X(320)+68}" y="${Y(320)-22}">320</text></g><g class="bell"><path d="M0 0v5M-7 18q1-13 7-13t7 13zM-1 20h2"/></g><circle class="bulb" cx="446" cy="-62" r="6"/><path d="M446-56v14M384-50h40M390-50v10"/>${man('xiang')}${man('yue')}${man('tian')}<g class="cl"><path d="M150 205q8-20 28-14 10-18 32-8 20-8 26 12 16 2 12 16h-98q-12 0 0-6z"/><path d="M338 176q8-16 24-10 12-14 28-4 18-4 20 12 10 4 6 12h-78q-10-2 0-10z"/></g></svg><div class="lv-fly" aria-hidden="true"></div><div class="lv-top"><span>直播</span><b>不许说怕</b><i></i></div></div><div class="lv-sub" aria-live="polite"></div><div class="lv-log" aria-hidden="true"></div><div class="lv-bar"><button type="button" class="btn fill" data-run></button><button type="button" class="btn" data-skip>下一段</button><button type="button" class="hintlink" data-text aria-expanded="false">看文字</button></div><div class="lv-text" hidden></div><div class="lv-end"></div></div>`);
  const fly=q('.lv-fly'),sub=q('.lv-sub'),log=q('.lv-log'),run=q('[data-run]'),lad=q('.lad'),bell=q('.bell'),bulb=q('.bulb'),cl=q('.cl'),men=Object.fromEntries(['xiang','yue','tian'].map(k=>[k,q('.man.'+k)])),endAt=T.findIndex(e=>e.end);
  const pair=x=>`<div class="pr"><span>${esc(x[0]).replace(/[䷀-䷿]/gu,'<i>$&</i>')}</span><small>${esc(x[1])}</small></div>`;
  const list=a=>a.map(e=>e.f||e.end?`<h3>${esc(e.f||e.end)}</h3>`:e.n?`<p class="n">${esc(e.n)}</p>`:e.d?`<div class="d">${e.d.map(pair).join('')}</div>`:`<div class="talk"><b>${esc(e.w)}</b><div>${esc(e.t)}</div></div>`).join('');
  q('.lv-text').innerHTML=list(T.slice(0,endAt));
  const level={'梯脚':0,'一百米':100,'两百米':200,'山顶':320};let i=0,j=0,next=0,clock=0,last=0,going=false,raf=0,pos=0,goal=0,tian=-1,ring=-1e9,over=false,items=[],free=[];
  const pose=(g,m,ph,mv,one)=>{const top=m>=319,x=top?X(320)+(g===men.tian?66:g===men.yue?30:48):X(m),y=top?Y(320)-10:Y(m),s=mv?Math.sin(ph)*4:2,sw=top?0:Math.sin(clock/420)*sway();g.setAttribute('transform',`translate(${(x+sw).toFixed(1)} ${y.toFixed(1)})`);g.querySelector('.a').setAttribute('d',top?'M0-17l-6 8M0-17l6 8':`M0-17L-7 ${(-25+s).toFixed(1)}`+(one?'M0-17l6 8':`M0-17L7 ${(-25-s).toFixed(1)}`));g.querySelector('.g').setAttribute('d',top?'M0-7l-4 9M0-7l4 9':`M0-7l-5 ${(6-s/2).toFixed(1)}M0-7l5 ${(6+s/2).toFixed(1)}`)};
  const sway=()=>pos>40&&pos<250?1.8:.3;
  const place=()=>{const mv=Math.abs(goal-pos)>.5;pose(men.xiang,Math.min(320,pos+(pos>300?20:22)),clock/150,mv);pose(men.yue,pos,clock/150+1,mv);if(tian>=0){men.tian.style.opacity=1;pose(men.tian,tian,clock/110,true,true)}else men.tian.style.opacity=0;
   lad.setAttribute('transform',`translate(${(Math.sin(clock/420)*sway()).toFixed(2)} 0)`);cl.setAttribute('transform',`translate(${(Math.sin(clock/5200)*22).toFixed(1)} 0)`);const r=(clock-ring)/1000;bell.setAttribute('transform',`translate(390 -40) rotate(${r<5?(Math.sin(r*9)*26*Math.max(0,1-r/5)).toFixed(1):0})`)};
  const say=e=>{sub.innerHTML=e.w?`<b>${esc(e.w)}</b>${esc(e.t)}`:`<em>${esc(e.n)}</em>`;if(e.n&&e.n.includes('单手攀梯'))tian=130;if(e.n&&e.n.includes('敲钟'))ring=clock+300};
  const shoot=x=>{const t=x[0],n=document.createElement('span');n.append(...t.split(/([䷀-䷿])/u).filter(Boolean).map(c=>{if(!/[䷀-䷿]/u.test(c))return c;const g=document.createElement('i');g.textContent=c;return g}));if([...t].length<5)n.className='hot';fly.append(n);log.insertAdjacentHTML('beforeend',pair(x));while(log.children.length>4)log.firstChild.remove();if(t.includes('灯泡已亮'))bulb.classList.add('on');
   const W=fly.clientWidth,w=n.offsetWidth,H=fly.clientHeight,rows=Math.max(3,Math.floor((H-50)/38)),sp=(W+w)/(W<600?9500:12500);let k=0,best=1e12;const leap=[3,2,5].find(x=>rows%x);for(let r=0;r<rows;r++){const a=(r*leap+1)%rows,f=free[a]||0;if(f<best){best=f;k=a}}free[k]=clock+(w+36)/sp;n.style.top=46+k*38+'px';items.push({n,t:clock,w,sp,W})};
  const act=()=>{const e=T[i];if(!e||e.end){if(!items.length&&!over){over=true;going=false;q('.lv-end').innerHTML=list(T.slice(endAt));label()}return}
   if(e.f){q('.lv-top i').textContent=e.f;goal=level[e.f]??goal;i++;next=clock+1600}
   else if(e.d){if(j<e.d.length){shoot(e.d[j++]);next=clock+900+[...e.d[j-1][0]].length*45}else{j=0;i++;next=clock+1300}}
   else{say(e);i++;next=clock+1500+[...(e.t||e.n)].length*75}};
  const tick=now=>{if(!going)return;const dt=Math.min(60,now-last);clock+=dt;last=now;pos+=(goal-pos)*.012;if(Math.abs(goal-pos)<.4)pos=goal;if(tian>=0&&tian<320)tian=Math.min(320,tian+dt*.022);if(clock>=next)act();
   items=items.filter(o=>{const x=o.W-(clock-o.t)*o.sp;if(x<-o.w){o.n.remove();return false}o.n.style.transform=`translateX(${x}px)`;return true});place();if(going)raf=requestAnimationFrame(tick)};
  const label=()=>run.innerHTML=(going?icon('pause',16)+'停一下':over?icon('reset',16)+'重看':icon('play',16)+(clock?'接着看':'开始'));
  const text=v=>{q('.lv-text').hidden=!v;q('[data-text]').setAttribute('aria-expanded',String(v));q('[data-text]').textContent=v?'收起文字':'看文字'};
  run.onclick=()=>{if(over){i=j=clock=next=pos=goal=0;tian=-1;ring=-1e9;over=false;free=[];bulb.classList.remove('on');q('.lv-end').innerHTML='';log.innerHTML='';sub.innerHTML=''}going=!going;label();if(going){last=performance.now();raf=requestAnimationFrame(tick)}};
  q('[data-skip]').onclick=()=>{items.forEach(o=>o.n.remove());items=[];free=[];j=0;let k=i+(T[i]?.f?1:0);while(k<endAt&&!T[k].f)k++;i=k;next=clock;if(k>=endAt){bulb.classList.add('on');act();return}if(!going)run.onclick()};
  q('[data-text]').onclick=()=>text(q('.lv-text').hidden);
  say(T[0]);i=1;place();label();if(still.matches)text(true);
  on(document,'visibilitychange',()=>{if(document.hidden&&going)run.onclick()});teardown(()=>{going=false;cancelAnimationFrame(raf)})}
 const rooms={burst,shell,cut,overflow,live,who};
 function play({args,p}){if(rooms[args[0]])return rooms[args[0]](p);
  paint(`<div class="wrap subpage play">${heading('动手试','试一试','')}${L.playInlet()}</div>`)}
 L.playInlet=()=>`<div class="play-list">${list.map(([k,t,d])=>`<a href="#play/${k}"><h3>${t} ${icon('right',18)}</h3><p>${d}</p></a>`).join('')}</div>`;
 L.cutOut=cutOut;

 /* ---------- 2050年的网上：点了才载入 ---------- */
 let loading;
 const load=()=>loading||=new Promise((ok,no)=>{
  const c=document.createElement('link'),s=document.createElement('script');c.rel='stylesheet';c.href='net/net.css';s.src='net/net.js';
  c.onload=()=>document.head.append(s);c.onerror=s.onerror=()=>{loading=null;no()};s.onload=()=>ok();document.head.append(c)});
 function online(){
  const lines=['楼顶看漢，自带凳子◼','到了。门口风大，先吃面。','今天排到第三遍才顺，腿是软的。','谁的伞？黑的，柄上缠了胶布。','灯一亮，我先找台上那条河。'];
  paint(`<div class="wrap subpage net-door"><section><div><div class="over">2050 年</div><h1>网上</h1><p>看那时的人怎样发帖、评论、起哄。您也可以写一句，会有人回您。</p><div class="actions"><button type="button" class="btn fill large" id="net-go">上网 ${icon('right',18)}</button><a class="btn large" href="#play/who">猜猜是谁</a></div></div><div class="net-peek" aria-hidden="true"><span></span></div></section></div>`);
  const b=q('#net-go'),s=q('.net-peek span');let i=0;const turn=()=>{if(root.classList.contains('net-on')||document.hidden)return;s.style.opacity=0;setTimeout(()=>{s.textContent=lines[i++%lines.length];s.style.opacity=1},i?500:0)};turn();const iv=setInterval(turn,4800);teardown(()=>clearInterval(iv));
  b.onclick=async()=>{b.disabled=true;try{await load();await Promise.race([Promise.all(['NetSong','NetHei'].map(f=>document.fonts.load('16px '+f,'网上'))),new Promise(r=>setTimeout(r,2500))]).catch(()=>{});Net2050.enter(b)}catch{L.say('没有载入，请再点一次')}b.disabled=false}
 }
 add('play','动手试',play);add('online','2050 年的网上',online)
})(Lab);
