/* Common shell for the two independent reading rooms. No service or network dependency. */
'use strict';
window.Lab = (() => {
 const B=window.BookData, R=window.ResourceData, cn=B.isChinese, root=document.documentElement;
 const $=(q,s=document)=>s.querySelector(q), $$=(q,s=document)=>Array.from(s.querySelectorAll(q));
 const main=$('#main'), top=$('#top'), foot=$('#foot'), popup=$('#window');
 const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const xml=h, pad=(n,len=2)=>String(n).padStart(len,'0'), clamp=(v,a,b)=>Math.max(a,Math.min(Number(v)||0,b));
 const uniq=arr=>[...new Set(arr)], sum=arr=>arr.reduce((a,b)=>a+b,0), norm=t=>String(t??'').normalize('NFKC').toLowerCase().replace(/[\u200b\s]/gu,'');
 const han=t=>[...String(t)].filter(c=>/\p{Script=Han}/u.test(c));
 const paths={
  right:'M3 12h17m-6-6 6 6-6 6',left:'M21 12H4m6-6-6 6 6 6',
  down:'m5 9 7 7 7-7',back:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',up:'m5 15 7-7 7 7',
  diag:'M5 19 19 5M6 5h13v13',cross:'M6 6l12 12M6 18 18 6',plus:'M12 4v16M4 12h16',minus:'M4 12h16',reset:'M20 6v5h-5M4 18v-5h5M19.6 10a8 8 0 0 0-14-3m-1.2 7a8 8 0 0 0 14 3',
  search:'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM16 16l5 5',
  download:'M12 3v12m-5-5 5 5 5-5M4 14v6h16v-6',open:'M10 4H4v16h16v-6M11 13 21 3m-8 0h8v8',
  menu:'M3 6h18M3 12h18M3 18h18',toc:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
  book:'M12 6Q9 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2Zm0 0v15',
  mark:'M5 4q0-1 1-1h12q1 0 1 1v17l-7-4.5L5 21Z',clip:'M8 8h12v13H8zM16 5V3H4v13h1',
  check:'m4 13 5 5 11-12',play:'M6 3v18l14-9Z',pause:'M8 5v14M16 5v14',stop:'M5 5h14v14H5z',
  save:'M12 3v13M7 11l5 5 5-5M4 20h16',edit:'m4 16 12-12q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM14 6l4 4',
  move:'M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4',share:'M10 14 20 4m-7 0h7v7M9 5H4v15h15v-5',
  map:'m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17',clock:'M21 12a9 9 0 1 0 0 .01ZM12 6v6l4 2',
  tune:'M3 6h7m4 0h7M3 12h12m4 0h2M3 18h3m4 0h11M10 4v4h4V4ZM15 10v4h4v-4ZM6 16v4h4v-4Z',
  xhair:'M3 12h18M12 3v18M19 12a7 7 0 1 0 0 .01Z',text:'M3 8V4h18v4m-9-4v16m-4 0h8',
  tiles:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3Zm11 0h7v7h-7Z',flips:'m4 7 4-4M4 7h16M20 17l-4 4m4-4H4',
  dice:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM7.8 8h.4m7.6 0h.4m-4.4 4h.4m-4.4 4h.4m7.6 0h.4',
  trash:'M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7',link:'m8 16 8-8M6.5 11l-2 2a4.6 4.6 0 0 0 6.5 6.5l2-2m4.5-4.5 2-2A4.6 4.6 0 0 0 13 4.5l-2 2',
  info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v6m0-10v.2',grid:'M3 3h18v18H3ZM9 3v18M15 3v18M3 9h18M3 15h18',
  step:'M4 4v16l12-8ZM20 4v16',undo:'m8 5-6 6 6 6M2 11h11q9 0 8 9',note:'M4 3h16v13l-5 5H4zm10 18v-6h6M8 8h8M8 12h5',
  target:'M21 12a9 9 0 1 0 0 .01ZM16 12a4 4 0 1 0 0 .01ZM12 1v4m0 14v4M1 12h4m14 0h4'
 };
 function icon(k,s=19){return `<svg class="ico i-${k}" aria-hidden="true" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]||paths.diag}"/></svg>`}
 function ib(k,label,att='',s=19){return `<button type="button" class="ib" title="${h(label)}" aria-label="${h(label)}" ${att}>${icon(k,s)}</button>`}
 const memo={},group=cn?'fc2050.':'chgen.';
 let stable=true;
 function get(k,defaultVal=null){if(!stable&&Object.hasOwn(memo,k))return memo[k];try{let s=localStorage.getItem(group+k);if(s!=null)return JSON.parse(s)}catch{stable=false}return memo[k]??defaultVal}
 function set(k,v){memo[k]=v;try{localStorage.setItem(group+k,JSON.stringify(v))}catch{stable=false}return v}
 function dec(s){try{return decodeURIComponent(s)}catch{return ''}}
 function url(path,p={}){let a=new URLSearchParams;for(let [k,v]of Object.entries(p))if(v!=null&&v!=='')a.set(k,String(v));return '#'+path+(a.size?'?'+a:'')}
 function hash(){let t=location.hash.slice(1)||'home',j=t.indexOf('?'),r=j<0?t:t.slice(0,j),p=new URLSearchParams(j<0?'':t.slice(j+1)),[view,...args]=r.split('/').map(dec);return {view,args,p,path:r,full:'#'+t}}
 const sibling='../'+(cn?'ch-gen':'chinese2050')+'/index.html';
 const name=cn?'未来汉语':'字素生成', peer=cn?'意识生成器':'未来汉语',short=cn?'未来汉语':B.title;
 const nav=cn?[['home','首页'],['solid','凝实'],['atlas','语脉图'],['lex','词典'],['compose','试写'],['machine','协作文言'],['study','研习'],['book','读全书']]:
  [['home','字阵'],['nights','两夜'],['four','四字实验'],['clock','时钟'],['arc','双弧'],['study','研究室'],['book','读全书']];
 const alias={futures:'study',online:'study',play:'study',film:'nights',texture:'nights',cross:'book',measure:'study',read:'book',refs:'book',index:'book',figures:'book',examples:'lex',quiz:'study',compare:'study',units:'four',methods:'study',stages:'study',article:'study'};
 // The working language is also an installable skill, kept in its own repositories. A new release changes this line only.
 const skill={version:'v1.1.3',modules:60,cn:'https://github.com/rcswex/ai-wenyan/releases/tag/v1.1.3',en:'https://github.com/rcswex/en-aiwl/releases/tag/v1.1.3',how:'https://github.com/rcswex/ai-wenyan#安装方法'};
 const registry=Object.create(null), titles=Object.create(null),clean=[];let turn=0,token=0,tt=0;
 function add(id,title,handler){registry[id]=handler;titles[id]=title}
 function teardown(fn){clean.push(fn)}
 function on(el,event,fn,options){el.addEventListener(event,fn,options);teardown(()=>el.removeEventListener(event,fn,options));return fn}
 function onceReady(fn){let id=turn;Promise.resolve(document.fonts?.ready).then(()=>{if(id===turn)fn()})}
 function paint(html){main.innerHTML=html}
 function setTitle(s){document.title=(s?s+' · ':'')+B.title+' · 陈文戈'}
 function navTo(s){if(location.hash===s){route(true)}else location.hash=s}
 function replace(s){history.replaceState(history.state,'',s)}
 // Every history entry remembers where the reader stood. Back, forward and reload return there; a fresh link starts at its target.
 const spots=(()=>{try{return new Map(JSON.parse(sessionStorage.getItem(group+'spots'))||[])}catch{return new Map}})();
 let standing='',back=null;
 function leave(){if(standing){spots.delete(standing);spots.set(standing,Math.round(scrollY));while(spots.size>80)spots.delete(spots.keys().next().value)}}
 function arrive(fresh){
  let key=history.state?.spot;
  if(!key){key=Date.now().toString(36)+Math.random().toString(36).slice(2,6);history.replaceState({spot:key},'')}
  standing=key;back=fresh?null:spots.get(key)??null
 }
 const returning=()=>back!==null;
 function say(t){const box=$('#toast');box.textContent=t;box.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>box.classList.remove('show'),2450)}
 function close(){if(popup.open)popup.close();popup.innerHTML=''}
 function modal(title,html,opts={}){
  if(popup.open)close();popup.className=opts.cls||'';
  popup.innerHTML=`<div class="pophead"><h2 id="popup-title">${h(title)}</h2>${ib('cross','关闭','data-close',22)}</div><div class="popbody">${html}</div>`;
  popup.showModal();popup.scrollTop=0;
  if(opts.focus)$(opts.focus,popup)?.focus({preventScroll:true});
  return popup
 }
 popup.addEventListener('cancel',e=>{e.preventDefault();close()});
 popup.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();close()}});
 popup.addEventListener('click',e=>{if(e.target.closest('[data-close]'))close();else if(e.target===popup){let b=popup.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close()}});
 async function copy(s,msg='已复制'){
  let ok=false;try{await navigator.clipboard.writeText(s);ok=true}catch{
   let tmp=document.createElement('textarea');tmp.value=s;tmp.className='clip-temp';(popup.open?popup:document.body).append(tmp);tmp.select();
   try{ok=document.execCommand('copy')}catch{}tmp.remove()
  }if(ok)say(msg);else{modal('选中并复制',`<textarea rows="5" readonly>${h(s)}</textarea>`,{focus:'textarea'});$('textarea',popup).select()}
 }
 function linkHere(path=hash().full){return copy(location.href.split('#')[0]+path,location.protocol==='file:'?'已复制本机阅读地址':'已复制链接')}
 function file(name,content,mime='text/plain;charset=utf-8'){
  let link=document.createElement('a'),uri=URL.createObjectURL(content instanceof Blob?content:new Blob([content],{type:mime}));
  link.href=uri;link.download=name.replace(/[<>:"/\\|?*]/g,'_');document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(uri),20000)
 }
 // In file:// mode some browsers navigate to the PDF despite a[download].
 // Load a local native PDF Blob only on request. HTTP uses the ordinary file.
 let saving=false;
 async function saveLocalBook(){
  if(saving)return;
  saving=true;
  const src=document.createElement('script');
  try{
   let pair=await new Promise((resolve,reject)=>{
    src.src='pdf/local.js';src.onload=()=>resolve(window.OfflineBook);src.onerror=reject;
    document.head.append(src)
   });
   if(!pair||pair[0]!==B.digest)throw Error('version');
   let raw=atob(pair[1]);if(raw.length!==B.byteSize||!raw.startsWith('%PDF-'))throw Error('size');
   let bytes=new Uint8Array(raw.length);
   for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
   if(globalThis.crypto?.subtle){
    let digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');
    if(digest!==B.digest)throw Error('copy')
   }
   file(B.pdfname,new Blob([bytes],{type:'application/pdf'}));
   say('已请求保存《'+B.title+'》')
  }catch{
   modal('保存 PDF','<p>未能载入离线下载文件。请打开本地 PDF，在阅读器里另存。</p><p class="actions"><a class="btn fill" href="pdf/book.pdf" target="_blank" rel="noopener">打开 PDF</a></p>')
  }finally{src.remove();delete window.OfflineBook;saving=false}
 }
 const heading=(label,title,lead='',side='')=>`<div class="pagehead"><div><div class="over">${h(label)}</div><h1>${title}</h1>${lead?'<p>'+lead+'</p>':''}</div>${side}</div>`;
 const pill=(path,text,active='')=>`<a class="tab${active?' active':''}" ${active?'aria-current="page"':''} href="${h(path)}">${h(text)}</a>`;
 const download=(klass='btn',label='免费下载 PDF')=>`<a href="pdf/book.pdf" class="${klass}" download="${h(B.pdfname)}">${icon('download',18)}${h(label)}</a>`;
 // The reflowable copy sits under the PDF as a quiet line of text, never as a second button.
 const epub=kind=>{if(!B.epub)return '';
  const link=`<a href="epub/book.epub" download="${h(B.epub[0])}" aria-label="下载 epub">epub</a>`,size='，'+(B.epub[1]/1e6).toFixed(1)+' MB';
  return `<span class="epubline">${kind==='word'?link:(kind==='full'?'在手机或阅读器上看，可以用 ':'也可以用 ')+link+size}</span>`};
 const getbook=(klass,label,kind)=>B.epub?`<span class="getbook">${download(klass,label)}${epub(kind)}</span>`:download(klass,label);
 const pdf=(n,txt='',cls='hintlink')=>`<a title="PDF 第 ${Number(n)} 页 · 书页 ${h(B.labels[n-1])}" class="${cls}" href="pdf/book.pdf#page=${Number(n)}" target="_blank" rel="noopener">${h(txt||'PDF '+n)} ${icon('diag',13)}</a>`;
 const pdfPage=n=>B.labels.indexOf(String(n))+1;
 const groupBy=(arr,fn)=>{const m=new Map;for(const a of arr){let k=fn(a);if(!m.has(k))m.set(k,[]);m.get(k).push(a)}return m};
 function options(arr,value){return arr.map(it=>{let [id,label]=Array.isArray(it)?it:typeof it==='object'?[it.id,it.label]:[it,it];return `<option value="${h(id)}"${String(id)===String(value)?' selected':''}>${h(label)}</option>`}).join('')}
 const markKey=(path)=>get('marks',[]).some(x=>x.path===path);
 function markBtn(path,title,txt='',category='阅读',small=true){let yes=markKey(path);return `<button type="button" class="${small?'ib':'btn small'}" title="${yes?'取消收藏':'收藏'}" aria-pressed="${yes}" aria-label="${yes?'取消收藏':'收藏'}" data-mark="${h(path)}" data-label="${h(title)}" data-note="${h(txt.slice(0,160))}" data-group="${h(category)}">${icon('mark',17)}${small?'':'<span>'+(yes?'已藏':'收藏')+'</span>'}</button>`}
 function changeMark(item){let marks=get('marks',[]),yes=!marks.some(x=>x.path===item.path);
  let next=yes?[item,...marks]:marks.filter(x=>x.path!==item.path);
  set('marks',next);$$('[data-mark]').filter(el=>el.dataset.mark===item.path).forEach(el=>{
   el.title=yes?'取消收藏':'收藏';el.setAttribute('aria-label',el.title);el.setAttribute('aria-pressed',String(yes));let sp=$('span',el);if(sp)sp.textContent=yes?'已藏':'收藏'
  });
  updateCount();say(!stable?'浏览器限制存储，本页内有效':yes?'已收进书签':'已从书签移除')
 }
 function updateCount(){let el=$('#pins');if(el)el.classList.toggle('nonempty',!!get('marks',[]).length)}
 const markItem=(el)=>({path:el.dataset.mark,title:el.dataset.label,note:el.dataset.note||'',group:el.dataset.group||'阅读',time:Date.now()});
 function bookmarks(){
  let list=get('marks',[]),notes=get('notes',{}),other=get('lastRead');
  paint(`<section class="wrap subpage narrow">${heading('个人书桌','书签与札记','仅保存在当前浏览器。导出的文本可另行保存。',`<button class="btn small" id="output" ${list.length?'':'disabled'}>${icon('download',16)}导出札记</button>`)}
  ${other?`<a class="resume" href="${h(other.path)}">上次读到　<strong>${h(other.title)}</strong> ${icon('right')}</a>`:''}
  <div class="shelf">${list.map((v,i)=>`<article><div class="row"><a href="${h(v.path)}"><span class="tag">${h(v.group)}</span><b>${h(v.title)}</b></a>${ib('trash','移除书签','data-drop="'+i+'"')}</div><p>${h(v.note)}</p><details ${notes[v.path]?'open':''}><summary>${notes[v.path]?'札记':'添一笔札记'}</summary><textarea data-save="${i}" maxlength="5000" aria-label="我的札记" rows="3" placeholder="在这里写下读到的区别…">${h(notes[v.path]||'')}</textarea></details></article>`).join('')||`<div class="empty">${icon('mark',28)}<h3>还没有书签</h3><p>阅读或做实验时，点书签图标就能记下当时的位置。</p><a class="textlink" href="#book">翻开全书 ${icon('right')}</a></div>`}</div></section>`);
  $$('#main [data-save]').forEach(el=>el.oninput=()=>{notes[list[el.dataset.save].path]=el.value;set('notes',notes);if(!stable)say('当前浏览器禁止本地存储，请及时导出')});
  $$('[data-drop]',main).forEach(el=>el.onclick=()=>{let x=list[el.dataset.drop];changeMark(x);bookmarks()});
  $('#output').onclick=()=>file(name+'·札记.md','# 《'+B.title+'》读书札记\n\n'+list.map(m=>'## '+m.group+'　'+m.title+'\n\n'+m.note+'\n\n'+(notes[m.path]||'')+'\n\n'+m.path).join('\n\n'))
 }
 function bar(){
  let links=nav.map(([id,t])=>`<a href="#${id}" data-page="${id}">${t}</a>`).join('');
  top.innerHTML=`<div class="wrap topbar"><a class="brand" href="#home"><img src="assets/icon.svg" alt="" width="35" height="35"><span>${name}</span></a>
   <nav aria-label="主导航">${links}</nav>
   <div class="utils">${cn?'<button id="style-choice" type="button" aria-label="切换纸张式与炫酷式"></button>':''}${ib('search','全站检索  /','data-search',20)}
    <a id="pins" class="ib" href="#shelf" aria-label="书签与札记" title="书签与札记">${icon('mark',19)}</a>
    <a class="peer" href="${sibling}">${peer} ${icon('diag',15)}</a>${ib('menu','展开导航','id="menubtn"',23)}</div></div><div id="readbar"></div>`;
  if(cn)Lab.styleSwitch();
  $('#menubtn').onclick=()=>modal(name,`<nav class="menu">${links}${cn?'<a href="#futures">汉语的几种未来</a><a href="#online">2050年的网上</a><a href="#play">动手试</a>':''}<a href="#shelf">书签与札记</a><a href="#index">全书索引</a><a href="#refs">参考文献</a><a href="#about">关于本站</a><a href="${sibling}">${peer} ${icon('diag')}</a></nav>`,{cls:'menu-pop'});
  updateCount();
  foot.innerHTML=`<div class="wrap footgrid"><a class="footbrand" href="#home"><img src="assets/icon.svg" alt="" width="28" height="28">${h(name)}</a>
   <div class="footlinks"><a href="#book">全书目录</a><a href="#index">索引</a><a href="#figures">图表</a>${cn?'<a href="#solid">凝实</a><a href="#machine">协作文言</a><a href="#futures">几种未来</a><a href="#online">网上</a>':''}<a href="#refs">参考文献</a><a href="#cross">两书互读</a><a href="#about">关于</a><a href="${sibling}">${peer} ${icon('diag',14)}</a></div>
   <small>陈文戈 著</small>${getbook('footdown','下载 PDF','word')}</div>`
 }
 function about(){
  const info=B.colophon, authorSite='<a href="'+h(info.url)+'" target="_blank" rel="noopener noreferrer" class="imprint-site">'+h(info.home)+' '+icon('diag',13)+'</a>';
  paint(`<section class="wrap subpage narrow">
    <header class="imprint" aria-labelledby="imprint-title">
     <div class="imprint-top"><span class="over">版本信息</span>${pdf(B.at.credits,'查看 PDF 第 '+B.at.credits+' 页')}</div>
     <div class="imprint-line">
      <h1 id="imprint-title">${h(info.name)}${info.subtitle?'<small>'+h(info.subtitle)+'</small>':''}</h1>
      <span class="imprint-stamp">${info.edition?'<span>'+h(info.edition)+'</span>':''}<time datetime="${info.year}-${pad(info.month)}">${info.year} 年 ${Number(info.month)} 月</time></span>
     </div>
     <div class="imprint-writer">${h(info.author)}　${h(info.role)}</div>
     <dl class="imprint-rows">
      <dt>${h(info.by)}</dt><dd class="imprint-ai">${info.names.map(n=>'<span>'+h(n)+'</span>').join(' <i>·</i> ')}</dd>
      <dt>${h(info.caption)}</dt><dd>${authorSite}</dd>
     </dl>
     <div class="imprint-note">${info.notice.map(s=>'<p>'+s.match(/[^。]+。?/gu).map(sentence=>'<span>'+h(sentence)+'</span>').join('')+'</p>').join('')}</div>
    </header>
    <div class="actions">${download('btn fill')}<a class="btn" href="#book">全书目录</a></div>${epub('full')}
    <article class="about">
    <h2>关于本站</h2>
    <p>${cn?'本站把书中推演的语言当作一个可以试读、试写和反驳的系统。2026 年的语言事实、后续阶段的假设和 2050 年的拟例，各有自己的时间坐标。生成器在本机按场景、语法和评字关系组合试写，生成结果不计入书中例证。':'本站把书中论证改写为可操作的模型。各项演示都给出了可以改动的条件和观察的限度。四格时钟、记忆衰减和三色标记用于比较规则的后果。模型的运行不能证明机器有第一人称体验，也不能用于诊断。'}</p>
    <p>全书 ${B.pages} 页。网页版按章节重排，插图和表格可以放大，例号和页码回到所附 PDF。阅读时可按 <kbd>/</kbd> 检索，按 <kbd>Esc</kbd> 关闭浮窗。最后修订以随站 PDF 为准。</p>
    ${cn?'<h2>第三版</h2><p>第三版添了<a href="#read/ch00">序篇</a>、<a href="#read/ch16s6">网络语体</a>和附录 E 至 H，重写了<a href="#read/ch18">第 18 章</a>，附录 B 换入新的<a href="#read/apB">语体试写</a>。网站添了<a href="#futures">汉语的几种未来</a>、<a href="#layers">语层图</a>、<a href="#online">2050年的网上</a>和<a href="#play">动手试</a>。网上的帖子、评论和弹幕都由本机算法拼成，不接驳模型，也不联网。</p><p>第二版的书和网站原样保存，可从这里打开：<a href="v2/index.html">第二版存档</a>。</p>':''}
    <h2>本机使用</h2><p>直接打开 index.html 即可。试写、搜索、演算和保存都在浏览器内完成。本站没有账号、统计脚本或联网生成。书签、札记和阅读位置只存在当前浏览器，切换设备、移动目录或清理网站数据后可能无法取回。可在<a href="#shelf">书签页</a>导出。文献外链由读者自行打开。${cn?'':'<a href="#film">《字阵》原片</a>仅在选择播放器后连接相应视频平台。布普雷两夜与纹理演示可离线使用。'}</p>
    <p>两站并列放置时，可从一站带着四个字到另一站继续。站点之间只在地址的井号后携带选择和文字。若只保留一站，仍可使用本站全部独立工具。请勿把私密材料写进分享链接。</p>
    <h2>字形与版面</h2><p>思源宋体、思源黑体、CMU、Source Code Pro、EB Garamond、霞鹜拼音、Shippori Mincho 和 New Computer Modern Math${cn?'，卦符和码子另用随书的专用字体':''}。字体随本地版本提供，详见<a href="fonts/README.md">字体及许可</a>。正文、图版和试写另有著作权。</p>
    <p class="micro">随站 PDF　SHA-256<br>${h(B.digest)}</p></article></section>`)
 }
 function route(fresh=false){
  if(location.hash==='#main'){replace('#home')}
  leave();arrive(fresh);close();turn++;while(clean.length){try{clean.pop()()}catch(err){console.error(err)}}
  let ctx=hash(),id=ctx.view||'home';root.dataset.page=id;
  $('#readbar').style.transform='scaleX(0)';setTitle(titles[id]);
  $$('nav [data-page]',top).forEach(el=>{if(el.dataset.page===(alias[id]||id))el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
  root.classList.remove('tuck');const ready=turn===1&&id==='home'&&!!$('.splash',main);delete root.dataset.pre;
  main.className='';main.removeAttribute('style');if(!ready)main.innerHTML='';window.scrollTo({top:0,left:0,behavior:'instant'});
  if(!(id in registry)){paint(`<div class="wrap empty"><h1>没有这一页</h1><div class="actions"><a href="#home" class="btn small">回到首页</a><a href="#book" class="btn small">全书目录</a><button type="button" class="btn small" data-search>全站检索</button></div></div>`);return}
  registry[id](ctx);
  if(back!==null){const y=back,now=turn;window.scrollTo({top:y,behavior:'instant'});const at=scrollY;onceReady(()=>{if(now===turn&&Math.abs(scrollY-at)<4)window.scrollTo({top:y,behavior:'instant'})})}
  if(document.activeElement===document.body)main.focus({preventScroll:true})
 }
 let picked='';
 const chosen=()=>{const s=getSelection(),t=String(s||'').replace(/\s+/g,' ').trim();return t&&t.length<=24&&main.contains(s.anchorNode)?t:''};
 function boot(){
  if('scrollRestoration'in history)history.scrollRestoration='manual';
  bar();add('shelf','书签与札记',bookmarks);add('about','关于',about);
  document.addEventListener('click',e=>{
   let el=e.target.closest('button,a');if(!el)return;
   if(location.protocol==='file:'&&el.matches('a[download][href="pdf/book.pdf"]')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();saveLocalBook();return}
   if(el.matches('.skip')){e.preventDefault();main.focus({preventScroll:true});window.scrollTo({top:0,left:0,behavior:'instant'});return}
   if(el.hasAttribute('data-mark')){e.preventDefault();changeMark(markItem(el));return}
   if(el.matches('[data-search]')){Lab.search(picked||chosen());picked='';return}
   if(el.matches('[data-copy]')){copy(el.dataset.copy);return}
   if(el.matches('a[href^="#"]')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
    if(popup.open)close();
    if(el.hash===location.hash){e.preventDefault();route(true)}
   }
  });
  document.addEventListener('keydown',e=>{
   if(e.isComposing||e.keyCode===229||popup.open||root.classList.contains('net-on')||e.target.closest('input,select,textarea,[contenteditable]'))return;
   if(e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){e.preventDefault();Lab.search(chosen())}
  });
  window.addEventListener('hashchange',()=>route());
  window.addEventListener('pagehide',()=>{leave();try{sessionStorage.setItem(group+'spots',JSON.stringify([...spots]))}catch{}});
  // Selected words go straight into the search box.
  document.addEventListener('pointerdown',e=>{if(e.target.closest?.('[data-search]'))picked=chosen()},{capture:true,passive:true});
  route()
 }
 return {skill,B,R,cn,root,$,$$,main,popup,foot,h,xml,pad,clamp,uniq,sum,norm,han,icon,ib,get,set,dec,url,hash,sibling,name,peer,short,add,on,teardown,onceReady,returning,paint,setTitle,navTo,replace,say,modal,close,copy,linkHere,file,heading,pill,download,epub,getbook,pdf,pdfPage,groupBy,options,markBtn,boot,route}
})();