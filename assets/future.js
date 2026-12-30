/* The two models share a camera. The words remain real, selectable Chinese type. */
'use strict';
((L)=>{
 const {B,$,$$,h,pad,icon,on,paint,download,epub,getbook,add,url,get,set,modal,root,pdf}=L;
 const D=FutureLexiconData,J=FolioData.jacket;
 const lex=word=>{let x=D.entries.find(x=>x.head===word);return x?'#lex/'+x.id:url('lex',{q:word})};
 const isInk=()=>root.dataset.folio==='ink';
 function styleSwitch(){
  const toggle=$('#style-choice');
  function change(ink,remember){
   root.dataset.folio=ink?'ink':'paper';
   if(remember)set('view',root.dataset.folio);
   $('meta[name=theme-color]').content=ink?'#030504':'#ffffff';
   toggle.title=toggle.ariaLabel='当前为'+(ink?'炫酷式，切换为纸张式':'纸张式，切换为炫酷式');
   toggle.setAttribute('aria-pressed',String(ink));
   toggle.innerHTML=`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none"/></svg><span>${ink?'纸张式':'炫酷式'}</span>`;
   if(remember)document.dispatchEvent(new Event('foliochange'))
  }
  change(get('view')==='ink',false);
  toggle.onclick=()=>change(!isInk(),true)
 }
 // Locations on the model's square, in the order of the original jacket inventory.
 const positions=[
   [17,13,2.3],[29,9,2.8],[71,8,2.4],[83,15,2.2],
   [8,25,2.8],[31,19,3.2],[75,22,3.6],[91,28,2.6],
   [82,32,2.3],[23,31.8,8.6],[11,40,2.3],[29,42,2.7],
   [57,28,2.45],[74,43,8.5],[78,53,3],[91,49,2.45],
   [21,47.5,2.8],[14,55,3.65],[30,54,2.25],[69,57,3.3],
   [8,62,2.5],[28,64,4],[89,60,2.9],[44,49,2.45],
   [55,68,7.35],[23,74,2.75],[82,72,3.5],[38,81,3.25],
   [61,78,2.5],[14,84,2.8],[72,84,3.1],[50,89,2.45],[90,81,2.6]
 ];
 function jacket(index=9,all=false){
  function list(){
   const d=modal('封面上的 33 个词',`<div class="j-words">${J.map(([w],i)=>`<button data-go-word="${i}" aria-pressed="${i===index}">${w}</button>`).join('')}</div><div class="j-reading" aria-live="polite"></div>`,{cls:'j-window'});
   const render=()=>{
    const [word,,target,page,ref,gloss]=J[index];
    const key=ref.split('、')[0],entry=D.entries.find(x=>x.head===word)||D.entries.find(x=>x.head===key);
    const wordlink=entry?`<a class="hintlink" href="#lex/${entry.id}">查《小词典》「${entry.head}」${icon('right',14)}</a>`:'<a class="hintlink" href="#lex/P01">查女域 ABCD 构式 '+icon('right',14)+'</a>';
    const sec=target.slice(2).split('s').map(Number).join('.');
    $('.j-reading',d).innerHTML=`<div class="j-line"><h3>${word}</h3><span>${pad(index+1)} / 33</span></div><p>${h(gloss)}</p>${entry&&entry.head===word&&entry.usage?'<blockquote>'+h(entry.usage)+'</blockquote>':''}<div class="actions"><a class="textlink" href="#read/${target}">读第 ${sec} 节 ${icon('right',14)}</a>${wordlink} ${pdf(page,'书页 '+B.labels[page-1])} ${word==='凝实'?'<a href="#solid" class="textlink">看《凝实》</a>':''}</div>`;
    $$('[data-go-word]',d).forEach(a=>a.setAttribute('aria-pressed',String(+a.dataset.goWord===index)))
   };
   $$('[data-go-word]',d).forEach(a=>a.onclick=()=>{index=+a.dataset.goWord;render()});
   render();
   if(!all){
    const target=$('[data-go-word="'+index+'"]',d);target.focus({preventScroll:true});
    target.scrollIntoView({block:'nearest',inline:'nearest'})
   }
  }
  list()
 }
 function home(){
  const art=J.map(([word,role],i)=>{
   let [x,y,s]=positions[i];
   return `<button class="peak ${role}" data-jacket="${i}" aria-label="读封面词，${word}" style="--x:${x}%;--y:${y}%;--size:${s}cqw"><span>${word}</span></button>`
  }).join('');
  const lead=`<section class="splash wrap">
    <div class="hero-content">
      <div class="byline">陈文戈 著<i></i>第二版</div>
      <h1>未来汉语</h1>
      <h2>2050 年中文推演</h2>
      <p>语言是活的，然而我们可以预演语言。</p>
      <div class="actions"><a class="btn fill large" href="#compose">试写一句 ${icon('right')}</a>${getbook('btn large')}</div>
      <div class="book-jump"><a href="#book">${icon('book',17)} 在线阅读</a><i></i><button id="j-index">封面 33 词 ${icon('diag',14)}</button></div>
    </div>
    <div class="splashart" role="group" aria-label="封面词云，点选一个词读用法">
      <img class="j-model" src="assets/folio/${isInk()?'ink':'paper'}.png" alt="背对读者的白色模型，右半身化为蓝色网格" fetchpriority="high" width="1254" height="1254">
      <svg class="j-trails" viewBox="0 0 640 640" fill="none" aria-hidden="true">
       <g stroke="currentColor" stroke-width=".68">
        <path d="M54 300C80 70 466 -3 602 182" stroke-dasharray="2 6"/>
        <path d="M28 390 Q37 459 175 483M471 118Q558 135 597 185M524 365Q635 323 606 227"/>
        <ellipse cx="327" cy="295" rx="301" ry="119" stroke-dasharray="1 6" transform="rotate(-12 327 295)"/>
        <path d="M72 424C226 575 526 510 595 413M55 288Q43 208 157 138" stroke-dasharray="2 6"/>
       </g>
       <g fill="currentColor"><circle cx="524" cy="365" r="2.8"/><circle cx="471" cy="118" r="2"/><circle cx="175" cy="483" r="2.5"/><circle cx="157" cy="138" r="3"/><circle cx="55" cy="288" r="2.1"/></g>
      </svg>
      ${art}
    </div>
   </section>`;
  const more=`<section class="work-band"><div class="wrap work-hall">
    <div class="work-words">
     <div class="over">与 AI 一起做事</div>
     <a href="#machine" class="hall-title"><h2>协作文言</h2> ${icon('diag',30)}</a>
     <p>范围、先后、要不要请示，各用两三个字交代。80 个短令可以在本站试读，也可以装进自己的 AI。</p>
     <div class="actions"><a class="btn fill large" href="#machine">试读短令 ${icon('right')}</a><a class="btn large" href="${L.skill.cn}" target="_blank" rel="noopener noreferrer">安装技能 ${L.skill.version} ${icon('diag',17)}</a></div>
    </div>
    <a class="work-talk" href="#machine" aria-label="试读协作文言"><span>从简</span><span>后，仅美东</span><span>报时</span><b>12:15</b></a>
   </div></section>
   <section class="feature-band"><div class="wrap main-hall">
    <div class="solid-aisle">
      <div class="over">七幅交互图</div>
      <a href="#solid" class="hall-title"><h2>凝实</h2> ${icon('diag',30)}</a>
      <p>“漂亮”占两格，为什么在一条弧上只走一步？</p>
      <div class="hall-menu">${L.plans.map(({key,name},i)=>`<a href="#solid/${key}" data-focus-plate="${i+1}"><small>${pad(i+1)}</small>${name}${icon('diag',15)}</a>`).join('')}<a href="#solid" class="goto-plan"><small>00</small>展开总图 ${icon('right',17)}</a></div>
    </div>
    <a class="hall-map" aria-label="展开凝实总图" href="#solid">${L.whole(true)}</a>
   </div></section>
   <section class="wrap triptych">
    ${[
     ['atlas','语脉图','从一个字看见一个域。','词云 · 字素圆盘',L.medallion('atlas')],
     ['lex','中文小词典','从“舒嫩”查到“舒骚”。',FutureLexiconData.entries.length+' 词目 · '+FutureLexiconData.patterns.length+' 种构式',L.medallion('lex')],
     ['compose','例句与例文试写','同一段话能压到几阶？','8 种文体 · 9 种域选择',L.medallion('compose')]
    ].map(([path,title,line,count,pic])=>`<a href="#${path}"><div class="exlibris">${pic}</div><small>${count}</small><h2>${title} ${icon('diag',19)}</h2><p>${line}</p></a>`).join('')}
   </section>
   <section class="time-band"><div class="wrap epochs">
    <div class="epoch-line"><h2>历时新词</h2><div class="epoch-menu" aria-label="选择词语"></div></div>
    <div class="epoch-grid"><div class="oldquote"></div><div class="when"><div class="years" aria-label="选择阅读年代"></div><div class="epoch-explain" aria-live="polite"></div></div></div>
   </div></section>
   <section class="wrap homebook"><a class="home-cover" href="#book"><img width="354" height="497" src="assets/cover.webp" alt="《未来汉语》封面" loading="eager"></a>
    <div><div class="over">陈文戈 著　·　第二版</div><h2>《未来汉语》</h2>
     <p>“酥游游的”里，第二个“游”多说了什么？把这样一个字换掉，把同一句话交给另一代人，听者还能不能照原意听懂？</p>
     <p>全书六部，另附英文与日语推演、词典、文体试写和两首新感觉诗。</p>
     <div class="actions"><a class="btn fill" href="#book">全书目录 ${icon('right',17)}</a>${download()}<span class="micro">${B.pages} 页 · ${(B.byteSize/1e6).toFixed(1)} MB</span></div>${epub('full')}
     <a class="textlink companion" href="${L.sibling}">互读《意识生成器》${icon('diag',17)}</a>
    </div></section>`;
  paint(lead+more);
  $$('#main [data-jacket]').forEach(a=>a.onclick=()=>jacket(+a.dataset.jacket));
  $('#j-index').onclick=()=>jacket(9,true);
  on(document,'foliochange',()=>$('.j-model').src='assets/folio/'+(isInk()?'ink':'paper')+'.png');
  const map=$('.hall-map');
  $$('[data-focus-plate]').forEach(el=>{
    const light=()=>map.dataset.lit=el.dataset.focusPlate,off=()=>delete map.dataset.lit;
    el.onpointerenter=el.onfocus=light;el.onpointerleave=el.onblur=off
  });
  const timelines=[
   {name:'预活',line:'<span>她把退休后的生活</span><wbr><span><b>预活</b>了半年。</span>',from:'一封设想写于 2026 年的家信',to:'ch07s2',
    frames:[[2026,'半年，她亲自过了','她暂且离开工作，真照退休后的过法过了半年。“预活”还是修辞，略一琢磨便懂。'],
    [2035,'半年，可以在别处过','真过的意思还在。虚拟机里过了半年也算。想象中的半年、梦中的半年，顺着这层意思也能说了。'],
    [2040,'别人过的，也可以算','看别人退休后半年的生活，就可以说“预活”。身临其境只是更典型的情形。'],
    [2050,'先问她看了谁的生活','这时重读旧信，读者容易把半年听成影像、模拟或梦里的半年。要说她当真照那种日子过了半年，通常改说“真试活了半年”。']]},
   {name:'回纸',line:'<span>刚才那段讨论，</span><wbr><span>帮我<b>回纸</b>整理一下。</span>',from:'讨论结束时的一句委托',to:'ch07s5',
    frames:[[2026,'原先有纸，后来有改动','排过一遍，把改动写回纸上。“回”有来处，“纸”也看得见。这是容易理解的起点。'],
    [2035,'头一份文字也能回纸','此前只演示过，没有纸稿。把走位写好，交出一张纸，仍有人把纸本当成交付条件。'],
    [2050,'交屏上的文字也算','开会时没有纸，散会后也不用印。讨论有了可以逐字指认、复核的文本，便能说已经回纸。']]},
   {name:'凝虚',line:'<span>她把几则海怪传闻</span><wbr><span><b>凝虚</b>成一座海国。</span>',from:'同一批传闻，两个说法',to:'ch07s6',
    frames:[[2026,'给平常的事添一层玄妙','早期拟义带有调侃。给一次寻常涨潮安一段玄妙来历，就有人说你在“凝虚”。'],
    [2050,'一个世界有了自己的规矩','几则传闻能在同一海国里彼此照应，海潮、航路和居民都要守某些规则。旧时调侃的说法仍留在特定场合。']]}
  ];
  let which=0,year=2050;
  function epoch(){
   let t=timelines[which],a=t.frames.findIndex(x=>x[0]===year);
   if(a<0){a=t.frames.length-1;year=t.frames[a][0]}
   $('.epoch-menu').innerHTML=timelines.map((x,i)=>`<button data-term="${i}" aria-pressed="${which===i}">${x.name}</button>`).join('');
   $('.oldquote').innerHTML=`<blockquote>${t.line}</blockquote><small>${t.from}</small>`;
   $('.years').innerHTML=t.frames.map(([y],i)=>`<button aria-pressed="${a===i}" data-year="${y}"><i></i>${y}</button>`).join('');
   $('.epoch-explain').innerHTML=`<h3>${t.frames[a][1]}</h3><p>${t.frames[a][2]}</p><div class="actions"><a class="textlink" href="#read/${t.to}">读原章 ${icon('right',16)}</a><a class="hintlink" href="#compare/${['living','return','world'][which]}">对照用法 ${icon('right',15)}</a></div>`;
   $$('[data-year]').forEach(el=>el.onclick=()=>{year=+el.dataset.year;epoch();$('[data-year="'+year+'"]').focus({preventScroll:true})});
   $$('[data-term]').forEach(el=>el.onclick=()=>{which=+el.dataset.term;epoch();$('[data-term="'+which+'"]').focus({preventScroll:true})})
  }epoch()
 }
 // 通往 ch-gen 的链接已开放。改为 false 则全站停用。
 const peerOpen=true;
 if(!peerOpen){
  const shut=a=>{
   if(!a.getAttribute('href')?.startsWith('../ch-gen/'))return;
   a.removeAttribute('href');a.dataset.soon='';a.setAttribute('role','link');a.setAttribute('aria-disabled','true');a.title='尚未上线'
  };
  const scan=n=>{if(n.nodeType!==1)return;if(n.matches('a'))shut(n);n.querySelectorAll('a[href^="../ch-gen/"]').forEach(shut)};
  new MutationObserver(list=>{for(const m of list)if(m.type==='attributes')shut(m.target);else m.addedNodes.forEach(scan)})
   .observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
  scan(document.body)
 }
 Object.assign(L,{lex,styleSwitch,isInk});add('home','',home)
})(Lab);
