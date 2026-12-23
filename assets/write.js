/* 试写。表单、正文、批注、导出和复演链接都以同一份条件为准。 */
'use strict';
((L)=>{
 const {B,R,root,main,popup,$,$$,h,pad,clamp,icon,ib,uniq,norm,han,url,hash,sibling,heading,pill,options,download,pdf,add,on,onceReady,teardown,get,set,paint,setTitle,markBtn,modal,close,say,copy,file,linkHere,navTo,replace,lex,find}=L;
 const F=FutureChinese.palette,C=F.catalog(),lookup={},items=['theme','scene','domain','register'],sets=['include','keep','prefer','exclude'];
 for(let k of [...items,'form','length','lexeme'])lookup[k]=new Map(C[k+'s'].map(x=>[x.id,x]));
 const label=(k,v)=>lookup[k].get(v)?.label||v, explain=(k,v)=>lookup[k].get(v)?.description||'';
 const base={...C.defaults,form:'sentence',seed:'2091',order:4,bridgeBreaks:[]};
 const forms=['sentence','dialogue','prose','poem','guwen','meta','nth','wenyan','auto'];
 const labelForm=f=>f==='auto'?'随选':label('form',f);
 const indexes=['零','一','二','三','四','五','六','七','八','九','十','十一','十二'];
 const ids={sentence:'apB',dialogue:'apB',prose:'apB',poem:'ch17',guwen:'ch16s2',meta:'ch16s3',nth:'ch16s4',wenyan:'ch16s1'};
 const digits=t=>[...String(t)].filter(x=>/[123]/.test(x)).map(Number);
 const words=t=>uniq(String(t||'').trim().split(/[\n\r\s，、,;；|]+/gu).filter(Boolean)).slice(0,161);
 function parse(p){
  let z={...base};for(let k of Object.keys(z)){
   if(!p.has(k)&&!(k==='bridgeBreaks'&&p.has('breaks')))continue;
   let x=p.get(k);
   if(sets.includes(k))z[k]=words(x);
   else if(k==='bridge')z[k]=x.includes('|')?x.split('|'):[...x];
   else if(k==='bridgeBreaks')z[k]=digits(p.get('breaks')||x||'');
   else if(k==='seed')z[k]=[...x].slice(0,240).join('')||base.seed;
   else if(['variant','order','density','sao','machine'].includes(k))z[k]=Math.round(clamp(x,...C.limits[k]));
   else if(lookup[k].has(x))z[k]=x
  }
  if(!p.has('form')&&(p.has('scene')||p.has('include')||p.has('bridge')||p.has('keep')))z.form='auto';
  if(z.form==='poem'){
   // An older zero-intensity poem could carry the household register in its link.
   if(z.sao===0&&z.register==='spoken')z.register='auto';
   z.sao=base.sao
  }
  return z
 }
 function state(o){
  let q={};for(let key of Object.keys(base)){
   let v=key==='sao'&&o.form==='poem'?C.limits.sao[1]:o[key];if(v==null||v===base[key])continue;
   if(key==='bridgeBreaks'){if(v.length&&o.bridge?.length)q.breaks=v.join('');continue}
   if(Array.isArray(v)){if(v.length)q[key]=v.join(key==='bridge'?(v.every(c=>[...c].length===1)?'':'|'):' ')}
   else q[key]=v
  }
  if(!q.form&&(q.scene||q.include||q.keep||q.bridge))q.form=o.form;
  return url('compose',q)
 }
 const markTitle=y=>labelForm(y.resolved.form)+' · '+y.title;
 const plain=y=>y.lines.map((z,i)=>((y.metrics.order>1&&(!i||y.lines[i-1].level!==z.level))?(i?'\n':'')+'〔'+indexes[z.level]+'阶〕\n':'')+(z.speaker?z.speaker+'　':'')+z.text).join('\n');
 const origin=y=>`《未来汉语：2050年中文推演》配套试写　·　${labelForm(y.resolved.form)}　·　算法拟例`;
 function wave(){
  let d=Array.from({length:16},(_,i)=>`<path d="M-5,${78+i*2.5} C110,${158-i*1.2},284,${3+i*8},390,${54+i*4} S550,${134+i},723,${35+i*4}" />`).join('');
  return `<svg viewBox="0 0 720 122" preserveAspectRatio="none" aria-hidden="true" class="proof-wave"><g fill="none" stroke="currentColor" stroke-width=".53">${d}</g></svg>`
 }
 function highlightText(t,spans=[]){
  let out='',last=0;
  for(let {start:a,end:b} of spans.slice().sort((a,b)=>a.start-b.start)){
   a=Math.max(a,0,last);b=Math.min(b,t.length);if(a>=b)continue;
   out+=h(t.slice(last,a))+'<mark>'+h(t.slice(a,b))+'</mark>';last=b
  }return out+h(t.slice(last))
 }
 // Line breaks affect presentation only. Keep quoted words, letter sequences
 // and registered terms together, prefer a pause, and avoid dangling punctuation.
 let zh;
 try{zh=new Intl.Segmenter('zh-Hans',{granularity:'word'})}catch{}
 function typeset(text,measure,width,terms=[]){
  if(!text||measure(text)<=width)return [text];
  let units=[...text],n=units.length,at=[0],points=[0],inside=new Set(),breaks=new Set();
  if(zh)for(let a of zh.segment(text))breaks.add(a.index);
  for(let w of terms)if(w&&w.length>1){
   for(let j=text.indexOf(w);j>=0;j=text.indexOf(w,j+w.length))for(let i=1;i<w.length;i++)inside.add(j+i)
  }
  for(let ch of units){at.push(at.at(-1)+ch.length);points.push(points.at(-1)+measure(ch))}
  function splitCost(k){
   if(k===n)return 0;
   let a=units[k-1],b=units[k];
   if(/[（“‘《「『〔【〈｛［(]/.test(a)||/[。；、，！？、．：”’」』）〕】〉》,.!?:;%)\]…]/.test(b))return 30000;
   if(inside.has(at[k])||/[0-9a-zA-Z]/.test(a)&&/[0-9a-zA-Z]/.test(b))return 2500;
   if(/[。！？；”」』]/.test(a))return 0;
   if(/[，、：]/.test(a))return 4;
   if(/[着了的地得吧呀嘞呢嘛么吗儿]/.test(b))return 86;
   if(/[的把或跟和将我从对第给那这]/.test(a))return 55;
   return !zh||breaks.has(at[k])?18:57
  }
  let cost=Array(n+1).fill(Infinity),prev=Array(n+1);cost[0]=0;
  for(let end=1;end<=n;end++){
   let fee=splitCost(end);
   for(let start=end-1;start>=0;start--){
    let value=(points[end]-points[start])/width;
    if(value>1&&start!==end-1)break;
    let penalty=cost[start]+43+Math.pow(1-value,2)*75+fee+(end-start===1?125:0);
    if(penalty<cost[end]){cost[end]=penalty;prev[end]=start}
   }
  }
  let rows=[];
  for(let end=n;end>0;end=prev[end])rows.unshift(text.slice(at[prev[end]],at[end]));
  return rows
 }
 function compose({p}){
  let o=parse(p),y,available,focus=-1,previous=[],future=[],details=true,alive=true;
  const seed=()=>String(Math.floor(Math.random()*900000+100000));
  const pitches=[
   ['sao','骚话浓淡',['不用','微露','适中','浓','尽兴'],'从普通说法到密用男域、女域的感觉词。即使不写骚话，也可从同一件事落笔。'],
   ['machine','机器话疏密',['不用','一句','简短','连用','密集'],'文字 AI 协作中用的短令。纸上的短令标作致华或屏上，跟人物当面说的话分开。']
  ];
  let recent=[];
  paint(`<section class="wrap subpage composing">
   ${heading('语言实验','试写 <span class="write-year">2050</span> 年中文','',`<div class="actions tight"><button class="hintlink" id="recipe">${icon('info',16)} 试写说明</button><a href="#examples" class="btn small">书中例句 ${icon('right',16)}</a></div>`)}
   <nav class="form-menu" aria-label="试写文体">${forms.map(x=>`<button type="button" data-form="${x}" title="${h(explain('form',x))}">${h(labelForm(x))}</button>`).join('')}</nav>
   <div class="write-mode row"><span id="formnote"></span><button id="edit-mobile" class="btn small">${icon('tune',16)} 调节</button></div>
   <div class="compose-grid">
    <div class="proof-col">
     <section class="palette" aria-label="按域试写">
      <div id="w-ribbon" role="group" aria-label="选择侧重的域。悬停、轻触或用左右方向键切换">${C.domains.map(x=>`<button type="button" data-lens="${x.id}" aria-label="${x.id==='auto'?'不限':h(x.label)}" title="${h(x.description)}">${x.id==='auto'?'不限':x.id==='coop'?'AI 协作':h(x.label)}</button>`).join('')}</div>
      <div class="two-tones">${pitches.map(([key,title,values,help])=>`<div class="pitch" data-voice="${key}">
        <label for="w-${key}">${title}</label><div class="dial">
         <div aria-hidden="true">${values.map((t,i)=>`<i style="--degree:${i*25}%"></i>`).join('')}</div>
         <input type="range" id="w-${key}" min="0" max="4" step="1" aria-describedby="hint-${key}" aria-controls="lines">
        </div><output for="w-${key}"></output><span hidden id="hint-${key}">${help}</span></div>`).join('')}
        <button class="natural" title="随场面和文体重配两档" aria-label="配回推荐浓淡" id="blend-auto">${icon('reset',14)}<span>随文体</span></button></div>
      <div id="blend-state" hidden>本稿按指定条件从全库取材。<button id="map-mode" class="textlink">换到语脉图试写</button>　可退回上一稿。</div>
     </section>
     <div class="row order-strip" hidden><label for="order">阶次 <output id="count-order"></output></label><input id="order" type="range" min="1" max="12" step="1"><div class="actions tight">${ib('minus','减一阶','id="dec-level"')}${ib('plus','加一阶','id="inc-level"')}</div></div>
     <div id="proof"></div>
     <div class="row proof-controls">
      <div class="actions tight">${ib('undo','上一稿','id="earlier"')}${ib('right','下一稿','id="later"')}<span class="micro" id="serial"></span></div>
      <div class="actions tight"><button class="btn" id="compare">同景换体</button><button class="btn fill" id="more">${icon('dice')} 换一稿</button></div>
     </div>
     <div id="notice" role="status"></div>
     <div class="notes-col"><div id="gloss"></div><div id="bridge-result"></div></div>
     <div id="var-box"></div>
    </div>
    <aside id="composer" aria-label="试写条件">
     <div class="row set-title"><h2>试写条件</h2><button class="hintlink" id="restore">${icon('reset',14)} 重置</button></div>
     <div class="write-pickers">${items.map((k,i)=>`<label><span>${['取材','场面','侧重的域','基本语域'][i]}</span><select id="w-${k}"></select></label>`).join('')}</div>
     <p id="scene-text"></p><aside id="entry-origin" hidden></aside>
     <div class="row measure"><span>篇幅</span><div class="tabs size-pick">${C.lengths.map(a=>`<button type="button" title="${h(a.description)}" data-len="${a.id}">${a.label}</button>`).join('')}</div></div>

     <div id="constraints"></div>
     <div class="pick-foot"><button class="btn" id="choose">${icon('plus',17)} 选词与用字表</button><button class="btn" id="bridge-btn">${icon('tiles',16)} 接四字</button></div>
     <details id="advanced"><summary>全库取材与复演</summary>
     <div class="row measure"><label for="howmany" title="提高域内特色用语被选中的权重">全库词频</label><input type="range" min="0" max="100" id="howmany"><output id="w-density"></output></div>
       <p>指定原库场面或特殊用词时，这一档调节域内用语的入选机会。调节不改变语脉图里的拟例。</p>
       <div class="row"><label>种子<input type="text" id="wseed" maxlength="240"></label>${ib('dice','换种子','id="roll"')}<label>变体号<input type="number" id="wid" min="0" max="2147483647"></label></div>
       <button class="btn small" id="reproduce">按编号复演</button>
       <p>保留种子、变体号和全部条件，便能复演这一稿。收藏会一并记下。</p></details>
     <button class="btn dense" id="done-mobile">回到试写 ${icon('up',15)}</button>
    </aside>
   </div>
   <section class="remixes"><div class="row"><h2>再试几种写法</h2><a href="#read/ch16" class="hintlink">第 16 章 ${icon('right',16)}</a></div>
   <div class="remix-grid">${[
    ['一封信，读四遍','从“等小宁回来”到“等。小宁，回来。”逐阶看谁在等谁。',{form:'nth',scene:'spacing',order:4}],
    ['收在一寸之间','从一只手和一块木料入诗，沿着纹路写身体怎样用力。',{form:'poem',seed:'2050'}],
    ['一阵雨有多真','独用的真与叠用的真，分配在两个人的问答里。',{form:'dialogue',scene:'rain',seed:'2050'}],
    ['旧语法里的新事物','诵读一段新文言，再用同一场面写一段新古文。',{form:'wenyan',scene:'rent'}]
   ].map(([a,b,x],i)=>`<a href="${h(state({...base,...x}))}"><small>${pad(i+1)}　${labelForm(x.form)}</small><h3>${a} ${icon('diag',16)}</h3><p>${b}</p></a>`).join('')}</div></section>
  </section>`);
  const proof=$('#proof'),notice=$('#notice'),formMenu=$('.form-menu'),panel=$('#composer'),variants=$('#var-box'),notes=$('#gloss');
  const metrics=document.createElement('canvas').getContext('2d');
  function fitProof(){
   if(!alive||!metrics||!y?.ok||y.resolved.form!=='sentence')return;
   for(let node of $$('.one-line .verse.v-syntax>span:only-child',proof)){
    if(node.querySelector('mark')||!node.clientWidth)continue;
    let v=y.lines[+node.parentElement.dataset.verse],txt=v.text,style=getComputedStyle(node);
    if(node.textContent!==txt)continue;
    const em=node.querySelector('em')?.textContent||'',left=em?txt.indexOf(em):-1,right=left+em.length;
    const gap=parseFloat(style.letterSpacing)||0;
    metrics.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
    let rows=typeset(txt,t=>metrics.measureText(t).width+gap*[...t].length,node.parentElement.clientWidth-2,v.terms);
    let start=0,result='';
    for(let row of rows){
     let end=start+row.length,a=Math.max(0,left-start),b=Math.min(row.length,right-start);
     let body=b>a?h(row.slice(0,a))+'<em>'+h(row.slice(a,b))+'</em>'+h(row.slice(b)):h(row);
     result+='<i class="phrase">'+body+'</i>';start=end
    }
    if(node.innerHTML!==result)node.innerHTML=result
   }
  }
  let reflowTicket=0;
  const refit=()=>{if(alive&&!reflowTicket)reflowTicket=requestAnimationFrame(()=>{reflowTicket=0;fitProof()})};
  on(window,'resize',refit);document.fonts.ready.then(refit);on(document.fonts,'loadingdone',refit);
  teardown(()=>{alive=false;cancelAnimationFrame(reflowTicket)});
  function message(t){notice.innerHTML=t?`<p>${h(t)}</p>`:''}
  const strip=$('#w-ribbon'),toneRack=$('.two-tones');
  let hovering,played=null,drag=null;
  function toneSync(){
    const chosen=y.ok?y.resolved:null,active=chosen?.atlas;
    const kind=chosen?.form||o.form,poem=kind==='poem';
    const cfg=F.intensity(o,chosen?.domain||o.domain,kind);
    $$('[data-lens]',strip).forEach(b=>{
     b.setAttribute('aria-pressed',o.domain===b.dataset.lens);
     b.classList.toggle('sampled',o.domain==='auto'&&chosen?.domain===b.dataset.lens)
    });
    const locked=!!(y.ok&&!active||o.bridge?.length||!y.ok&&(o.keep.length||o.include.length||o.exclude.length));
    $('#blend-state').hidden=!locked;toneRack.hidden=locked;
    for(const [key,title,values,help] of pitches){
     const el=$('#w-'+key),z=key==='sao'?cfg.s:cfg.m,group=el.closest('.pitch');
     const fixed=poem&&key==='sao',explanation='成熟骚诗的骚话浓淡固定为「尽兴」。';
     el.value=z;el.disabled=fixed;
     el.setAttribute('aria-valuetext',fixed?'尽兴，成熟骚诗固定档':values[z]+'，五档中第'+(z+1)+'档');
     group.classList.toggle('fixed-tone',fixed);group.title=fixed?explanation:'';
     $('#hint-'+key).textContent=fixed?explanation:help;
     group.style.setProperty('--pos',z*25+'%');
     group.querySelector('output').innerHTML=(fixed?'<svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round"><rect x="2.6" y="7" width="10.8" height="7.5" rx="1.5"/><path d="M4.6 7V5a3.4 3.4 0 0 1 6.8 0v2M8 10v1.6"/></svg>':'')+h(values[z])
    }
    const reset=$('#blend-auto');
    reset.classList.toggle('auto',(poem||o.sao<0)&&o.machine<0);
    reset.title=poem?'恢复机器话的推荐档，骚话保持尽兴':'随场面和文体重配两档';
    reset.setAttribute('aria-label',reset.title)
  }
  function endHover(){clearTimeout(hovering);hovering=null}
  function switchLens(id,method){
    endHover();
    if(method==='move'&&(o.bridge?.length||o.keep.length||o.include.length||o.exclude.length||o.prefer.length||o.scene!=='auto'||o.theme!=='auto'||o.register!=='auto'))return;
    if(o.domain===id&&y.ok&&y.resolved.atlas){
     if(method==='press')reroll();return
    }
    const release=o.scene!=='auto'||o.theme!=='auto'||o.register!=='auto';
    run({domain:id,scene:'auto',theme:'auto',register:'auto'},{msg:release?'改按域试写。按左箭头可回到刚才的条件。':''})
  }
  for(const b of $$('[data-lens]',strip)){
    const key=b.dataset.lens;
    b.onpointermove=e=>{
      if(e.pointerType!=='mouse'||e.buttons||o.domain===key||hovering||drag)return;
      hovering=setTimeout(()=>{switchLens(key,'move');if(o.domain===key)played=b},165)
    };
    b.onpointerleave=()=>{endHover();played=null};
    b.onclick=e=>{endHover();if(e.detail&&played===b){played=null;return}switchLens(key,'press')};
    b.onkeydown=e=>{
     const all=$$('[data-lens]',strip),i=all.indexOf(b),dir=({ArrowRight:1,ArrowLeft:-1,ArrowDown:5,ArrowUp:-5})[e.key];
     if(!dir&&!['Home','End'].includes(e.key))return;e.preventDefault();
     const next=all[e.key==='Home'?0:e.key==='End'?all.length-1:(i+dir+all.length)%all.length];
     next.focus({preventScroll:true});switchLens(next.dataset.lens,'key')
    }
  }
  $('#map-mode').onclick=()=>run({domain:o.domain,seed:o.seed,order:o.order,form:o.form,length:o.length,sao:o.sao,machine:o.machine},{replace:true});
  $('#blend-auto').onclick=()=>run($('#w-sao').disabled?{machine:-1}:{sao:-1,machine:-1},{keep:true});
  // One pointer gesture makes one undoable change, no matter how many stops it crossed.
  for(const [key]of pitches){
   const el=$('#w-'+key);
   const finish=()=>{if(drag?.key===key)drag=null};
   el.onpointerdown=()=>{if(el.disabled)return;drag={key,changed:false};endHover()};
   el.oninput=()=>{
    if(el.disabled){finish();toneSync();return}
    const next=+el.value;
    if(next===o[key])return;
    const store=!drag||!drag.changed;
    if(drag)drag.changed=true;
    run({[key]:next},{keep:true,track:store})
   };
   el.onchange=()=>{if(el.disabled){finish();toneSync();return}if(+el.value!==o[key]&&!(o[key]<0))run({[key]:+el.value},{keep:true});finish()};
   el.onpointercancel=el.onblur=el.onlostpointercapture=finish;
  }
  teardown(()=>{endHover();drag=null});
  function run(changes={},how={}){
   let n=how.replace?{...base,...changes}:{...o,...changes};
   // Keep the last editable tone for other forms, including after a poem reroll.
   if(n.form==='poem'&&how.track!==false)n.sao=o.sao;
   if(!how.keep&&changes.variant===undefined)n.variant=0;
   let alerts=[];
   if(how.flex){
    let test=F.match(n);
    if(!test.ok){
     for(let k of ['scene','register','domain','theme']){
      if(k===how.flex||n[k]==='auto')continue;
      let trial={...n,[k]:'auto'},a=F.match(trial);
      if(a.ok){n=trial;alerts.push(label(k,o[k]));break}
     }
     if(!F.match(n).ok)for(let k of ['scene','register','domain','theme']){
      if(k===how.flex||n[k]==='auto')continue;
      alerts.push(label(k,n[k]));n[k]='auto';if(F.match(n).ok)break
     }
    }
   }
   if(how.track!==false&&state(n)!==state(o)){previous.push(o);if(previous.length>90)previous.shift();future=[]}
   o=n;y=F.generate(o);available=F.match(o);focus=y.ok?Math.max(0,y.metrics.order>1?y.lines.length-1:y.resolved.atlas?y.lines.findIndex(v=>v.tag==='voice'):y.lines.findIndex(v=>v.terms.length&&v.via==='syntax')):-1;
   if(y.ok){
    let row={text:y.text,opts:o};recent=[row,...recent.filter(r=>r.text!==row.text)].slice(0,10)
   }
   let key=state(o);if(key!==hash().full)replace(key);
   setTitle(y.ok?markTitle(y):'试写');variants.innerHTML='';sync();show();
   let msg=[];if(alerts.length)msg.push('已放开不相容的条件「'+alerts.join('、')+'」。');
   message([...msg,...(y.warnings||[]),how.msg].filter(Boolean).join('　'))
  }
  function sync(){
   toneSync();
   $$('[data-form]').forEach(b=>b.setAttribute('aria-pressed',o.form===b.dataset.form));
   let kind=y.ok?y.resolved.form:o.form;
   $('#formnote').innerHTML=h(explain('form',o.form))+' <a href="#read/'+(ids[kind]||'ch16')+'" class="textlink">读原章 '+icon('diag',13)+'</a>';
   for(let k of items){
    let valid=new Set((available[k+'s']||[]).map(x=>x.id)),el=$('#w-'+k),arr=C[k+'s'].filter(z=>valid.has(z.id)||z.id===o[k]||z.id==='auto');
    if(k==='scene'){
     const opt=arr.filter(x=>x.id!=='auto'),groups=[['atlas','语脉图 · 可换文体'],[false,'全库 · 可换文体'],[true,'独立例句']];
     el.innerHTML=options(arr.slice(0,1),o.scene)+groups.map(([b,a])=>{
      let sub=opt.filter(x=>b==='atlas'?x.atlas:!x.atlas&&x.standalone===b);
      return sub.length?' <optgroup label="'+a+'">'+options(sub,o.scene)+'</optgroup>':''
     }).join('')
    }else el.innerHTML=options(arr,o[k]);
    el.title=explain(k,o[k]);
   }
   let scene=y.ok?y.resolved.scene:o.scene;
   $('#scene-text').innerHTML=scene==='auto'?'':`<b>${h(label('scene',scene))}</b>　${h(explain('scene',scene))} ${y.ok?`<button class="textlink" id="lockscene">${o.scene==='auto'?'固定场面':'解除固定'}</button>`:''}`;
   const parent=y.ok&&y.resolved.atlas?F.parentPhrases(scene):[];
   const panelSource=$('#entry-origin');panelSource.hidden=!parent.length;
   panelSource.innerHTML=parent.length?`<small>语脉图里的原句</small>${parent.map(text=>{
     const i=AtlasData.items.findIndex(x=>x[2]==='usage'&&x[0]===text);
     return i<0?'':`<a class="seedline" href="${url('atlas',{i})}">${h(text)} ${icon('diag',13)}</a>`
   }).join('')}`:'';
   let order=o.form==='nth';$('.order-strip').hidden=!order;$('#order').value=o.order;$('#count-order').textContent=indexes[o.order]+'阶';
   $('#dec-level').disabled=o.order<=1;$('#inc-level').disabled=o.order>=12;
   $('#howmany').value=o.density;$('#w-density').textContent=o.density;
   $$('[data-len]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.len===o.length));
   let tags={include:'必用',keep:'保留',prefer:'优先',exclude:'避开',bridge:'四字'};
   $('#constraints').innerHTML=[...sets,'bridge'].filter(k=>o[k].length).map(k=>{
    let arr=k==='bridge'?[o[k].join('')]:o[k];
    return `<div><span>${tags[k]}</span>${arr.slice(0,6).map((w,i)=>`<button class="del-word" data-field="${k}" data-ind="${i}" aria-label="去掉${h(w)}">${h(w)} ${icon('cross',12)}</button>`).join('')}${arr.length>6?`<button class="textlink" data-choose>另 ${arr.length-6} 个</button>`:''}</div>`
   }).join('');
   $('#earlier').disabled=!previous.length;$('#later').disabled=!future.length;
   $('#serial').textContent='第 '+(previous.length+1)+' 稿';
   $('#wid').value=o.variant;$('#wseed').value=o.seed;$('#compare').disabled=$('#more').disabled=!y.ok
  }

  function show(){
   notes.innerHTML='';$('#bridge-result').innerHTML='';
   if(!y.ok){
    proof.innerHTML=`<div class="proof-fail"><div class="over">条件暂不相容</div><h2>暂时没有合适的写法</h2>${y.issues.map(t=>'<p>'+h(t)+'</p>').join('')}
    <div class="actions"><button class="btn dense" data-choose>重选用词</button><button class="btn" id="loosen">只限定用词</button><button class="hintlink" data-restore>重新开始</button></div></div>`;return
   }
   let kind=y.resolved.form,short=kind==='sentence';
   proof.innerHTML=`<article class="proof-page ${short?'one-line':'many-lines'}" data-style="${kind}">
    <div class="row proof-top"><div class="proof-meta"><span class="paper-seal">拟</span>${h(labelForm(kind))} <i></i> ${h(label('domain',y.resolved.domain))} <i></i> ${h(label('register',y.resolved.register))}</div>
     <div class="actions">${markBtn(state(o),markTitle(y),y.text,'试写')}${ib('clip','复制文字','id="plain-copy"',17)}${ib('share','复制复演链接','id="share-trial"',17)}${ib('save','保存试写','id="save-trial"',18)}</div></div>
    <div class="paper-interior">
     ${!short?`<h2>${h(y.title)}</h2>`:''}
     <div id="lines" aria-label="逐句试读" aria-live="polite" aria-atomic="true"></div>
    </div>
    <div class="row proof-bottom"><span>算法试写　·　${y.metrics.han} 字</span><button class="hintlink" id="details" aria-pressed="${details}">${icon('note',15)} ${details?'收起批注':'逐句批注'}</button></div>${wave()}
   </article>`;
   note();
   if(y.bridge?.ok){
    let b=y.bridge,text=b.input,br=b.breaks.join(''),target=b.units.length===4&&[...text].length!==4?url('four',{text:b.units.join('|'),breaks:br}):url('four',{text,breaks:br});
    $('#bridge-result').innerHTML=`<aside class="bridge-report"><div class="row"><h3>${h(text)}</h3><span class="tag">${{embedded:'原句用词',opening:'另起一句',inscription:'保留题签',notation:'分析短记'}[b.position]}</span></div>
      ${b.notes.map(t=>'<p>'+h(t)+'</p>').join('')}<a class="textlink" href="${h(sibling+target)}">到字素站看这四格 ${icon('diag',15)}</a></aside>`
   }
  }
  function note(backFocus=false){
   let a=y.lines[focus],tMap=new Map(),multi=y.metrics.order>1;
   if(details&&a.target&&a.targetSpans?.length){
    let start=y.lines.findIndex((v,i)=>i<focus&&v.level===a.level-1&&v.via==='syntax'),source=y.lines.slice(0,focus).map((v,i)=>[i,v]).filter(([i,v])=>i>=start&&v.level===a.level-1&&v.via==='syntax');
    let off=0;
    for(let [i,v] of source){
     let j=a.target.indexOf(v.text,off);
     if(j<0)continue;let spans=a.targetSpans.map(x=>({start:x.start-j,end:x.end-j}));
     if(spans.some(x=>x.end>0&&x.start<v.text.length))tMap.set(i,spans);off=j+v.text.length
    }
   }
   const nameCount=Math.max(0,...y.lines.map(v=>Array.from(v.speaker||'').length));
   $('#lines').style.setProperty('--speaker-width',(nameCount*1.04+.1).toFixed(2)+'em');
   $('#lines').innerHTML=y.lines.map((v,i)=>{
    let lead=multi&&(!i||y.lines[i-1].level!==v.level);
    let txt=tMap.has(i)?highlightText(v.text,tMap.get(i)):h(v.text);
    if(!multi&&y.resolved.form==='sentence'&&v.via==='syntax'&&details&&v.terms.length){
     let item=v.terms.slice().sort((x,z)=>z.length-x.length)[0],j=v.text.indexOf(item);
     if(j>=0)txt=h(v.text.slice(0,j))+'<em>'+h(item)+'</em>'+h(v.text.slice(j+item.length))
    }
    return (lead?`<div class="level-chip">${indexes[v.level]}阶 ${v.level>1?'· 评'+indexes[v.level-1]+'阶':''}</div>`:'')+`<button data-verse="${i}" data-part="${h(v.tag||'text')}" class="verse v-${h(v.via)}${tMap.has(i)?' v-target':''}" aria-pressed="${details&&focus===i}">${v.speaker?'<span>'+h(v.speaker)+'</span>':''}<span>${txt}</span></button>`
   }).join('');
   fitProof();
   let tag=$('#details');tag.setAttribute('aria-pressed',details);tag.innerHTML=icon('note',15)+(details?' 收起批注':' 逐句批注');
   if(backFocus)$('[data-verse="'+focus+'"]').focus({preventScroll:true});
   if(!details){notes.innerHTML='';return}
   let terms=uniq(a.terms),other=y.terms.filter(t=>!terms.includes(t));
   let nth=multi&&a.target;
   let explainWord=w=>`<span class="word-tool"><a href="${h(lex(w))}" title="${h(explain('lexeme',w)||'在词典中查找')}">${h(w)}</a> <button data-keep="${h(w)}" aria-pressed="${o.keep.includes(w)}" title="${o.keep.includes(w)?'取消保留':'换稿时保留'}" aria-label="保留${h(w)}">${icon(o.keep.includes(w)?'check':'plus',14)}</button></span>`;
   notes.innerHTML=`<div class="gloss-in"><div class="row"><div class="over">${nth?'评的是哪一个字':'这一句怎样写成'}</div>
      ${y.lines.length>1?`<div class="actions tight">${ib('back','批注上一行','data-shift="-1" '+(focus<=0?'disabled':''),16)}
       <span class="micro">${pad(focus+1)} / ${pad(y.lines.length)}</span>${ib('next','批注下一行','data-shift="1" '+(focus>=y.lines.length-1?'disabled':''),16)}</div>`:''}</div>
     ${nth?`<blockquote>${highlightText(a.target,a.targetSpans)}</blockquote>`:''}
     <p>${h(a.note||'点选正文里的另一行，查看它的用字。')}</p>
     ${terms.length||other.length?`<div class="word-tools">${terms.map(explainWord).join('')}${other.length?`<details><summary>全篇另有 ${other.length} 项</summary><div>${other.map(explainWord).join('')}</div></details>`:''}</div>
     <small>点词查词典，点 ＋ 在下一稿保留。</small>`:''}
     ${multi?`<div class="row step-links"><a href="#read/ch16s4" class="textlink">阶次如何成立 ${icon('diag',15)}</a>${y.metrics.order<12?`<button class="btn small" id="follow">再评一阶 ${icon('right',16)}</button>`:''}</div>`:''}
    </div>`
  }
  function reroll(){
   let vv=F.variants(o,5).filter(v=>v.ok&&v.text!==y.text);
   let v=vv.find(x=>!recent.some(b=>b.text===x.text))||vv[0];
   if(!v){message('这组条件下暂未找到不同的写法。试着放开场面、增加篇幅或减少必用词。');return}
   run(v.options,{replace:true,keep:true})
  }
  function compare(){
   let opt={...o,scene:y.resolved.scene,register:'auto',domain:'auto',theme:'auto'};
   let drafts=forms.filter(k=>k!==y.resolved.form&&k!=='auto').map(k=>F.generate({...opt,form:k})).filter(z=>z.ok&&z.resolved.scene===opt.scene);
   let alternatives=false;
   if(!drafts.length){alternatives=true;drafts=F.variants(opt,4).filter(z=>z.ok&&z.text!==y.text)}
   if(!drafts.length){message('这个场面只有一种相容的写法。可选「可换文体」下的场面或先解开用词限制。');return}
   let pool=[y,...drafts],other=1;
   modal('同一场面 · '+label('scene',opt.scene),`<div id="compare-set" class="tabs">${drafts.map((z,i)=>`<button data-group-index="${i+1}" class="tab">${alternatives?'变体 '+(i+1):labelForm(z.resolved.form)}</button>`).join('')}</div><div class="pair-text"><article></article><article></article></div>
   <div class="row"><div class="smalltext">${alternatives?'这一场面可比较不同写法。':'保留同一场面与用词限制，按文体重选语域。'}</div><button class="btn fill" id="accept-other">采用对读稿 ${icon('right',15)}</button></div>`,{cls:'wide-compare'});
   function refit(){
    $$('[data-group-index]',popup).forEach(el=>el.setAttribute('aria-pressed',+el.dataset.groupIndex===other));
    $$('.pair-text article',popup).forEach((el,i)=>{let z=i?pool[other]:pool[0];el.innerHTML=`<small>${i?'对读':'原稿'}　·　${labelForm(z.resolved.form)}</small><p>${h(plain(z))}</p>`})
   }refit();$('#compare-set').onclick=e=>{let b=e.target.closest('[data-group-index]');if(b){other=+b.dataset.groupIndex;refit()}};
   $('#accept-other').onclick=()=>{close();run(pool[other].options,{replace:true,keep:true})}
  }
  function choose(){
   let preset={};sets.forEach(k=>preset[k]=o[k].join(' '));
   let chosen='include',what='all';
   modal('选词与用字表',`<div class="word-box"><p>点选一栏，再点词。也可手填，用空格分开。必用与保留合计最多 12 项。</p>
    <div class="choose-words">${sets.map((k,i)=>`<label>${['必用','保留','优先','避开'][i]}<input type="text" autocomplete="off" data-input="${k}" placeholder="${['须在原句中成立','换稿仍有这个词','尽量选用','可见文字均避开'][i]}" value="${h(preset[k])}"></label>`).join('')}</div>
    <div class="row search-in"><input type="search" id="wq" placeholder="查词、释义" aria-label="在用词表里查找"><select id="wfilter" aria-label="选词范围"><option value="all">当前可用</option><option value="any">全部词</option><option value="cover">封面词</option></select></div>
    <div id="available-words"></div><div class="smalltext" id="tip-word"></div>
    <details class="intake"><summary>导入一段文字或自己的用字表</summary>
      <p>原文只在当前页面检查。导入的可用词会并入“优先”，保存链接时可见这些词。</p>
      <textarea id="source-raw" rows="3" placeholder="粘贴一段话，或【主库】【副库】【组合】分行的用字表"></textarea>
      <input id="tfile" type="file" accept="text/plain,.txt,.md,.csv,.tsv"><button class="btn small" id="inspect">查用字</button>
      <div id="found-reading"></div></details>
    <div id="w-issues" class="smalltext" role="status"></div>
    <div class="row choices-tail"><button class="hintlink" id="reset-words">全部清空</button><button class="btn fill" id="use-words">按这些词试写 ${icon('right',15)}</button></div>
   </div>`,{cls:'word-choice'});
   const input=k=>$('[data-input="'+k+'"]',popup),values=()=>Object.fromEntries(sets.map(k=>[k,words(input(k).value)]));
   function active(k){chosen=k;$$('[data-input]',popup).forEach(b=>b.parentElement.classList.toggle('chosen',b.dataset.input===k))}
   function list(){
    const area=$('#available-words'),q=norm($('#wq').value),cfg={...o,...values()},sel=cfg[chosen],m=F.match(cfg),inside=new Set(m.lexemes.map(x=>x.id));
    let arr=what==='cover'?cover:what==='all'?m.lexemes.map(x=>x.id):C.lexemes.map(x=>x.id);
    area.innerHTML=arr.filter(t=>!q||norm(t+explain('lexeme',t)).includes(q)).map(t=>`<button title="${h(explain('lexeme',t)||'从封面带入试写')}" data-w="${h(t)}" aria-pressed="${sel.includes(t)}" class="${inside.has(t)?'':'inexact'}">${h(t)}</button>`).join('')||'<span class="smalltext">没有匹配。可换到全部词查找。</span>';
    $('#w-issues').textContent=m.ok?'':m.issues.join('　');
    $('#tip-word').textContent='当前栏为「'+['必用','保留','优先','避开'][sets.indexOf(chosen)]+'」。'+(what!=='all'?'虚线词可能需要放宽其他条件。':'悬停或聚焦查看释义。')
   }
   function insert(t){
    let z=values()[chosen];if(z.includes(t))z=z.filter(x=>x!==t);else z.push(t);
    input(chosen).value=z.join(' ');list()
   }
   const cover='神游 试活 认人句 留生 软约 回纸 凝虚 预过 冰蓝柔韧 预活 亲想 落声 真真了 舒嫩 破壳 识海 想 游游地酥 退润 软看 预悔 凝实 作骚 归身 闷骚骚的 别把今天存成我 回鲜 勾熟漂亮 又游了 试收 借懂 首听 破境'.split(' ');
   $$('[data-input]',popup).forEach(el=>{el.onfocus=()=>{active(el.dataset.input);list()};el.oninput=list});
   $('#wq').oninput=list;$('#wfilter').onchange=e=>{what=e.target.value;list()};
   $('#available-words').onclick=e=>{let b=e.target.closest('button');if(b)insert(b.dataset.w)};
   function info(e){let b=e.target.closest('[data-w]');if(b)$('#tip-word').textContent=b.dataset.w+'　'+(explain('lexeme',b.dataset.w)||'见书中例句与用法。')}
   $('#available-words').onfocusin=info;$('#available-words').onpointerover=info;
   $('#reset-words').onclick=()=>{sets.forEach(k=>input(k).value='');list()};
   $('#use-words').onclick=()=>{let t=values();close();run(t)};
   function inspect(){
    let a=F.inspect($('#source-raw').value);
    $('#found-reading').innerHTML=`<div class="smalltext">${a.length} 字　·　命中字素 ${a.units.length} 次　·　可选 ${a.suggestions.length} 项</div><p>${h(a.suggestions.slice(0,160).join('　')||'未识别出本机试写可用的词。')}</p>${a.suggestions.length?'<button id="adopt" class="btn small">并入优先栏</button>':''}`;
    let add=$('#adopt');if(add)add.onclick=()=>{active('prefer');input('prefer').value=uniq([...values().prefer,...a.suggestions]).slice(0,160).join(' ');list();input('prefer').focus()}
   }
   $('#inspect').onclick=inspect;$('#tfile').onchange=async e=>{
    let f=e.target.files[0],el=$('#source-raw');if(!f)return;
    if(f.size>1e6){$('#found-reading').textContent='文件过大，请摘取一段小于 1 MB 的文字。';return}
    try{let t=await f.text();if(el.isConnected){el.value=t.slice(0,200000);inspect()}}catch{if(el.isConnected)$('#found-reading').textContent='文件无法读取。可直接粘贴文字。'}
   };active(chosen);list()
  }

  function bridge(){
   modal('从四格到一句话',`<div class="bridge-edit"><p>顺次输入四个字。一个单位占两个汉字时，可用空格隔开四个单位。句界留在原处。</p>
   <div class="bridge-field"><input id="fromTape" type="text" maxlength="48" autocomplete="off" aria-label="四格内容" value="${h(o.bridge.length?o.bridge.join(' '):'勾熟漂亮')}"></div>
   <div class="tabs">${['冰蓝柔韧','手留眼走','在漂。亮的','勾 漂亮 熟 滑'].map((v,i)=>`<button class="tab" data-b="${i}">${v}</button>`).join('')}</div>
   <fieldset><legend>在第几格后断句</legend>${[1,2,3].map(i=>`<label><input type="checkbox" data-gap="${i}" ${o.bridgeBreaks.includes(i)?'checked':''}>${indexes[i]}</label>`).join('')}</fieldset>
   <div id="licence"></div><div class="row"><button class="hintlink" id="off-tape">取消接入</button><button class="btn fill" id="on-tape">接到试写 ${icon('right',16)}</button></div></div>`,{focus:'#fromTape'});
   const read=()=>{let val=$('#fromTape').value.trim(),units=/[\s|]/.test(val)?val.split(/[\s|]+/):[...val],br=$$('[data-gap]:checked').map(v=>+v.dataset.gap);return {bridge:units,bridgeBreaks:br}};
   function result(){
    let cfg=read(),b=F.bridge(cfg.bridge,cfg.bridgeBreaks);
    $('#licence').innerHTML=b.ok?`<div class="row"><b>${b.mode==='syntax'?'有适配的句法位置':'只作题签或引语'}</b><a class="textlink" href="${h(sibling+url('four',{text:cfg.bridge.join(cfg.bridge.some(x=>[...x].length>1)?'|':''),breaks:cfg.bridgeBreaks.join('')}))}">字素实验 ${icon('diag',14)}</a></div><p>${h(b.notes.join('　'))}</p>`:`<p>${h(b.issues.join('　')||'请给出四格内容。')}</p>`;
    $('#on-tape').disabled=!b.ok
   }
   $$('[data-b]',popup).forEach(el=>el.onclick=()=>{
    $('#fromTape').value=el.textContent.replace('。','');
    $$('[data-gap]').forEach(g=>g.checked=el.dataset.b==='2'&&g.dataset.gap==='2');result()
   });
   $('#fromTape').oninput=result;$$('[data-gap]').forEach(b=>b.onchange=result);
   $('#off-tape').onclick=()=>{close();run({bridge:[],bridgeBreaks:[]})};
   $('#on-tape').onclick=()=>{let x=read();close();run(x)};
   result()
  }
  function manual(){
   modal('试写说明',`<div class="manual write-help"><p>这里试写的是书中推演的 2050 年中文。每次从同一场面成立的语句里抽取、变换、衔接。点任一行，可读这一行的用字说明。</p><h3>从语脉图试写</h3><p>选定文体，指针在域名上稍停，或轻触域名，眼前就换一稿。用方向键也可逐域对照。再次点同一域可以换景。固定了场面或用词时，只点击才会换域。</p><p>“骚话浓淡”只改男域、女域的感觉说法。“机器话疏密”另调发给文字 AI 的指令。成熟骚诗的骚话固定在“尽兴”档，机器话仍可调。换回其他文体，骚话滑杆重新开放。各档依语境拟定，不表示字数百分比。“随文体”恢复可调项的推荐值。侧栏列出有关的语脉图原句，点击可回看它在词云中的位置。</p>
    <h3>从一阶到多阶</h3><p>新古文用极少的字压进动作、感觉与判断。二阶取一阶的原话作对象。再上去一阶，便改评刚才那句评论。点一行，上一阶中实际被评的字就会亮起来。这里演到十二阶。新文言另循文言的句法。</p>
    <h3>同景换体</h3><p>语脉图的 ${C.stats.atlas} 个场面之外，全库另有 ${C.stats.scenes} 个场面能保留人物、物件和主要事件来换文体。另有 ${C.stats.sentences} 组独立例句。换稿时可以固定场面，或把字词留在保留栏。先选取材、观察角度、语域，再选场面，可以缩小范围。</p>
    <h3>字和词</h3><p>“接四字”接收字素站的四格。原话中有适当的用法时，四格可以落进句子。其余保留作题签、短记，写出字面并不等于已经成词。必用项须在实际语句中成立。</p>
    <p>生成器仅在本机运行。试写与书中原例分开，正文可在<a href="#examples" class="textlink">例句库</a>核对。选词、种子和四格会写入复演链接。不要放入私人内容。</p></div>`)
  }
  async function save(){
   let v=y,ref=state(o),label=markTitle(v);
   modal('保存这一稿',`<div class="proof-save"><h3>${h(label)}</h3><p>${h(origin(v))}</p>
    <div class="actions"><button class="btn fill" id="png-out">${icon('save',16)} 图笺 PNG</button><button class="btn" id="txt-out">纯文本</button><button class="btn" id="md-out">正文与批注 MD</button></div><div id="art-preview"></div></div>`);
   $('#txt-out').onclick=()=>file(label+'.txt',label+'\n\n'+plain(v)+'\n\n'+origin(v)+'\n');
   $('#md-out').onclick=()=>file(label+'.md','# '+label+'\n\n'+origin(v)+'\n\n'+plain(v).split('\n').join('  \n')+'\n\n## 逐句批注\n\n'+v.lines.map((z,i)=>pad(i+1)+'. '+z.text+(z.targetTerm?'　〔评 “'+[z.targetTerm,z.targetPair].filter(Boolean).join('”“')+'”〕':'')+'  \n   '+z.note).join('\n\n')+'\n\n'+(v.bridge?v.bridge.notes.join('\n\n')+'\n\n':'')+'## 复演\n\n在本站打开以下片段\n\n    '+ref+'\n');
   let target=$('#art-preview'),b=$('#png-out');
   try{
    await document.fonts.ready;
    if(!alive||!b.isConnected)return;
    let sheet=card(v);target.append(sheet);
    b.onclick=()=>sheet.toBlob(blob=>{if(blob)file(label+'.png',blob);else say('当前浏览器不能导出这张图。')})
   }catch{b.disabled=true;target.textContent='当前浏览器不能导出这张图。'}
  }
  function card(v){
   let c=document.createElement('canvas'),ctx=c.getContext('2d'),a=plain(v),single=v.resolved.form==='sentence',W=1320,fs=single?70:a.length<140?48:41,row=fs*1.78,body=`${single?600:400} ${fs}px Song,serif`,cols=[];
   ctx.font=body;
   for(let line of a.split('\n')){
    if(line)cols.push(...typeset(line,x=>ctx.measureText(x).width,W-270,v.terms));
    else cols.push('')
   }
   let y0=single?315:300,H=Math.max(single?1050:1340,Math.ceil(y0+cols.length*row+235));
   const style=getComputedStyle(document.documentElement),inkOf=k=>style.getPropertyValue(k).trim();
   c.width=W;c.height=H;ctx.fillStyle=inkOf('--paper');ctx.fillRect(0,0,W,H);
   ctx.strokeStyle=inkOf('--line');ctx.lineWidth=2;ctx.strokeRect(46,46,W-92,H-92);
   ctx.fillStyle=inkOf('--brand');ctx.beginPath();ctx.arc(158,147,44,0,Math.PI*2);ctx.fill();
   ctx.fillStyle=inkOf('--on');ctx.font='600 47px Song';ctx.fillText('拟',134,163);
   ctx.fillStyle=inkOf('--ink');ctx.font='600 38px Song';ctx.fillText('未来汉语',230,146);
   ctx.fillStyle=inkOf('--muted');ctx.font='27px Hei';ctx.fillText('2050 年中文推演',230,186);
   ctx.textAlign='right';ctx.fillText(labelForm(v.resolved.form)+'　／　'+label('domain',v.resolved.domain),W-117,152);ctx.textAlign='left';
   ctx.fillStyle=inkOf('--ink');ctx.font=body;
   let top=single?(H-cols.length*row)/2+fs*.9:y0;
   for(let i=0;i<cols.length;i++){
    let z=cols[i];ctx.fillStyle=/^〔.*阶〕$/.test(z)?inkOf('--accent'):inkOf('--ink');
    ctx.fillText(z,131,top+i*row,W-256)
   }
   ctx.lineWidth=1;ctx.strokeStyle='#46738b8a';for(let i=0;i<23;i++){ctx.beginPath();ctx.moveTo(46,H-136+i*3);ctx.bezierCurveTo(600,H-6-i*10,890,H-310+i*6,W-46,H-205+i*5);ctx.stroke()}
   ctx.font='25px Hei';ctx.fillStyle=inkOf('--tint');ctx.fillText('陈文戈 著　·　配套试写　／　算法拟例',122,H-190);
   return c
  }
  function earlier(a,b){if(!a.length)return;let v=a.pop();b.push(o);run(v,{replace:true,track:false,keep:true})}
  function resume(){
   let ref={seed:$('#wseed').value.trim()||base.seed,variant:Math.round(clamp($('#wid').value,...C.limits.variant))};
   run(ref,{keep:true})
  }
  function changeOrder(z){
   if(z>=1&&z<=12)run({order:z,form:'nth'},{keep:true})
  }
  formMenu.onclick=e=>{let el=e.target.closest('[data-form]');if(el&&o.form!==el.dataset.form)run({form:el.dataset.form},{flex:'form',keep:y.ok&&y.resolved.atlas||['guwen','meta','nth'].includes(el.dataset.form)&&['guwen','meta','nth'].includes(o.form)})};
  for(let k of items)$('#w-'+k).onchange=e=>run({[k]:e.target.value},{flex:k});
  $$('[data-len]').forEach(el=>el.onclick=()=>run({length:el.dataset.len},{keep:true}));
  $('#howmany').oninput=e=>{$('#w-density').textContent=e.target.value};
  $('#howmany').onchange=e=>run({density:+e.target.value},{keep:true});
  $('#order').oninput=e=>{$('#count-order').textContent=indexes[e.target.value]+'阶'};
  $('#order').onchange=e=>changeOrder(+e.target.value);
  $('#dec-level').onclick=()=>changeOrder(o.order-1);$('#inc-level').onclick=()=>changeOrder(o.order+1);
  $('#recipe').onclick=manual;$('#choose').onclick=choose;$('#bridge-btn').onclick=bridge;
  $('#earlier').onclick=()=>earlier(previous,future);$('#later').onclick=()=>earlier(future,previous);
  $('#more').onclick=reroll;$('#compare').onclick=compare;$('#roll').onclick=()=>run({seed:seed()});
  $('#reproduce').onclick=resume;$('#advanced').onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('input'))resume()};
  $('#edit-mobile').onclick=()=>panel.scrollIntoView({block:'start'});$('#done-mobile').onclick=()=>$('.proof-col').scrollIntoView({block:'start'});
  on(main,'click',e=>{
   let el=e.target.closest('button');if(!el)return;
   let a=el.dataset;
   if(el.hasAttribute('data-choose'))choose();
   if(el.id==='restore'||el.hasAttribute('data-restore'))run(base,{replace:true});
   if(el.id==='loosen')run({scene:'auto',register:'auto',form:'auto',theme:'auto',domain:'auto',length:'medium'});
   if(a.field){let k=a.field;run(k==='bridge'?{bridge:[],bridgeBreaks:[]}:{[k]:o[k].filter((_,i)=>i!==+a.ind)},{keep:true})}
   if(el.id==='lockscene')run({scene:o.scene==='auto'?y.resolved.scene:'auto'},{keep:true});
   if(!y.ok)return;
   if(el.id==='details'){details=!details;note()}
   if(el.id==='plain-copy')copy(plain(y));if(el.id==='share-trial')linkHere(state(o));
   if(el.id==='save-trial')save();
   if(a.verse!==undefined||a.shift){focus=a.shift?clamp(focus+ +a.shift,0,y.lines.length-1):+a.verse;details=true;note(a.verse!==undefined)}
   if(a.keep){
    let z=uniq([...o.keep,a.keep]);if(o.keep.includes(a.keep))z=o.keep.filter(x=>x!==a.keep);
    if(uniq([...z,...o.include]).length>12){say('保留和必用合计最多 12 个');return}
    let n={...o,keep:z};if(!F.match(n).ok){say('当前条件下不能单独固定这个词');return}
    run(n,{replace:true,keep:true,msg:z.includes(a.keep)?'已按保留条件重新试写。':'已取消保留。'})
   }
   if(el.id==='follow')changeOrder(y.metrics.order+1)
  });
  run(o,{replace:true,track:false,keep:true})
 }
 add('compose','试写',compose);L.replay=state
})(Lab);
