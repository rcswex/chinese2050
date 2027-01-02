'use strict';
((L)=>{
 const {sign,B,R,root,main,$,$$,h,icon,ib,pdf,url,hash,heading,markBtn,add,setTitle,teardown,onceReady,paint,get,set,modal,close,on,copy,linkHere,navTo,say,norm,uniq,clamp,options,pad,sibling,inline,find,highlight,links,jumpPage,glyph,pill,lex,filters,replace}=L;
 const D=FutureLexiconData,F=FutureChinese,M=AtlasData,words=D.entries,inventory=D.inventory;
 const keys=['entries','patterns','proposals','inventory'],labels=['词目','构式','用例与辨析','字表'],titles=['小词典','构式','扩展语例','字表'];
 const pyNorm=t=>norm(t).normalize('NFD').replace(/u\u0308/g,'v').replace(/\p{M}/gu,'').replace(/['·-]/g,'');
 const GMap=new Map(inventory.map((v,i)=>[v.head,'G'+pad(i+1,3)]));
 const bookPage=new Map(R.concordance.filter(a=>['词典','格式'].includes(a[0])).map(t=>[t[4],t[2][0]]));
 const exact=new Map(words.map(e=>[e.head,e]));
 const reverse=new Map(D.lookup.map(t=>[norm(t.key),t]));
 const H=new Map;
 const rows=keys.map((k,i)=>D[k].map((source,j)=>{
  const o={...source},key=o.id||GMap.get(o.head),w=o.head||o.form;
  const caption=k==='inventory'?o.arc+' · '+o.group+(o.arc==='原域'?'':'域'):o.domain||o.category;
  const summary=o.gloss||o.constraint||caption;
  let item={k,i,j,key,o,w,caption,summary,alpha:pyNorm(o.pinyin||'').slice(0,1).toUpperCase(),q:norm(w),
   search:norm(Object.values(o).filter(t=>typeof t==='string').join(' ')),py:pyNorm(o.pinyin||'')};
  H.set(key,item);return item
 }));
 const alphabet=uniq(rows[0].map(t=>t.alpha)).filter(k=>/[A-Z]/.test(k)).sort();
 const knownForms=new Set(F.catalog().lexemes.map(x=>x.id));
 function lookup(w){
  let a=reverse.get(norm(w));
  if(!a)return [];
  return uniq(keys.flatMap(k=>a[k].map(v=>k==='inventory'?GMap.get(v):v))).map(x=>H.get(x)).filter(Boolean)
 }
 function byWord(t){return exact.get(t)?.id||lookup(t)[0]?.key||GMap.get(t)}
 const refFor=w=>byWord(w)?'#lex/'+byWord(w):url('lex',{q:w});
 const phon=t=>t?`<span class="pinyin" lang="zh-Latn">${h(t)}</span>`:'';
 const chspan=t=>`<a href="${h(refFor(t))}" class="chip">${h(t)}</a>`;
 const tabStrip=t=>`<div class="lex-links">${[['lex','词典与用例'],['examples','例句库'],['machine','协作文言']].map(([a,b])=>pill('#'+a,b,t===a)).join('')}</div>`;
 const jump=(s,label='原文')=>`<a class="hintlink" href="${h(s)}">${h(label)} ${icon('right',14)}</a>`;
 function shortNote(x,compact=false){
  const {k,i,o,w,key,summary,caption}=x;
  if(k==='inventory')return (o.core?'弧核　':'')+caption;
  if(k==='patterns')return [caption,o.example1,o.example2].join('　');
  return summary
 }
 function glossary(s){return String(s||'').split(/(?<=[。！？])(?=[②-⑨])/u).filter(Boolean).map(t=>`<p>${inline(t,false,false)}</p>`).join('')}
 function wordCard(x,preview=false){
  const {k,caption,w,key,o,i,summary}=x,pg=bookPage.get(key),g=k==='inventory',p=k==='patterns';
  let note=g?(o.core?'在这条弧的母序中占一个核位。':o.arc==='原域'?'按原域列入四百项字表。':'归入【'+o.group+'】一组，不能另占一个弧核。'):p?o.constraint:o.gloss;
  let usage=p?[o.example1,o.example2]:o.usage?o.usage.split('／'):[];
  let same=lookup(w).filter(v=>v.key!==key);
  let rows=R.notes.filter(a=>find(norm(w),norm(a[1]))>=0), ai=R.coop[key];
  let source=R.concordance.find(a=>a[0]===(g?'字素':'主题')&&a[1]===w);
  let link=source?jumpPage(source[2][0],w):'';
  let other=uniq((o.see||'').split(/[、，；;|/]/u).map(t=>t.trim()).filter(Boolean));
  const tokens=uniq(Array.from(w)).filter(c=>GMap.has(c));
  const subp=ai?`<a class="chip machine-pin" href="${h(url('machine',{q:w}))}">协作文言用法</a>`:'';
  let joins=rows.length?jump(url('examples',{q:w}),'例句库 · '+rows.length+' 组'):'';
  const grammar=knownForms.has(w)?jump(url('compose',{include:w}),'带入试写'):'';
  let extra='';
  if(g){let family=inventory.filter(v=>v.group===o.group&&v.head!==o.head);extra=`<h4>同组字</h4><div class="actions tight glyph-row">${family.map(c=>`<a href="#lex/${GMap.get(c.head)}" title="${h(c.pinyin)}">${glyph(c.head,false)}</a>`).join('')}</div>`}
  return `<div class="lex-head">
    <div class="row"><div class="lex-flags"><span>${labels[i]}</span><i></i>${h(caption)} ${o.core?'弧核':''}</div>
     <div class="actions tight">${markBtn('#lex/'+key,w,shortNote(x),labels[i])}${ib('clip','复制本条','data-copy="'+h([w,o.pinyin,caption,note,...usage,o.note].filter(Boolean).join('\n'))+'"',17)}${preview?'':ib('link','复制本条链接','id="copyentry"',17)}</div>
    </div>
    <h2 class="${w.length>9?'long':''}">${k==='entries'&&R.marks[w]?sign(R.marks[w]):''}${g?glyph(w,false):h(w)}</h2>
    <div class="lex-labels">${phon(o.pinyin)}${o.stage?`<span class="tag" title="${h(D.legend.stage[o.stage])}">${o.stage}</span>`:''}
    ${o.pos?`<span class="tag">${h(D.legend.pos[o.pos]||o.pos)}</span>`:''}${o.kind?`<span class="tag">${h(o.kind)}</span>`:''}${subp}</div>
   </div>
   <div class="lex-def">${glossary(note)}</div>
   ${usage.length?`<div class="lex-usage">${usage.map(u=>`<p>${inline(u,false,false)}</p>`).join('')}</div>`:''}
   ${o.note?`<div class="lex-def">${glossary(o.note)}</div>`:''}
   ${preview?`<a href="#lex/${key}" class="textlink">打开完整词条 ${icon('right',16)}</a>`:
    `<div class="entry-jumps actions">${pg?pdf(pg,'书页 '+B.labels[pg-1]):''} ${link?jump(link,'读原文'):''} ${joins} ${L.compareURL?.(w)?jump(L.compareURL(w),'词义对照'):''} ${grammar}
     ${M.items.some(a=>a[0]===w)?jump(url('atlas',{q:w}),'语脉图'):''}${g?jump(sibling+url('units',{q:w}),'在字阵中查看'):''}
    </div>
    ${other.length?`<h4>参见</h4><div class="actions tight">${other.map(chspan).join('')}</div>`:''}
    ${extra}
    ${!g&&tokens.length>0&&tokens.length<7?`<div class="components"><span>字表中可查</span>${tokens.map(c=>`<a title="查字表" href="#lex/${GMap.get(c)}">${glyph(c,false)}</a>`).join('')}</div>`:''}
    ${same.length?`<section class="same"><h4>同形与相关用例 <small class="mono">${same.length}</small></h4>${same.map(v=>`<a href="#lex/${v.key}"><span>${labels[v.i]}　${h(v.o.category||v.caption)}</span><p>${h(v.o.usage||v.o.example1||v.summary)}</p>${icon('next',15)}</a>`).join('')}</section>`:''}
    ${o.stage?`<p class="wordlegend">${o.stage}　${h(D.legend.stage[o.stage])}</p>`:''}`}`
 }
 function info(){
  modal('查词说明',`<div class="manual">
   <h3>一个词，四个入口</h3><p>词目与构式对应附录 A。用例与辨析另收 ${D.proposals.length.toLocaleString('en-US')} 项，保留同形异义和具体语境。字表列 ${inventory.length} 个登记单位，供核对双弧和原域。几个数各有分母。</p>
   <p>输入“闷骚骚的”，能反查词目、构式和详例。输入拼音可不标调，用 v 代 ü。只记得一句话里的几个字，也可直接查。切换到例句库可按例号检索。</p>
   <h3>词目标记</h3>${Object.entries(D.legend.stage).map(([k,v])=>`<p><span class="tag">${k}</span>　${h(v)}</p>`).join('')}
   <p>字表只列构成分析的候选项。同形的字在具体句中是否起这项作用，仍需看替换和使用条件。“现代标准域”为完整词域名，其末两字不作“准域”检出。</p>
   <a class="textlink" href="#read/apA">读收词与标音 ${icon('right')}</a></div>`)
 }
 function dictionary({args,p}){
  let initial=H.get(args[0]),kind=initial?.i??Math.max(0,keys.indexOf(p.get('kind'))),q=(p.get('q')||'').slice(0,160);
  let category=p.get('domain')||'',stage=p.get('stage')||'',alpha=p.get('letter')||'',selected=initial?.key||(!q&&!category&&!stage&&!alpha&&kind===0?'E678':'');
  let page=0,amount=30,list=[],sets=[],m=matchMedia('(max-width:760px)');
  paint(`<div class="wrap subpage lexical">
   <div class="row wordtop"><h1>2050 年中文小词典</h1>${tabStrip('lex')}</div>
   <div class="lex-controls"><label class="searchline">${icon('search',20)}<input id="term" type="search" maxlength="160" aria-label="查词目、拼音、构式或语例" placeholder="词目、拼音、构式，或例句里的几个字" value="${h(q)}" autocomplete="off" spellcheck="false"></label>
    <button class="btn" id="lucky">${icon('dice',17)}翻一条</button>${ib('info','查词说明','id="wordinfo"')}</div>
   <div class="wordtab" role="group" aria-label="选取查阅范围"></div>
   <div class="word-tools">
    <div class="actions"><select id="category" aria-label="用域或分组"></select><select id="stage" aria-label="词目性质"></select><button class="hintlink" id="wordreset">清除</button></div>
    <div class="word-alpha scroller" aria-label="按拼音首字母"></div></div>
   <section class="word-layout"><div class="word-side">
    <div class="row match-top"><span id="matched" aria-live="polite"></span><div class="actions tight"><span class="micro" id="lpage"></span>${ib('back','上一页','id="lprev"',16)}${ib('next','下一页','id="lnext"',16)}</div></div>
    <div class="word-results scroller" aria-label="结果列表"></div></div>
    <article id="leaf" aria-label="释义"></article>
   </section>
  </div>`);
  const input=$('#term'),box=$('#leaf'),res=$('.word-results'),ca=$('#category'),st=$('#stage'),abc=$('.word-alpha');
  function matches(list,s){
   let needle=norm(s),plain=pyNorm(s),py=/^[a-z]+$/i.test(plain);if(!needle)return list;
   let one=reverse.get(needle),key=one?new Set(one[list[0].k]):new Set();
   let ranked=[];
   for(const x of list){
    let rank=x.q===needle?0:key.has(x.key)||x.i===3&&key.has(x.w)?1:py&&x.py===plain?2:x.q.startsWith(needle)?3:find(needle,x.q)>=0?4:py&&x.py.startsWith(plain)?5:find(needle,x.search)>=0?6:9;
    if(rank<9)ranked.push([x,rank])
   }
   ranked.sort((a,b)=>a[1]-b[1]);return ranked.map(v=>v[0])
  }
  function menus(){
   $('.wordtab').innerHTML=labels.map((v,i)=>`<button class="word-tab" data-set="${i}" aria-pressed="${i===kind}">${v}<small>${sets[i].length}</small></button>`).join('');
   $$('[data-set]').forEach(el=>el.onclick=()=>{kind=Number(el.dataset.set);category=stage=alpha=selected='';update(false)});
   const groups=uniq(rows[kind].map(x=>x.caption));
   ca.innerHTML=options([['',kind===2||kind===3?'全部分组':'全部用域'],...groups],category);
   category=ca.value;
   st.hidden=kind!==0;st.innerHTML=options([['','全部性质'],...Object.entries(D.legend.stage).map(([k,v])=>[k,k+' · '+({拟:'推演',今:'当下',术:'术语',转:'转用'})[k]])],stage);stage=st.value;
   abc.hidden=kind!==0;abc.innerHTML=alphabet.map(t=>`<button aria-pressed="${alpha===t}" data-alpha="${t}">${t}</button>`).join('');
   $$('[data-alpha]').forEach(el=>el.onclick=()=>{alpha=alpha===el.dataset.alpha?'':el.dataset.alpha;selected='';update(false)})
  }
  function show(x,scroll){
   if(!x){
    box.innerHTML=`<div class="empty"><h3>没有相符的${labels[kind]}</h3><p>试试换一栏或省去筛选条件。</p><div class="actions">${sets.map((t,i)=>i!==kind&&t.length?`<button class="btn small" data-try="${i}">${labels[i]} ${t.length}</button>`:'').join('')}<button class="btn small" id="resetentry">重查</button></div></div>`;
    $('#resetentry').onclick=()=>$('#wordreset').click();$$('[data-try]').forEach(el=>el.onclick=()=>$('[data-set="'+el.dataset.try+'"]').click());selected=''
   }else{
    selected=x.key;
    box.innerHTML=wordCard(x)+`<button type="button" class="to-list hintlink">${icon('up',15)} 回到词目列表</button>`;setTitle(x.w+' · 小词典');
    $('.to-list',box).onclick=()=>$('.word-side').scrollIntoView({block:'start'});
    $('#copyentry').onclick=()=>linkHere('#lex/'+selected)
   }
   const attrs={kind:kind===0?'':keys[kind],q,domain:category,stage:kind===0?stage:'',letter:kind===0?alpha:''};
   replace(url('lex'+(selected?'/'+selected:''),attrs));
   res.querySelectorAll('[data-entry]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.entry===selected)));
   let now=$('[aria-pressed=true]',res);
   if(now){let offset=now.offsetTop-res.offsetTop;if(offset<res.scrollTop||offset+now.offsetHeight>res.scrollTop+res.clientHeight)res.scrollTop=Math.max(0,offset-res.clientHeight*.28)}
   if(scroll&&m.matches)box.scrollIntoView({block:'start'})
  }
  function display(){
   let total=list.length,pages=Math.max(1,Math.ceil(total/amount));page=clamp(page,0,pages-1);
   let shown=list.slice(page*amount,page*amount+amount);
   $('#matched').textContent=total+' 项';$('#lpage').textContent=(page+1)+' / '+pages;
   $('#lprev').disabled=page<=0;$('#lnext').disabled=page>=pages-1;
   res.innerHTML=shown.map(x=>`<button data-entry="${x.key}" aria-pressed="${x.key===selected}"><span><b>${highlight(x.w,q)}</b> ${phon(x.o.pinyin)}</span><small>${h(x.o.category||x.o.domain||x.o.arc)}</small></button>`).join('')||'<p class="smalltext">这一栏没有查到。</p>';
   res.scrollTop=0;$$('[data-entry]',res).forEach(el=>el.onclick=()=>show(H.get(el.dataset.entry),true));
   let x=shown.find(t=>t.key===selected)||shown[0];
   show(x,false)
  }
  function update(auto=false){
   q=input.value.trim();sets=rows.map(group=>matches(group,q));
   if(auto&&q){
    let order=sets.findIndex(g=>g.length&&g[0].q===norm(q));
    if(order===-1)order=keys.findIndex(k=>reverse.get(norm(q))?.[k].length);
    if(order===-1)order=sets.findIndex(g=>g.length);
    if(order>=0)kind=order
   }
   menus();
   list=sets[kind].filter(v=>(!category||v.caption===category)&&(kind!==0||(!stage||v.o.stage===stage)&&(!alpha||v.alpha===alpha)));
   let i=list.findIndex(x=>x.key===selected);
   page=Math.max(0,Math.floor(i/amount));display()
  }
  function change(k){if(!list.length)return;let i=list.findIndex(x=>x.key===selected),n=clamp(i+k,0,list.length-1);if(Math.floor(n/amount)!==page){page=Math.floor(n/amount);selected=list[n].key;display()}else show(list[n],false)}
  input.oninput=()=>{selected=category=alpha=stage='';update(true)};
  input.onkeydown=e=>{if(e.isComposing)return;if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();change(e.key==='ArrowDown'?1:-1)}if(e.key==='Enter'){input.blur();box.scrollIntoView({block:'start'})}};
  ca.onchange=()=>{category=ca.value;selected='';update(false)};
  st.onchange=()=>{stage=st.value;selected='';update(false)};
  $('#lprev').onclick=()=>{page--;display()};$('#lnext').onclick=()=>{page++;display()};
  $('#wordreset').onclick=()=>{selected=category=alpha=stage=input.value='';update(false);input.focus()};
  $('#lucky').onclick=()=>{if(!list.length)$('#wordreset').click();let j=list.findIndex(x=>x.key===selected);let i=(j+1+Math.floor(Math.random()*Math.max(1,list.length-1)))%list.length;selected=list[i].key;page=Math.floor(i/amount);display();if(m.matches)box.scrollIntoView({block:'start'})};
  $('#wordinfo').onclick=info;
  update(!initial&&!p.get('kind')&&!!q);
  if(m.matches&&initial&&!L.returning())onceReady(()=>box.scrollIntoView({block:'start'}))
 }
 const marked=/(^|　)(?:\^|\*{1,2})(?=\S)/gu;
 // An empty result still leads somewhere. Look in the dictionary, then in the whole text.
 function noExample(q,s){
  if(!q)return '';
  const word=byWord(q),narrowed=Object.values(s).some(Boolean);
  return `<div class="empty"><p>例句库里没有查到“${h(q)}”。</p><div class="actions">
   ${narrowed?`<a class="btn small" href="${h(url('examples',{q}))}">在全部例句里查</a>`:''}
   <a class="btn small" href="${h(word?'#lex/'+word:url('lex',{q}))}">${word?'看词典里的词条':'到词典查'}</a>
   <button class="btn small" data-fulltext="${h(q)}">在全书正文里查</button></div></div>`
 }
 function examples({p}){
  let ct=uniq(R.notes.map(t=>t[6])).sort((a,b)=>a.startsWith('ap')?1:b.startsWith('ap')?-1:a.localeCompare(b));
  paint(`<div class="wrap subpage lexical"><div class="row wordtop"><h1>例句库</h1>${tabStrip('examples')}</div>
   <p class="leadex">共 ${R.notes.length} 组。按印本例号、语句或说明检索，书中的编号例全部收入。引例较长的只录开头，成篇语例列题名，点“读上下文”可看全文。补例、续例、增例、新例和变例取自行文、对话和词典，另行编号。</p><p class="leadex">例句前的 ${sign('^')} 指2026年见于网友个别评论、文章或弹幕，${sign('*')} 指笔者构拟，把握较大，${sign('**')} 指把握较小。</p><div id="filterhost"></div></div>`);
  const types=[['例','书中编号单例'],['引例','书中引例'],['成篇语例','成篇语例'],['补例','补例'],['续例','续例'],['增例','增例'],['新例','新例'],['变例','变例']];
  let range={};
  filters(R.notes,p,{view:'examples',options:[['ch','全部章节',ct.map(id=>[id,links.get(id).u.label+'　'+links.get(id).u.name])],['kind','全部例句',types]],placeholder:'如“例 4.20”“接域”“脚远”',limit:16,
   counter:'组',by:([num,x,n,pg,ps,id,ch,type],s)=>(!s.ch||s.ch===ch)&&(!s.kind||(type||num.split('例')[0]+'例')===s.kind),
   query:(t,q)=>/^(?:[补续增新变]?例)?[\dabz]+\.\d+$/i.test(q)?norm(t[0])===q||norm(t[0])==='例'+q:find(q,norm(t[0]+t[1].replace(marked,'$1')+t[2]))>-1,
   empty:(q,s)=>noExample(q,s),
   content:([num,x,n,pg,ps,id,ch,type,twins],q)=>{
    const lines=x.split('　').map(t=>{const m=t.match(/^(\^|\*{1,2})/);return m?sign(m[0])+highlight(t.slice(m[0].length),q):highlight(t,q)}),bare=x.replace(marked,'$1'),entry=id.startsWith('wE');
    const anchor=entry?'#lex/'+id.slice(1):id.includes('~')?url('read/'+id,{q:bare.split('　')[0].trim().slice(0,54)}):'#read/'+id;
    return `<article class="example-row"><div class="ex-meta"><span>${highlight(num,q)}</span>${markBtn(url('examples',{q:num}),num,x,'例句')}</div><div>
     <blockquote${type?' class="passage"':''}>${lines.join('<br>')}</blockquote>
     <p>${highlight(n,q)}</p>${twins.length?`<p class="twins">同一句又见 ${twins.map(t=>`<a href="${h(url('examples',{q:t}))}">${h(t)}</a>`).join('、')}</p>`:''}<div class="actions">${jump(anchor,entry?'读词条':'读上下文')}${pdf(Number(ps.split('—')[0]),'书页 '+pg)}
     <button class="hintlink" data-copy="${h(x)}">${icon('clip',15)} 复制</button>
     <button class="hintlink" data-read-words="${h(x)}">句中查词</button></div>
     </div></article>`
   }});
  on(main,'click',e=>{const whole=e.target.closest('[data-fulltext]');if(whole){L.search(whole.dataset.fulltext);return}let btn=e.target.closest('[data-read-words]');if(!btn)return;let t=btn.dataset.readWords;let matches=words.filter(w=>find(w.head,t)>=0).sort((a,b)=>b.head.length-a.head.length);
    let units=inventory.filter(a=>t.includes(a.head));
    modal('这句话可以查什么',`<div class="manual"><blockquote>${h(t)}</blockquote>
     ${matches.length?`<h3>词目</h3><div class="actions tight">${matches.map(v=>chspan(v.head)).join('')}</div>`:''}
     ${units.length?`<h3>字表</h3><div class="actions tight">${units.map(v=>`<a href="#lex/${GMap.get(v.head)}">${glyph(v.head,false)}</a>`).join('')}</div>`:''}
     <p class="smalltext">按字面列出可能重叠的候选项。一个字在这一句中是否单独起作用，需要对照上下文。</p>
     <a class="textlink" href="${h(url('lex',{q:t.slice(0,18)}))}">查整句或片段 ${icon('right',16)}</a></div>`)
  })
 }

 function atlas({p}){
   const pts=M.items;
   paint(`<section class="wrap atlas-page"><header class="row"><div><h1>2050 年中文语脉图</h1>
   <p class="smalltext">代前言　·　选取图上的字词，可查释义与原章。</p></div>
   <div class="actions">${pdf(5,'读印本双页')}<a href="#lex" class="btn small">小词典 ${icon('right',15)}</a></div></header>
   <div class="atlas-layout"><div class="atlas-main">
    <div class="atlas-tools"><div class="tabs">${[['all','双页'],['cloud','词云'],['wheel','字素圆盘']].map(([key,text])=>`<button data-view="${key}" aria-pressed="false" class="tab">${text}</button>`).join('')}</div>
     <div class="actions tight">${ib('minus','缩小','id="less"')}<button id="level" class="micro" title="全图"></button>${ib('plus','放大','id="more"')}${ib('move','专注查看','id="widen"')}</div>
    </div>
    <div class="atlas-stage" tabindex="0" aria-label="可平移的语脉图，方向键移动，加号与减号缩放">
     <div class="artfield">${M.art}<div class="ring"></div></div><span class="hovering" hidden></span>
    </div>
    <div class="atlaslegend"><span>拖动移图　·　双击放大　·　双指缩放</span><button class="hintlink" id="random-point">${icon('dice',15)} 遇见一词</button></div>
    </div><div class="atlas-side">
      <div class="legend-search"><label class="searchline">${icon('search',18)}<input maxlength="60" type="search" id="atlas-q" aria-label="图中定位" placeholder="在图中找字或词" autocomplete="off"></label>
       <div class="map-found scroller" hidden></div></div>
      <div class="map-card"></div></div></div>
    </section>`);
   const canvas=$('.atlas-stage'),art=$('.artfield'),svg=$('svg',art),ring=$('.ring'),hover=$('.hovering'),card=$('.map-card'),
    svNodes=$$('text[data-n]',svg),query=$('#atlas-q'),found=$('.map-found'),layout=$('.atlas-page');
   let x=0,y=0,scale=1,min=1,max=42,sw=1,sh=1,selected=-1,view=innerWidth<1000?'cloud':'all',pinch=null;
   let start=null,pointers=new Map,move=false;
   function render(){
    x=sw>=370*scale?(sw-370*scale)/2:clamp(x,sw-370*scale,0);
    y=sh>=260*scale?(sh-260*scale)/2:clamp(y,sh-260*scale,0);
    art.style.transform='translate('+x+'px,'+y+'px) scale('+scale/min+')';
    let c=scale/min;
    $('#level').textContent=Math.round(c*100)+'%';
    $('#more').disabled=scale>=max-.01;$('#less').disabled=c<1.01;
    $$('[data-view]',layout).forEach(el=>el.setAttribute('aria-pressed',String(view===el.dataset.view)));
    if(selected>=0){
     let q=pts[selected],width=Math.max(q[6]*1.55,svNodes[selected].getComputedTextLength()+q[6]*.58);
     ring.style.cssText='width:'+width*min+'px;height:'+(q[6]*1.42*min)+'px;left:'+(q[4]*min)+'px;top:'+(q[5]*min)+'px;outline-width:'+Math.max(.45,1.3/c)+'px'
    }else ring.hidden=true
   }
   const zoom=(s,a=sw/2,b=sh/2)=>{let ratio=clamp(s,min,max)/scale;x=a+(x-a)*ratio;y=b+(y-b)*ratio;scale*=ratio;view='';render()};
   const center=(a,b,s)=>{scale=clamp(s,min,max);x=sw*.5-scale*a;y=sh*.5-scale*b;render()};
   function fit(mode){
    view=mode;
    if(mode==='cloud')center(94,116,Math.min(sw/178,sh/203));
    else if(mode==='wheel')center(272,116,Math.min(sw/186,sh/201));
    else center(185,130,min)
   }
   function resize(){
    let cx=(sw/2-x)/scale,cy=(sh/2-y)/scale,old=scale/min;
    sw=canvas.clientWidth;sh=canvas.clientHeight;min=Math.min(sw/370,sh/260);max=Math.max(min*10,20);
    art.style.width=370*min+'px';art.style.height=260*min+'px';
    if(view)fit(view);else center(cx,cy,min*old)
   }
   const ro=new ResizeObserver(resize);ro.observe(canvas);teardown(()=>ro.disconnect());
   function select(n,focus=true){
    if(!pts[n]||pts[n][2]==='label')return;
    let [t,to,kind,group,m,b,em]=pts[n],xid=to.startsWith('w')?to.slice(1):null;
    if(selected>=0)svNodes[selected].classList.remove('chosen');
    selected=n;svNodes[n].classList.add('chosen');ring.hidden=false;
    let x1=H.get(xid||GMap.get(t)||byWord(t)),loc=links.get(to);
    let site=x1?wordCard(x1,true):`<div class="map-simple"><h2>${h(t)}</h2>
     <p>${h(loc?.u.name||group||'入框字素')}</p></div>`;
    let tk=group||({entry:'词云',usage:'语例',key:'字素',hub:'域',branch:'语脉',inventory:'字表',junction:'联结',supplement:'补充字素',ruby:'读音'})[kind];
    let more=loc?jump('#read/'+to,loc.u.label+'　'+(loc.section||loc.u.name)):(!x1?jump(url('index',{q:t}),'查索引'):'');
    const entry=kind==='usage'?F.palette.atlasChoice(t):null;
    if(entry)more+=`<a href="${h(url('compose',entry))}" class="btn fill small" data-trial="${h(entry.scene)}">用这句试写 ${icon('right',15)}</a>`;
    let mapped=pts.map((a,j)=>a[0]===t&&j!==n?j:-1).filter(i=>i>=0);
    card.innerHTML=`<p class="atlas-context"><span>${h(tk||'')}</span> ${m<185?'左页':'右页'}</p>${site}
     <div class="map-more">${more}
      ${kind==='inventory'&&x1?.k!=='inventory'?jump('#lex/'+GMap.get(t),'查看四百字表'):''}
      ${mapped.map(j=>`<button class="hintlink" data-point="${j}">同形 · ${h(pts[j][3]||pts[j][0])} ${icon('right',14)}</button>`).join('')}
     </div>`;
    found.hidden=true;
    if(focus){view='';center(m,b,Math.max(min*1.22,Math.min(34/em,sw/Math.max(1,(t.length+1)*em),min*6.8)))}else render();
    replace(url('atlas',{i:n}));
    if(matchMedia('(max-width:760px)').matches&&!layout.classList.contains('widescreen')){$('.legend-search').classList.remove('expand')}
   }
   function locate(t){
    let v=norm(t);
    const matches=pts.map((a,i)=>[i,norm(a[0]),a[3]]).filter(([i,k,group])=>pts[i][2]!=='label'&&(find(v,k)>=0||find(v,group)>=0)).sort((a,b)=>(a[1]===v?0:1)-(b[1]===v?0:1));
    return matches.map(a=>a[0])
   }
   let hits=[];
   function suggest(){
    let v=query.value.trim();
    hits=locate(v);
    found.hidden=false;
    let ids=v?hits.slice(0,80):['预活','舒嫩','回纸','软看','域','漂亮','梦','傻','手','准域'].map(t=>locate(t)[0]).filter(i=>i>=0);
    found.innerHTML=`<div class="smalltext">${v?(hits.length+' 处'+(hits.length>ids.length?'，先列前 '+ids.length+' 处':'')):'试着找一找'}</div>`+ids.map((i)=>`<button data-point="${i}"><b>${highlight(pts[i][0],v)}</b><small>${h(pts[i][3]||(pts[i][4]<185?'词云':'右页'))}</small></button>`).join('')+(!hits.length?`<a class="textlink" href="${h(refFor(v))}">到词典查 ${icon('right',15)}</a>`:'')
   }
   query.oninput=suggest;query.onfocus=suggest;query.onclick=suggest;
   query.onkeydown=e=>{if(e.isComposing)return;if(e.key==='Enter'){let i=$('[data-point]',found);if(i)i.click()}if(e.key==='Escape'){found.hidden=true;query.blur()}};
   on(document,'click',e=>{if(!e.target.closest('.legend-search'))found.hidden=true});
   on(main,'click',e=>{let el=e.target.closest('[data-point]');if(el){select(+el.dataset.point);query.value=pts[+el.dataset.point][0];query.blur()}});
   svNodes.forEach((el,i)=>{if(pts[i][2]!=='label')el.classList.add('live')});
   const pt=e=>{let r=canvas.getBoundingClientRect();return [e.clientX-r.left-1,e.clientY-r.top-1]};
   function proximity(a,b){
    let dx=(a-x)/scale,dy=(b-y)/scale,near=-1,d=Infinity;
    pts.forEach(([w,to,k,g,c,f,em],i)=>{if(k==='label')return;let dh=Math.max(.4,Math.abs(c-dx)-(w.length-1)*em*.47),dist=Math.hypot(dh,(f-dy)*1.2);if(dist<d&&dist<Math.max(6/scale,.86*em)){d=dist;near=i}});return near
   }
   function identify(e,xy){let el=document.elementFromPoint(e.clientX,e.clientY)?.closest('text[data-n]');return el&&svg.contains(el)?+el.dataset.n:proximity(...xy)}
   canvas.onpointerdown=e=>{
    if(e.button>0)return;let a=pt(e);pointers.set(e.pointerId,a);hover.hidden=true;
    canvas.setPointerCapture(e.pointerId);move=false;
    if(pointers.size===1)start=[...a,x,y,identify(e,a)];
    if(pointers.size===2){let [[p1,p2],[q1,q2]]=[...pointers.values()];pinch=[Math.hypot(q1-p1,q2-p2)||1,scale,((p1+q1)/2-x)/scale,((p2+q2)/2-y)/scale];start=null}
   };
   canvas.onpointermove=e=>{
    let a=pt(e);
    if(!pointers.has(e.pointerId)){
     if(e.pointerType==='touch')return;
     let i=identify(e,a);
     if(i>=0&&pts[i][2]!=='label'){
      hover.hidden=false;hover.textContent=pts[i][0];hover.style.left=clamp(a[0]+14,4,sw-hover.offsetWidth-4)+'px';hover.style.top=clamp(a[1]-40,3,sh-40)+'px';canvas.classList.add('hot')
     }else{hover.hidden=true;canvas.classList.remove('hot')}
     return
    }
    pointers.set(e.pointerId,a);
    if(pinch&&pointers.size===2){
     let [[p1,p2],[q1,q2]]=[...pointers.values()];scale=clamp(Math.hypot(q1-p1,q2-p2)*pinch[1]/pinch[0],min,max);
     x=(p1+q1)/2-scale*pinch[2];y=(p2+q2)/2-scale*pinch[3];view='';render();move=true;return
    }
    if(!start)return;let dx=a[0]-start[0],dy=a[1]-start[1];
    if(Math.hypot(dx,dy)>4){move=true;view='';x=start[2]+dx;y=start[3]+dy;render()}
   };
   canvas.onpointerup=e=>{if(start&&!move&&start[4]>=0){select(start[4],false);if(scale*pts[start[4]][6]<11){let [,,k,g,c,f,em]=pts[start[4]];view='';center(c,f,Math.min(16/em,max))}}pointers.delete(e.pointerId);start=pinch=null};
   canvas.onlostpointercapture=canvas.onpointercancel=e=>{pointers.delete(e.pointerId);start=pinch=null};
   canvas.onpointerleave=()=>hover.hidden=true;
   on(canvas,'wheel',e=>{if(e.ctrlKey||e.metaKey||layout.classList.contains('widescreen')){e.preventDefault();zoom(scale*Math.exp(-e.deltaY/460),...pt(e))}},{passive:false});
   canvas.ondblclick=e=>zoom(scale*1.7,...pt(e));
   canvas.onkeydown=e=>{
    if('+-=0'.includes(e.key)){e.preventDefault();if(e.key==='0')fit('all');else zoom(scale*(e.key==='-'?.75:1.333));return}
    let k={ArrowUp:[0,42],ArrowDown:[0,-42],ArrowLeft:[42,0],ArrowRight:[-42,0]}[e.key];if(k){e.preventDefault();view='';x+=k[0];y+=k[1];render()}
   };
   function toggle(){
    const z=layout.classList.toggle('widescreen');
    root.classList.toggle('mapfull',z);$('#widen').innerHTML=icon(z?'cross':'move');$('#widen').setAttribute('aria-label',z?'退出专注查看':'专注查看');$('#widen').title=z?'退出专注查看':'专注查看';resize()
   }
   teardown(()=>root.classList.remove('mapfull'));
   on(document,'keydown',e=>{if(e.key==='Escape'&&!L.popup.open&&layout.classList.contains('widescreen'))toggle()});
   $('#widen').onclick=toggle;$('#less').onclick=()=>zoom(scale*.72);$('#more').onclick=()=>zoom(scale*1.4);
   $('#level').onclick=()=>fit('all');
   const options=pts.map((t,i)=>t[2]==='entry'?i:-1).filter(i=>i>=0);
   $('#random-point').onclick=()=>{query.value='';select(options[Math.floor(Math.random()*options.length)])};
   $$('[data-view]',layout).forEach(el=>el.onclick=()=>{query.value='';fit(el.dataset.view)});
   resize();let q=p.get('q'),i=p.has('i')?Number(p.get('i')):NaN;
   if(Number.isInteger(i)&&pts[i]&&pts[i][2]!=='label')select(i,true);
   else if(q){
    let results=locate(q);if(results.length){select(results[0]);query.value=q}
    else{select(locate('预活')[0],false);query.value=q;suggest()}
   }else{select(locate('预活')[0],false);replace('#atlas')}
   onceReady(render)
 }
 Object.assign(L,{wordCard,dictById:H,wordID:byWord,lookup,glyphID:GMap,tabStrip,refFor,phon,entryByHead:exact});
 add('lex','2050 年中文小词典',dictionary);add('atlas','2050 年中文语脉图',atlas);add('examples','例句库',examples)
})(Lab);