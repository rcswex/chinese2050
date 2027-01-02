'use strict';
((L)=>{
 const {B,R,cn,root,main,$,$$,h,icon,ib,pdf,pdfPage,url,hash,pill,heading,download,getbook,markBtn,add,setTitle,teardown,onceReady,paint,get,set,modal,close,on,copy,linkHere,navTo,say,norm,uniq,clamp,options,pad,sibling}=L;
 const U=B.units,A=B.at,links=new Map,figures=[],exBy=new Map(B.examples.map(a=>[a[0],a])),all=[],where=new Map;
 const words=cn?FutureLexiconData.entries:[], math=B.math,entry=term=>words.find(t=>t.head===term),dics=cn?FutureLexiconData.inventory:GlyphEngine.inventory;
 const spot=(u,i)=>u.id+'~'+(u.keys?u.keys[i]:i), anchors=(u,i)=>u.body[i]?.[2]||spot(u,i);
 // Only attach a plate to a passage when it is paired with that plate in 凝实.
 const plates=cn?{ch11f1:'arcs',ch12f1:'arcs?at=16',ch13f3:'flow',ch14f2:'logic',apZf1:'scripts',apZf2:'scripts',postscriptf1:'all'}:
   {ch01f1:'arcs',ch05f2:'fields',ch05f3:'empty',ch05f4:'flow',ch07f1:'scripts',ch11f1:'cycle',postscriptf1:'all'};
 function inkLink(id){
  const section=plates[id];if(!section)return '';
  const where=(cn?'':sibling)+'#solid'+(section==='all'?'':'/'+section);
  const label=section==='all'?'查看《凝实》总图':cn?'在《凝实》中演示':'到《未来汉语》查看互动图';
  return '<a class="textlink plate-jump" href="'+where+'">'+label+' '+icon(cn?'right':'diag',15)+'</a>'
 }
 function plain(s){
  return s.replace(/\{mk:[^}]+\}/g,'').replace(/\{(?:jp|py):([^|}]+)(?:\|[^}]+)?\}/g,'$1').replace(/\{see:[^|}]+\|([^}]+)\}/g,'$1').replace(/[*\x60$]/g,'').replace(/[【】]/g,'')
 }
 const safeRe=t=>t.replace(/[\\^$.*+?()[\]{}|]/g,'\\$&');
 // Modern Standard Register is a single lexeme in both books.
 const focus=new RegExp(['现代标准域',...(R.focus||[])].sort((a,b)=>b.length-a.length).map(safeRe).join('|'),'gu');
 const token=/\$[^$\n]+\$|\*{3}.+?\*{3}|\*{2}.+?\*{2}|(?<!\*)\*[^*\n]+\*|\{mk:[^}]+\}|\{py:[^}]+\}|\{jp:[^}]+\}|\{see:[^}]+\}|【[^】]*】|\x60[^\x60]+\x60/gu;
 function text(s,strong=false){
  let out=h(s).replace(/(\p{Script=Han})(?=[A-Za-z])/gu,'$1 ').replace(/([A-Za-z])(?=\p{Script=Han})/gu,'$1 ')
   .replace(/(?<![a-zA-Z0-9])(?:[A-D]{2,}|[ABXY])(?![A-Za-z0-9])/g,'<span class="formula-name">$&</span>')
   .replace(/(?<=[”’」』）》])(?=[“‘「『（《\p{Script=Han}])|(?<=\p{Script=Han})(?=[“‘])/gu,'<wbr>')
   .replace(/\n/g,'<br>');
  if(strong&&cn)out=out.replace(focus,s=>s==='现代标准域'?s:'<strong>'+s+'</strong>');
  return out
 }
 const glyph=(s,active=true)=>{let w=s.trim();return active&&w?`<button type="button" class="glyph" data-glyph="${h(w)}" aria-label="字素 ${h(w)}，查看用例">${h(w)}</button>`:`<span class="glyph">${h(w||'　')}</span>`};
 // Provenance signs set out in the writing notes of the final edition.
 const signs={'^':'2026年见于网友个别评论、文章或弹幕','*':'笔者构拟，把握较大','**':'笔者构拟，把握较小'};
 const sign=t=>`<span class="provenance" title="${signs[t]}">${t}</span>`;
 function inline(s,st=false,active=true){
  let a='',p=0;
  for(const m of s.matchAll(new RegExp(token.source,'gu'))){
   a+=text(s.slice(p,m.index),st);let t=m[0];p=m.index+t.length;
   if(t.startsWith('***'))a+='<strong>'+inline(t.slice(3,-3),false,active)+'</strong>';
   else if(t.startsWith('**'))a+='<b>'+inline(t.slice(2,-2),true,active)+'</b>';
   else if(t[0]==='*')a+='<em>'+inline(t.slice(1,-1),false,active)+'</em>';
   else if(t[0]==='【')a+=glyph(t.slice(1,-1),active);
   else if(t[0]==='$'){let k=t.slice(1,-1);a+=math[k]?'<span class="math-inline">'+math[k]+'</span>':h(k)}
   else if(t.startsWith('{mk:'))a+=sign(t.slice(4,-1).replaceAll('∗','*'));
   else if(t.startsWith('{py:'))a+='<span class="pinyin" lang="zh-Latn">'+h(t.slice(4,-1))+'</span>';
   else if(t.startsWith('{jp:')){let [t1,t2]=t.slice(4,-1).split('|');a+='<span class="japanese" lang="ja">'+(t2?'<ruby>'+inline(t1,false,active)+'<rt>'+h(t2)+'</rt></ruby>':inline(t1,false,active))+'</span>'}
   else if(t.startsWith('{see:')){let [id,txt]=t.slice(5,-1).split('|');a+=active?`<a class="see" href="#read/${h(id)}">${h(txt)}</a>`:h(txt)}
   else a+='<code>'+h(t.slice(1,-1))+'</code>'
  }
  return a+text(s.slice(p),st)
 }
 function find(q,s){ // Literal search, with one lexical boundary protected.
  if(!q)return -1;
  let basis=q==='准域'?s.replaceAll('现代标准域','现代标　域'):s;
  return basis.indexOf(q)
 }
 function highlight(s,q){
  if(!q)return h(s);
  let at=0,out='',s1=s.toLowerCase(),needle=q.toLowerCase(),seq=q==='准域'?s1.replaceAll('现代标准域','现代标　域'):s1;
  for(;;){let j=seq.indexOf(needle,at);if(j<0)break;
   out+=h(s.slice(at,j))+'<mark>'+h(s.slice(j,j+needle.length))+'</mark>';at=j+needle.length}
  return out+h(s.slice(at))
 }
 function safeLabel(u){return u.label?u.label+'　'+u.name:u.name}
 function bodyText(a){let [k,t,id,label,data]=a;
  return (k==='tab'?t+' '+data.flat().join(' '):k==='fig'?t+' '+B.fig[id][2]:k==='talk'?label+'　'+t:k==='eq'?'式 '+label+' '+t:t)
 }
 let n=0;
 U.forEach((u,ui)=>{
  const first={u,ui,i:-1,page:u.page,section:'',sectionId:u.id,id:u.id,text:safeLabel(u),kind:'title'};
  links.set(u.id,first);all.push(first);
  let section='',sectionId=u.id;
  u.body.forEach((a,i)=>{
   let [kind,raw,id,num]=a;
   if(kind==='sec'){section=(num?num+'　':'')+raw;sectionId=id}
   let key=anchors(u,i),[page,end]=u.spans[i];
   let node={u,ui,i,page,end,section,sectionId,id:key,text:plain(bodyText(a)),kind,num};
   links.set(key,node);links.set(spot(u,i),node);
   all.push(node);if(kind==='fig'||kind==='tab')figures.push(node);
   for(let j=page;j<=end;j++){if(!where.has(j))where.set(j,[]);where.get(j).push(node)}
  })
 });
 for(const item of all)item.index=norm(item.text);
 const queryLink=(t,word='')=>url('read/'+t,word?{q:word}:{});
 function jumpPage(page,word=''){
  let items=where.get(+page)||[],q=norm(word);
  let chosen=q?items.find(t=>find(q,t.index)>=0):null;
  if(!chosen)chosen=items.find(t=>t.page==page)||items[0];
  if(chosen?.kind==='dict'&&cn)return L.lex?.(word)||'#lex';
  return chosen?queryLink(chosen.id,word):''
 }
 function quickglyph(t){
  const row=R.concordance.find(([type,k])=>type==='字素'&&k===t),
    d=dics.find(v=>v.head===t),d2=entry(t),items=all.filter(a=>a.i>=0&&bodyText(a.u.body[a.i]).includes('【'+t+'】'));
  let special=!cn?{态:'读出信息的唯一操作字。读出什么，取决于所问的对象和所用的办法。',刻:'写入信息的唯一操作字。指定写入位置，才能比较新记录与此前的记录。',想:'在三域分析中标示感觉域。',梦:'标示梦域。',伦:'标示逻辑域。',素:'在四格中预留的位置，不能据此另立经验域。'}[t]:'';
  if(t==='∅')special='退出记号。字表计为一个研究单位，计算汉字位时不占一字。';
  let links=t==='×'?(cn?'<a class="btn" href="#read/apZ~19">读英语推演</a>':'<a class="btn" href="#study/languages">三语终止</a>'):t==='∅'?'<a class="btn" href="#units?q=%E2%88%85">查退出记号</a>':cn?`<a class="btn" href="${h(L.lex(t))}">查词</a> <a href="${h(url('atlas',{q:t}))}" class="btn">在图中找</a>`:
   `${d?`<a class="btn" href="${h(url('units',{q:t}))}">字表位置</a>`:''}<a class="btn" href="${h(url('four',{include:t}))}">带入四字实验</a>`;
  modal('字素与用处',`<div class="glyph-def"><h3>${glyph(t,false)} ${d?.pinyin?'<span class="pinyin">'+h(d.pinyin)+'</span>':''}</h3>
   ${d?`<div class="tags"><span class="tag">${d.arc}</span> <span class="tag">${h(d.group)}${d.arc!=='原域'?'域':''}</span>${d.core?'<span class="tag accent">弧核</span>':''}</div>`:''}
   ${special?'<p>'+special+'</p>':''}${d2?'<p>'+h(d2.gloss)+'</p>':''}
   <div class="actions">${links}<a class="btn" href="${h(url('index',{q:t,type:'字素'}))}">查索引</a></div>
   ${row?`<div class="smalltext">书页　${row[2].map(j=>pdf(j,B.labels[j-1])).join('　')}</div>`:''}
   ${items.length?`<div class="result-links">${items.slice(0,5).map(node=>resultRow(node,t)).join('')}</div>`:''}
   </div>`)
 }
 function resultRow(node,q){
  let s=node.text,j=find(q.toLowerCase(),s.toLowerCase()),a=Math.max(0,j-18),ex=exBy.get(node.id);
  const body=(a?'…':'')+s.slice(a,a+80)+(s.length-a>80?'…':'');
  return `<a class="result" href="${h(queryLink(node.id,q))}"><small>${h(node.u.label||node.u.name)} ${h(node.section||'')}${ex?'　例 '+h(ex[1]):''}<span>p. ${h(B.labels[node.page-1])}</span></small><p>${highlight(body,q)}</p></a>`
 }
 let lastQuery='';
 function search(q='',init='all'){
  const kept=!q&&!!lastQuery;q=q||lastQuery;
  const d=modal('全站检索',`<label class="searchline">${icon('search')}<input type="search" maxlength="120" placeholder="${cn?'查词、例号、章节或原句':'查字素、实验、章节或原句'}" aria-label="输入查找内容" value="${h(q)}"></label>
   <div class="tabs resulttabs"></div><div class="resultshere"></div>`,{cls:'searchpop',focus:'input'});
  const input=$('input',d),host=$('.resultshere',d);let type=init,max=15;
  const nav=cn?[['语脉图','#atlas'],['词义对照','#compare'],['协作文言','#machine'],['试写一首骚诗','#compose?form=poem'],['语体试写','#read/apB'],['新感觉诗','#read/apC'],['例句库','#examples']]:
   [['四字位与四字素','#four'],['一秒时钟','#clock'],['读出与写入','#study/readout'],['终止','#study/languages'],['投影','#study/projection'],['配对','#study/matching'],['生命动力弧','#arc'],['研究室','#study']];
  nav.push(['两书互读','#cross'],['字数与读时','#measure']);
  const featured=cn?['预活','软看','酥游游的','现代标准域','准域','报时','例4.20']:['态','刻','四字','同一','未完先知','逻辑域','不迷'];
  function refresh(){
   lastQuery=input.value.trim();
   let value=input.value.trim(),q=norm(value),num=q.replace(/^例/,'').replace(/[。．]/g,'.');
   if(!q){
    $('.resulttabs',d).innerHTML='';
    host.innerHTML=`<p class="smalltext">试试这些说法</p><div class="actions tags">${featured.map(t=>`<button class="chip" data-hint="${t}">${t}</button>`).join('')}</div><div class="fast">${nav.map(([label,path])=>`<a href="${path}">${label}${icon('right',16)}</a>`).join('')}</div>`;
    $$('[data-hint]',d).forEach(b=>b.onclick=()=>{input.value=b.dataset.hint;type='all';refresh();input.focus()});return
   }
   let topics=R.concordance.filter(t=>find(q,norm(t[1]))>=0),exact=topics.filter(t=>norm(t[1])===q);
   let exs=new Set(B.examples.filter(e=>norm(e[1])===num).map(t=>t[0]));
   let targets=all.filter(t=>exs.has(t.id)||find(q,t.index)>=0||q===norm(t.num)||t.id===q);
   const exactScore=t=>exs.has(t.id)?-1:t.kind==='title'||t.kind==='sec'?0:1;
   targets.sort((a,b)=>exactScore(a)-exactScore(b));
   let refs=B.refs.filter(a=>find(q,norm(a.slice(1,5).join(' ')))>=0);
   let lex=cn?words.filter(w=>find(q,norm(w.head))>=0||norm(w.head).length>1&&norm(w.pinyin)===q):dics.filter(t=>norm(t.head)===q);
   lex.sort((x,y)=>x.head.length-y.head.length);
   let list=type==='refs'?refs:type==='index'?topics:type==='ex'?targets.filter(t=>exBy.has(t.id)):type==='words'?lex:targets;
   let matches=targets.filter(t=>exBy.has(t.id)).length;
   $('.resulttabs',d).innerHTML=[['all','正文',targets.length],['ex','例证',matches],['words',cn?'词典':'字表',lex.length],['index','索引',topics.length],['refs','文献',refs.length]].map(([id,t,n])=>`<button data-result="${id}" class="tab" aria-pressed="${id===type}">${t} ${n}</button>`).join('');
   $$('[data-result]',d).forEach(b=>b.onclick=()=>{type=b.dataset.result;max=15;refresh()});
   let wordRow=e=>`<a href="${cn?'#lex/'+e.id:h(url('units',{q:e.head}))}" class="result hit"><b>${h(e.head)}</b><span class="pinyin">${h(e.pinyin)}</span><p>${h(e.gloss||e.arc+'　'+e.group)}</p></a>`;
   let direct=type==='all'?lex.slice(0,1).map(wordRow).join(''):'';
   if(type==='all'&&exact.length)direct+=`<a href="${h(url('index',{q:value}))}" class="textlink fastlink">看“${h(value)}”的索引 ${icon('right',16)}</a>`;
   if(type==='all'&&cn&&R.notes.some(t=>norm(t[0])===q))direct+=`<a class="textlink fastlink" href="${h(url('examples',{q:value}))}">在例句库中对读 ${icon('right',16)}</a>`;
   let out=list.slice(0,max).map(x=>type==='refs'?`<a class="result" href="${h(url('refs',{num:x[0]}))}"><small>${h(x[1])}　${h(x[2])}</small><p>${highlight(x[3],value)}</p></a>`:type==='index'?`<a class="result" href="${h(url('index',{q:x[1],type:x[0]}))}"><small>${x[0]}</small>${highlight(x[1],value)}　${x[3].length} 页</a>`:type==='words'?wordRow(x):resultRow(x,value)).join('');
   host.innerHTML=direct+out+(list.length>max?`<button class="btn small more-res">再看 ${Math.min(25,list.length-max)} 条</button>`:'')+(!out&&!direct?'<p class="empty">这一栏未找到。可改用短词或切换栏目。</p>':'');
   let more=$('.more-res',host);if(more)more.onclick=()=>{max+=25;refresh()}
  }
  input.oninput=()=>{max=15;type='all';refresh()};
  input.onkeydown=e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==='Enter'||e.key==='ArrowDown'){e.preventDefault();let target=$('a.result,.fast a',host);if(e.key==='Enter')target?.click();else target?.focus()}};
  refresh();if(kept)input.select()
 }
 Object.assign(L,{plain,sign,inline,find,highlight,links,anchors,jumpPage,glyph,quickglyph,search,bodyText,queryLink});

 const readingTab=(view)=>`<div class="book-nav tabs">${[['book','全书目录'],['refs','参考文献'],['figures','图表目录'],['index','索引']].map(([id,name])=>pill('#'+id,name,id===view)).join('')}</div>`;
 function tocLink(u){
  return `<div class="tocrow"><a href="#read/${u.id}"><span class="tocnumber">${u.label}</span><b>${h(u.name)}</b><small>${h(B.labels[u.page-1])}</small></a>
   ${u.sections.length?`<button class="ib" aria-label="展开${h(u.name)}节次" aria-expanded="false" data-toc="${u.id}">${icon('down',16)}</button>
   <div class="subsecs" id="s-${u.id}" hidden>${u.sections.map(t=>`<a href="#read/${t.id}"><span>${h(t.num)}</span> ${h(t.title)}</a>`).join('')}</div>`:'<span></span>'}</div>`
 }
 // Fit the whole left column, including the optional resume link. Keep the
 // text at reading size and spend the remaining space on the original cover.
 function fitReaderRail(rail){
  const details=$('.tocdetails',rail);
  let ticket=0;
  function fit(){
   ticket=0;
   if(!rail.isConnected||!rail.getClientRects().length)return;
   const height=document.documentElement.clientHeight;
   if(details){
    const start=rail.parentElement.getBoundingClientRect().top+window.scrollY;
    const bottom=Math.min(32,Math.max(16,height*.032));
    const available=Math.floor(height-start-details.getBoundingClientRect().height-bottom);
    rail.style.setProperty('--jacket-room',Math.max(100,available)+'px');
    return
   }
   // Measure actual line wrapping, including longer titles and the numbered
   // sections in appendix B. Use the roomiest spacing that keeps every link.
   for(const preset of ['open','trim','paired','snug','short','split']){
    rail.dataset.fit=preset;
    const top=Math.max(rail.parentElement.getBoundingClientRect().top+scrollY,parseFloat(getComputedStyle(rail).top));
    if(top+rail.offsetHeight<=height-2)return
   }
   // For extreme zoom or landscape strips the whole page remains scrollable.
   rail.dataset.fit='flow'
  }
  function schedule(){if(!ticket)ticket=requestAnimationFrame(fit)}
  fit();onceReady(schedule);on(window,'resize',schedule);
  on(document.fonts,'loadingdone',schedule);
  teardown(()=>cancelAnimationFrame(ticket))
 }
 function book(){
  let recent=get('lastRead');
  const section=(n)=>U.filter(u=>n?u.part===n:!u.part&&(cn?u.id!=='ch00':u.page>B.parts[5].page)&&u.id!=='postscript').map(tocLink).join('');
  let before=cn?`<div class="tocrow"><a href="#atlas"><span class="tocnumber">代前言</span><b>2050 年中文语脉图</b><small>iii</small></a></div>`+U.filter(u=>u.id==='ch00').map(tocLink).join('')+`<div class="tocrow"><a href="#layers"><span class="tocnumber"></span><b>语层图　今天，2050 年</b><small>xxiv</small></a></div>`:U.filter(u=>u.page<B.parts[0].page).map(tocLink).join('');
  paint(`<div class="wrap subpage book-page">${readingTab('book')}<section class="book-layout"><aside class="toccover"><a href="pdf/book.pdf#page=1" target="_blank" rel="noopener"><img src="assets/cover.webp" width="324" height="455" alt="《${B.title}》封面"></a>
  <div class="tocdetails"><h1>${cn?'未来汉语':'基于字素的<br>意识生成理论'}</h1>${cn?'<p>2050 年中文推演　第三版</p>':''}<p>陈文戈 著</p>
  <p class="micro">${cn?'':'导章　'}20 章　${B.pages} 页　${(B.byteSize/1e6).toFixed(1)} MB</p>${getbook('btn fill')}
  ${recent?`<a class="resume-book" href="${h(recent.path)}"><small>上次读到</small><span>${h(recent.title)}</span>${icon('right',15)}</a>`:''}</div></aside>
  <article class="toc"><div class="row"><h2>目录</h2><div class="actions"><button type="button" class="hintlink" data-search>${icon('search',15)}检索</button><button type="button" class="hintlink" id="fold">展开节次</button></div></div>
    <div class="tocgroup front"><div class="tocrow"><a href="#about"><span class="tocnumber"></span><b>版本信息</b><small>${h(B.labels[A.credits-1])}</small></a></div>${before}</div>
    ${B.parts.map(part=>`<section class="tocgroup"><div class="tocpart"><span>${pad(part.n)}</span><h3>${h(part.name)}</h3></div>
    ${B.leads[part.n-1]?`<p class="part-intro">${inline(B.leads[part.n-1])}</p>`:''}${section(part.n)}</section>`).join('')}
    <section class="tocgroup"><div class="tocpart"><span>＋</span><h3>${cn?'附篇与附录':'附录'}</h3></div>${section(0)}</section>
    <section class="tocgroup end">
    ${['refs','figures','index'].sort((a,b)=>(B.at[{refs:'bibliography',figures:'plates',index:'index'}[a]]||999)-(B.at[{refs:'bibliography',figures:'plates',index:'index'}[b]]||999)).map(k=>{let end={refs:'bibliography',figures:'plates',index:'index'}[k];return `<div class="tocrow"><a href="#${k}"><span class="tocnumber"></span><b>${({refs:'分章参考文献',figures:'图表目录',index:'索引'})[k]}</b><small>${h(B.labels[A[end]-1]||'')}</small></a></div>`}).join('')}
    ${tocLink(U.at(-1))}
    <div class="tocrow"><a href="#cross"><span class="tocnumber"></span><b>两书互读</b><small>${icon('right',16)}</small></a></div></section>
  </article></section></div>`);
  fitReaderRail($('.toccover'));
  const fold=(b,v)=>{b.setAttribute('aria-expanded',String(v));$('#s-'+b.dataset.toc).hidden=!v};
  for(let b of $$('[data-toc]'))b.onclick=()=>fold(b,b.getAttribute('aria-expanded')!=='true');
  $('#fold').onclick=()=>{let show=!!$('.subsecs[hidden]');$$('[data-toc]').forEach(b=>fold(b,show));$('#fold').textContent=show?'收起节次':'展开节次'}
 }
 function table(a){
  let [type,title,id,no,rows,primary]=a;
  let heads=new Set(primary),count=rows[0].length;
  function cell(t,col,head){
   let th=head||heads.has(col);let k=th?'th':'td';
   let txt=inline(t);
   if(cn&&id==='apAt1'&&col===0&&entry(t))txt=`<a class="see" href="#lex/${entry(t).id}">${txt}</a>`;
   return '<'+k+(head?' scope="col"':th?' scope="row"':'')+'>'+txt+'</'+k+'>'
  }
  return `<div class="table-view scroller" tabindex="0" role="region" aria-label="${h(title)}"><table class="tab-data cols-${count}" style="--cols:${count}"><thead><tr>${rows[0].map((t,i)=>cell(t,i,true)).join('')}</tr></thead><tbody>${rows.slice(1).map(r=>'<tr>'+r.map((t,i)=>cell(t,i,false)).join('')+'</tr>').join('')}</tbody></table></div>`
 }
 function caption(id){
  let node=links.get(id),a=node.u.body[node.i];return (node.kind==='fig'?'图 '+B.fig[id][0]:'表 '+a[3])+'　'+a[1]
 }
 function imageHTML(id){
  let f=B.fig[id];
  return `<div class="plate" role="img" aria-label="${h(f[1])}">${f[3]}</div>`
 }
 function expandFigure(id){
  let x=links.get(id),a=x.u.body[x.i],art=x.kind==='fig';
  let d=modal(caption(id),`<div class="viewer-tools actions"><div class="actions tight">${ib('minus','缩小','data-zoom="-"')}<button class="hintlink" data-zoom="fit">适合宽度</button>${ib('plus','放大','data-zoom="+"')}</div>
   <a class="textlink" href="#read/${id}">回到书中 ${icon('right',16)}</a>${pdf(x.page)}</div>
   <div class="figscroll scroller" tabindex="0"><div class="magnified">${art?imageHTML(id):table(a)}</div></div>
   ${art?'<p class="fignote">'+inline(B.fig[id][2])+'</p>':''}`,{cls:'figpop'});
  let target=$('.magnified',d),area=$('.figscroll',d),ratio=1;
  const zoom=(r)=>{let xmid=(area.scrollLeft+area.clientWidth/2)/area.scrollWidth,ymid=(area.scrollTop+area.clientHeight/2)/area.scrollHeight;ratio=clamp(r,1,5);target.style.width=(ratio*100)+'%';area.scrollLeft=xmid*area.scrollWidth-area.clientWidth/2;area.scrollTop=ymid*area.scrollHeight-area.clientHeight/2};
  $$('[data-zoom]',d).forEach(el=>el.onclick=()=>zoom(el.dataset.zoom==='fit'?1:el.dataset.zoom==='-'?ratio/1.45:ratio*1.45));
  area.ondblclick=()=>zoom(ratio>1?1:2);
  let start=null;
  area.onpointerdown=e=>{if(e.pointerType==='touch'||e.target.closest('a,button')||area.scrollWidth<=area.clientWidth)return;start=[e.clientX+area.scrollLeft,e.clientY+area.scrollTop];area.setPointerCapture(e.pointerId)};
  area.onpointermove=e=>{if(!start)return;area.scrollLeft=start[0]-e.clientX;area.scrollTop=start[1]-e.clientY};
  area.onlostpointercapture=()=>start=null
 }
 function renderBlock(a,i,u){
  const [kind,x,id,no,rows,heads]=a, ref=anchors(u,i);
  const before=` id="b-${ref}" data-pos="${i}"`;
  if(kind==='sec')return `<h2 class="s-title"${before}><a href="#read/${id}">${no?'<small>'+h(no)+'</small>':''}<span>${inline(x,false,false)}</span></a></h2>`;
  if(kind==='h')return `<h3${before}>${inline(x)}</h3>`;
  if(kind==='p')return `<p${before}>${inline(x)}</p>`;
  if(kind==='lead')return `<h4${before}>${inline(x)}</h4>`;
  if(kind==='aside')return `<div class="aside"${before}>${inline(x)}</div>`;
  if(kind==='plate')return L.plateHTML(x,rows,before);
  if(kind==='code')return `<div class="intro-code"${before}><span>Python　·　两组记录</span><pre><code>${h(x)}</code></pre><a href="#nights/cube">逐项核算两组记录 →</a></div>`;
  if(kind==='wake')return `<div class="woken"${before}>醒。</div>`;
  if(kind==='eq')return `<div class="math-display scroller"${before}><div>${B.math[x]}</div><a href="#read/${id}">（${h(no)}）</a></div>`;
  if(kind==='said')return `<div class="said"${before}><div class="scroller">${B.math[rows]}</div><span>（${h(no)}）</span><p>${inline(x)}</p></div>`;
  if(kind==='talk')return `<div class="talk"${before}><b>${h(no)}</b><div>${inline(x)}</div></div>`;
  if(kind==='verse')return `<div class="verse${!no?' signature':''}${!x?' vacant':''}"${before}>${no?`<span class="ord">${no}</span>`:''}${inline(x)}</div>`;
  if(kind==='quote'){
   let numbered=no?`<a class="exno" href="#read/${ref}">例 ${h(no)}</a>`:'';
   return `<blockquote class="sample ${no?'hasnum':''}"${before}>${numbered}<div>${inline(x)}</div></blockquote>`
  }
  if(kind==='fig'||kind==='tab')return `<figure class="rendered display-${kind}"${before}><figcaption><span>${inline(caption(id))}</span>${ib('move','放大'+(kind==='fig'?'图':'表'),'data-plate="'+id+'"',17)}</figcaption>
   ${kind==='tab'?table(a):`<button class="clickart" data-plate="${id}" aria-label="放大此图">${imageHTML(id)}</button><p class="fignote">${inline(B.fig[id][2])}</p>${inkLink(id)}`}</figure>`;
  if(kind==='dict')return `<div class="in-dict"${before}><h3>2050 年中文小词典</h3><p>音序词目与能产格式可在本站按字、读音或用域查阅。</p><div class="actions"><a class="btn" href="#lex">${words.length} 个词目 ${icon('right',15)}</a><a class="btn" href="#lex?kind=patterns">${FutureLexiconData.patterns.length} 个格式 ${icon('right',15)}</a>${pdf(A.wE001,'从 PDF 词目起页读')}</div></div>`;
  if(kind==='danmu'&&no){const y=no.split(' // ');return `<div class="danmu2"${before}><b>弹幕</b><div>${x.split(' // ').map((v,i)=>`<p>${inline(v)}${i<y.length-1?'<i>//</i>':''}<small>${inline(y[i])}</small></p>`).join('')}</div></div>`}
  if(kind==='gaotie')return `<p class="gaotie"${before}>${inline(x)}</p>`;
  if(kind==='danmu')return `<p class="danmu"${before}><b>弹幕</b>${x.split(' // ').map(v=>`<span>${inline(v)}</span>`).join('<i>//</i>')}</p>`;
  if(kind==='kuai')return `<div class="kuai${u.id==='ch00'?' first':''}"${before}>${id?`<a class="exno" href="#read/${ref}">${no?'例 '+h(no):''}</a>`:''}<p>${inline(x)}</p></div>`;
  if(kind==='verdict')return `<p class="verdict"${before}>${inline(x)}</p>`;
  throw Error('Unknown block '+kind)
 }
 function pageName(x){return (x.u.label?x.u.label+'　':'')+(x.section||x.u.name)}
 function read({args,p}){
  let orig=args[0]||'ch01',item=links.get(orig);
  if(!item){if(A[orig]){paint(`<div class="wrap empty">${pdf(A[orig],'在 PDF 中查看','btn')} <a class="btn" href="#book">目录</a></div>`);return}
   paint('<div class="wrap empty">未找到节次。 <a href="#book" class="textlink">查阅目录</a></div>');return}
  const {u,ui}=item;
  let prev=U[ui-1],next=U[ui+1],sz=clamp(get('font',19),16,26),sp=clamp(get('leading',1.97),1.7,2.4);
  let part=B.parts.find(k=>k.n===u.part),tools=(cn?{ch00:['futures','失物招领处'],apE:['play/overflow','溢出'],apG:['play/cut','断句'],ch01:['atlas','语脉图'],ch04:['machine','协作文言'],ch06:['play/shell','破壳'],ch07:['compare/living','词义对照'],ch08:['compare/borrow','借与拿'],ch09:['compare/view','动作的修饰'],ch10:['compose','试写'],ch11:['atlas','语脉图'],ch12:['play/burst','内爆和外放'],ch13:['compare/living','经验时间'],ch14:['compare/reasons','因与推'],ch15:['compare/cut','虚剪与实剪'],ch16:['online','2050年的网上'],ch17:['read/apC','读全诗'],ch19:['measure','字数与读时'],apA:['machine','协作文言'],apB:['compose','试写']}:{frontpreface:['nights/bed','布普雷两夜'],ch00:['nights/cube','立方体实验'],ch01:['arc','双弧'],ch02:['four?domain=dream','梦域试配'],ch04:['clock','观察终止'],ch07:['units','字表'],ch08:['study/readout','读写试验'],ch10:['clock','时钟'],ch11:['study/languages','三语终止'],ch13:['measure','字数与读时'],ch14:['cross/step','诗与舞'],ch15:['four','汉语对接'],ch16:['study/languages','三语终止'],ch18:['study/projection','记录与投影'],apF:['study/matching','转折配对'],apB:['units','字表']})[u.id];
  setTitle(safeLabel(u));
  const sectionList=()=>`<a href="#read/${u.id}" data-section="${u.id}" class="curr-chapter">${h(u.name)}</a>${u.sections.map(({id,num,title})=>`<a href="#read/${id}" data-section="${id}"><span>${h(num)}</span> ${h(title)}</a>`).join('')}`;
  const toolLink=tools?`<a href="#${tools[0]}" class="textlink">${tools[1]} ${icon('right',15)}</a>`:'';
  paint(`<div class="read-layout wrap">
   <aside class="chapterrail"><a class="to-toc" href="#book">${icon('back',15)} 全书目录</a>
   <nav aria-label="本章节次">${sectionList()}</nav>
   <div class="outlinks">${toolLink}<a href="${h(url('refs',{ch:u.id}))}">分章文献</a>
    <a href="#index">书后索引</a>${getbook('hintlink','下载 PDF','word')}</div></aside>
   <div class="readcol">
    <div class="readtools"><button class="dirbtn" aria-label="章节与工具">${icon('toc',18)}<span>${h(u.label||u.name.split('　')[0])}${icon('down',14)}</span></button>
     <div class="actions tight"><div id="paperloc"></div>${ib('search','检索','data-search',17)}${ib('text','字号与行距','id="size"',18)}<div id="markloc"></div>${ib('link','复制本段链接','id="share"',17)}</div>
    </div>
    <article class="chapter" data-unit="${u.id}">
     <header>${part?`<p class="smalltext">${pad(part.n)}　${h(part.name)}</p>`:''}
       <h1>${u.label?'<span>'+h(u.label)+'</span>　':''}${h(u.name)}</h1></header>
     <div class="chapterbody">${u.body.map((a,i)=>renderBlock(a,i,u)).join('')}</div>
    </article>
    ${tools?`<a class="after-chapter" href="#${tools[0]}"><small>读过这一篇，可以接着看</small><b>${tools[1]}</b>${icon('right',17)}</a>`:''}
    <nav class="pager">${prev?`<a href="#read/${prev.id}"><small>${icon('left',16)} 上一篇</small><b>${h(prev.name)}</b></a>`:'<a href="#book">全书目录</a>'}
     ${next?`<a href="#read/${next.id}"><small>下一篇 ${icon('right',16)}</small><b>${h(next.name)}</b></a>`:`<a href="${sibling}"><small>两书互读 ${icon('diag',16)}</small><b>${cn?'意识生成器':'未来汉语'}</b></a>`}</nav>
   </div><div class="marginrail"><button class="ib" data-closebook title="回到章首" aria-label="回到章首">${icon('up')}</button></div></div>`);
  fitReaderRail($('.chapterrail'));
  const body=$('.chapterbody'),readcol=$('.readcol');
  if(u.id==='frontpreface'&&!cn)L.projection?.mountSights?.(body);
  const settings=()=>{
   readcol.style.setProperty('--rsize',sz+'px');readcol.style.setProperty('--leading',sp);set('font',sz);set('leading',sp)
  };settings();
  const parts=$$('[data-pos]',body);
  let active=orig,ticket=0,timer=0,previous='',lastHeader='',settled=false,from=null,was=0;
  // A passing look-up does not move the bookmark. Reading on, or staying a while, does.
  const remember=()=>{let node=links.get(active);set('lastRead',{path:'#read/'+active,title:pageName(node)})};
  const stay=setTimeout(()=>{settled=true;remember()},8000);
  function here(){
   ticket=0;
   const y=scrollY,step=y-was;
   if(from!==null&&Math.abs(step)>6){root.classList.toggle('tuck',step>0&&y>260&&Math.abs(step)<900&&innerWidth<=760);$('.marginrail').classList.toggle('show',y>700&&(step<0||innerWidth>1020));was=y}
   if(!settled&&from!==null&&Math.abs(y-from)>360)settled=true;
   const limit=$('.readtools').getBoundingClientRect().bottom+80;
   let lo=0,hi=parts.length-1,idx=-1;
   while(lo<=hi){let w=(lo+hi)>>1;if(parts[w].getBoundingClientRect().top<=limit){idx=w;lo=w+1}else hi=w-1}
   let id=idx<0?u.id:anchors(u,idx);
   let pos=body.getBoundingClientRect(),frac=clamp((innerHeight*.43-pos.y)/Math.max(1,pos.height),0,1);
   $('#readbar').style.transform='scaleX('+frac+')';
   if(previous===id)return;
   active=previous=id;
   let node=links.get(id);
   if(lastHeader!==node.sectionId){
    lastHeader=node.sectionId;
    $$('[data-section]',main).forEach(a=>a.classList.toggle('active',a.dataset.section===lastHeader))
   }
   $('#paperloc').innerHTML=pdf(node.page,'书页 '+B.labels[node.page-1]);
   $('#markloc').innerHTML=markBtn('#read/'+id,pageName(node),node.text,'阅读');
   clearTimeout(timer);timer=setTimeout(()=>{if(settled)remember()},220)
  }
  const report=()=>{if(ticket)return;ticket=requestAnimationFrame(here)};
  on(window,'scroll',report,{passive:true});on(window,'resize',report);
  teardown(()=>{cancelAnimationFrame(ticket);clearTimeout(timer);clearTimeout(stay);root.classList.remove('tuck');$('#readbar').style.transform='scaleX(0)'});
  $('#share').onclick=()=>linkHere('#read/'+active);
  $('[data-closebook]').onclick=()=>window.scrollTo({top:0,behavior:'instant'});
  $('.dirbtn').onclick=()=>modal('章节与工具',`<div class="readjump"><a class="to-toc" href="#book">${icon('left',15)} 全书目录</a>${sectionList()}<div class="actions">${toolLink} <a class="hintlink" href="${h(url('refs',{ch:u.id}))}">分章文献</a> ${getbook('hintlink','下载 PDF','word')}</div></div>`);
  $('#size').onclick=()=>{
   let dlg=modal('阅读设置',`<div class="reading-controls"><label>字号 <input type="range" min="16" max="26" step="1" value="${sz}" id="rsize"><output>${sz}</output></label>
   <label>行距 <input type="range" min="1.7" max="2.4" step=".01" value="${sp}" id="rlead"><output>${sp}</output></label>
   <div class="example-setting">${cn?'语言是活的，然而我们可以预演语言。':'本次生成的字与本次形成的经验同一。'}</div>
   <div class="row"><button class="textlink" id="rreset">还原</button><button class="btn" data-close>完成</button></div></div>`);
   let keep=parts[links.get(active).i],sample=$('.example-setting',dlg);
   function update(){let top=keep?.getBoundingClientRect().top;
    sz=+$('#rsize').value;sp=+$('#rlead').value;settings();$('#rsize').nextElementSibling.value=sz;$('#rlead').nextElementSibling.value=sp.toFixed(2);
    sample.style.fontSize=sz+'px';sample.style.lineHeight=sp;if(keep)window.scrollBy(0,keep.getBoundingClientRect().top-top)
   }
   $('#rsize').oninput=$('#rlead').oninput=update;$('#rreset').onclick=()=>{$('#rsize').value=19;$('#rlead').value=1.97;update()};update()
  };
  const target=item.i<0?null:parts[item.i];
  if(target){
   target.classList.add('located');
   if(p.get('q')){
    let q=p.get('q').trim(),walk=document.createTreeWalker(target,NodeFilter.SHOW_TEXT),list=[],w;
    while(w=walk.nextNode())if(!w.parentElement.closest('svg,math,button.glyph')&&find(q,w.data)>=0)list.push(w);
    for(let w of list){let fragment=document.createElement('template');fragment.innerHTML=highlight(w.data,q);w.replaceWith(fragment.content)}
   }
   const scroll=()=>{let off=$('.readtools').offsetHeight+$('#top').offsetHeight+21;window.scrollTo({top:target.getBoundingClientRect().top+scrollY-off,behavior:'instant'});here()};
   if(L.returning())here();else{scroll();let now=scrollY;onceReady(()=>{if(Math.abs(scrollY-now)<120)scroll();from=was=scrollY})}
  }else here();
  onceReady(()=>{if(from===null)from=was=scrollY})
 }

 // A reference links to each argument that uses it. One item may serve more than one section.
 function filters(array,params,{name,options:opts=[],by,query,view,content,counter='项',limit=25,customHTML='',placeholder='输入检索词',empty}){
  let search=params.get('q')||'',page=Math.max(1,Math.floor(Number(params.get('page'))||1));
  let settings=Object.fromEntries(opts.map(([k])=>[k,params.get(k)||'']));
  $('#filterhost').innerHTML=`<div class="filters"><label class="searchline">${icon('search',18)}<input aria-label="${h(placeholder)}" maxlength="160" id="query" type="search" placeholder="${h(placeholder)}" value="${h(search)}"></label>${opts.map(([k,label,list])=>`<select aria-label="${h(label)}" id="fil-${k}">${options([['',label],...list],settings[k])}</select>`).join('')}<button class="hintlink" id="resetfilter">清除</button></div>
   ${customHTML}<div class="row result-count"><span class="smalltext" aria-live="polite"></span><span class="micro"></span></div><div class="items"></div><div class="list-page"></div>`;
  let q=$('#query');
  function run(reset=true){
   if(reset)page=1;let txt=q.value.trim();for(let [k]of opts)settings[k]=$('#fil-'+k).value;
   let normed=norm(txt);
   let found=array.filter(x=>by(x,settings)&&(!txt||query(x,normed)));
   if(view==='index'&&txt)found.sort((a,b)=>(norm(b[1])===normed)-(norm(a[1])===normed));
   let pages=Math.ceil(found.length/limit);page=clamp(page,1,Math.max(1,pages));
   $('.result-count .smalltext').textContent='共 '+found.length+' '+counter;
   $('.result-count .micro').textContent=pages>1?page+' / '+pages:'';
   $('.items').innerHTML=found.slice((page-1)*limit,page*limit).map(x=>content(x,txt,settings)).join('')||(empty?.(txt,settings)||'<div class="empty">没有相符项目。请换个词，或清除筛选条件。</div>');
   $('.list-page').innerHTML=pages>1?`<button class="btn small" id="prevres" ${page<=1?'disabled':''}>${icon('back',14)} 上一页</button><select id="gopage" aria-label="切换结果页">${options(Array.from({length:pages},(_,i)=>[i+1,(i+1)+' / '+pages]),page)}</select><button class="btn small" id="nextres" ${page===pages?'disabled':''}>下一页 ${icon('next',14)}</button>`:'';
   if(pages>1){
    let jump=v=>{page=+v;run(false);$('#filterhost').scrollIntoView({block:'start'})};
    $('#prevres').onclick=()=>jump(page-1);$('#nextres').onclick=()=>jump(page+1);$('#gopage').onchange=e=>jump(e.target.value)
   }
   L.replace(url(view,{...settings,q:txt,page:page>1?page:''}))
  }
  q.oninput=()=>run();$$('#filterhost .filters select').forEach(el=>el.onchange=()=>run());
  $('#resetfilter').onclick=()=>{q.value='';$$('#filterhost .filters select').forEach(el=>el.value='');run()};
  run(false);
  return {run,clear:()=>$('#resetfilter').click()}
 }
 const pathId=id=>id==='last'?'apZ':id;
 const chlist=()=>U.map(u=>[u.id,safeLabel(u)]);
 function refs({p}){
  const num=p.get('num');if(num){let found=B.refs.find(a=>a[0]===num);if(found)p.set('q',found[3].slice(0,46))}
  paint(`<div class="wrap subpage">${readingTab('refs')}${heading('书末文献','分章参考文献',B.refs.length+' 种文献，'+B.refs.reduce((s,x)=>s+x[6].length,0)+' 处章节对应。点击节号可回到书中。',pdf(B.at.bibliography,'查原书文献'))}<div id="filterhost"></div></div>`);
  let chapters=new Set(B.refs.flatMap(t=>t[6].map(([id])=>links.get(pathId(id))?.u.id)));
  filters(B.refs,p,{options:[['ch','全书各章',chlist().filter(([id])=>chapters.has(id))]],by:(x,s)=>!s.ch||x[6].some(([id])=>links.get(pathId(id))?.u.id===s.ch),query:(x,q)=>find(q,norm(x.slice(0,6).join(' ')+x[6].map(m=>m.slice(1).join(' ')).join(' ')))>=0,view:'refs',counter:'种文献',placeholder:'查作者、书名或篇名',limit:20,content:([n,who,year,title,pub,src,points,page],q,f)=>{
   let target=/^https?:\/\//u.test(src)?`<a class="hintlink" href="${h(src)}" target="_blank" rel="noopener noreferrer">文献原址 ${icon('diag',14)}</a>`:'';
   return `<article class="bibliog"><span class="bibno">${pad(n,3)}</span><div><p class="citewho">${highlight(who,q)}　${highlight(year,q)}</p><h3>${highlight(title,q)}</h3><p class="citejournal">${highlight(pub,q)}</p>
   <div class="cited">${points.filter(([id])=>!f.ch||links.get(pathId(id))?.u.id===f.ch).map(([id,no,heading,why])=>`<a href="#read/${pathId(id)}"><b>${h(no||heading)}</b> ${h(why||heading)}</a>`).join('')}</div></div><div class="citeside">${target}${pdf(page)}</div></article>`
  }})
 }
 function bookIndex({p}){
  const items=R.concordance,types=uniq(items.map(t=>t[0]));
  paint(`<div class="wrap subpage">${readingTab('index')}${heading('查阅与回读','全书索引','页码沿用印本。展开“全部页码”可查未列入纸本的其他位置。',pdf(B.at.index,'看纸本索引'))}<div id="filterhost"></div></div>`);
  const renderPage=(i,w)=>pdf(i,B.labels[i-1],'idx-page');
  filters(items,p,{options:[['type','所有类别',types]],by:(x,s)=>!s.type||x[0]===s.type,query:(x,q)=>find(q,norm(x[1]))>=0,view:'index',counter:'个索引项',placeholder:'字素、概念、用语',limit:34,
   content:([type,key,hits,all,note],q)=>{
    let to=cn&&type==='词典'?'#lex/'+note:cn&&type==='格式'?'#lex/'+note:jumpPage(hits[0],key);
    return `<article class="idx-row"><div><span class="tag">${type}</span></div><div><b>${highlight(key,q)}</b>
    ${note&&!/^[PE]\d+$/u.test(note)?'<p class="smalltext">'+h(note)+'</p>':''}</div>
    <div class="idx-numbers"><div class="actions tight">${hits.map(x=>renderPage(x,key)).join('')}</div>
    ${all.length>hits.length?`<details><summary>全部 ${all.length} 页</summary><div class="actions tight">${all.map(j=>renderPage(j,key)).join('')}</div></details>`:''}</div>
    <div>${to?`<a class="hintlink" href="${h(to)}">${cn&&['词典','格式'].includes(type)?'查词':'回读'} ${icon('right',15)}</a>`:''}</div></article>`
   }})
 }
 function gallery({p}){
  let used=new Set(figures.map(x=>x.u.id));
  paint(`<div class="wrap subpage">${readingTab('figures')}${heading('全书图表','图表目录',Object.keys(B.fig).length+' 幅图，'+B.tables+' 张表。点击放大，或从图题回读原章。',pdf(A.plates,'查图表页码'))}${cn?'<a href="#solid" class="folio-inlet">凝实　<span>七幅原图与交互总图</span>　→</a>':''}<div id="filterhost"></div></div>`);
  filters(figures,p,{options:[['type','图与表',[['fig','插图'],['tab','表格']]],['ch','全部章节',chlist().filter(([id])=>used.has(id))]],by:(x,s)=>(!s.type||x.kind===s.type)&&(!s.ch||x.u.id===s.ch),query:(x,q)=>find(q,norm(caption(x.id)+x.text))>=0,view:'figures',counter:'项',placeholder:'图题、图号、表内用语',limit:12,content:x=>{
   let f=x.kind==='fig',z=x.u.body[x.i];
   return `<article class="gallery-row">
    <button data-plate="${x.id}" class="gallery-thumb ${f?'':'tpreview'}" aria-label="放大${h(caption(x.id))}">${f?imageHTML(x.id):`<span>${z[4].slice(0,4).map(r=>`<span>${r.slice(0,4).map(w=>'<i>'+h(plain(w).slice(0,7))+'</i>').join('')}</span>`).join('')}</span>`}${icon('move',15)}</button>
    <div><a href="#read/${x.id}"><h3>${inline(caption(x.id),false,false)}</h3></a>
    <p>${f?inline(B.fig[x.id][2]):h(x.u.name)+'　'+(z[4].length-1)+' 行，'+z[4][0].length+' 列'}</p>
    <div class="actions"><button class="hintlink" data-plate="${x.id}">放大 ${icon('move',15)}</button><a class="textlink" href="#read/${x.id}">回读 ${icon('right',15)}</a>${pdf(x.page)}${markBtn('#read/'+x.id,caption(x.id),x.section,'图表')}</div></div>
   </article>`
  }})
 }
 document.addEventListener('click',e=>{
  let el=e.target.closest('[data-plate],[data-glyph]');if(!el)return;
  if(el.hasAttribute('data-plate'))expandFigure(el.dataset.plate);else quickglyph(el.dataset.glyph)
 });
 Object.assign(L,{filters,table,expandFigure,imageHTML,caption,readingTab});
 add('book','全书目录',book);add('read','阅读',read);add('refs','分章参考文献',refs);add('index','索引',bookIndex);add('figures','图表目录',gallery)
})(Lab);