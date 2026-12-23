/* Shared reader. Every excerpt is taken from a final-edition block; the two
   books are independently usable. Timings retain integer sample counts. */
'use strict';
((L)=>{
 const {cn,h,icon,ib,pad,sum,heading,paint,pill,inline,markBtn,main,on,add,$,$$,sibling,linkHere,setTitle,url,replace,file,navTo,say}=L;
 const {pairs,samples}=window.Paired;
 const path=(lang,to)=>((lang==='c')===cn?'':sibling)+'#'+to;
 const read=(lang,to)=>path(lang,'read/'+to);
 const cname=['未来汉语','基于字素的意识生成理论'];
 const tabs=id=>`<div class="tabs" role="group" aria-label="两书互读">${pill('#cross','对读十六题',id==='cross')}${pill('#measure','字数与读时',id==='measure')}</div>`;
 const groups=['字与感觉','时间与记忆','词与行动','从用句到成篇'];
 const hop=(lang,link,label)=>`<a class="textlink" href="${h(path(lang,link))}">${h(label)} ${icon((lang==='c')===cn?'right':'diag',15)}</a>`;
 function inlet(){
  return `<div class="joint-inlet"><a href="#cross"><b>两书互读</b><span>同一道问题，两部书里的十六组对照。</span>${icon('right',19)}</a><a href="#measure"><b>字数与读时</b><span>十组简文和详文，选段复算。</span>${icon('right',19)}</a></div>`
 }
 L.jointInlet=inlet;
 function spread({args}){
  const j=Math.max(0,pairs.findIndex(a=>a.id===args[0])), q=pairs[j], state='#cross/'+q.id;
  const nav=(d)=>{let k=(j+d+pairs.length)%pairs.length,v=pairs[k];return `<a class="hintlink" href="#cross/${v.id}">${d<0?icon('left',16):''}${pad(k+1)}　${h(v.name)} ${d>0?icon('right',16):''}</a>`};
  const side=(lang,i)=>{
   let v=q[lang],local=cn===(lang==='c');
   return `<article class="side-${lang}"><header><a href="${h(read(lang,v.target))}"><b>${cname[i]}</b> ${icon(local?'right':'diag',17)}</a>
    <small>${h(v.label)}　·　书页 ${h(v.page)}</small></header>
    <blockquote>${v.text.map(t=>`<p>${inline(t,false,false).replace(/\n/g,'<br>')}</p>`).join('')}</blockquote>
    <a href="${h(read(lang,v.target))}" class="spread-chapter">${h(v.name)} ${icon(local?'right':'diag',15)}</a></article>`
  };
  setTitle(q.name+' · 两书互读');
  paint(`<div class="wrap subpage common-lab">
    ${heading('两书之间','两书互读','',tabs('cross'))}
    <div class="spread-layout">
    <aside class="spread-choices" aria-label="选择对读问题">
    <label>对读题目 <select id="pair-select">${pairs.map((v,i)=>`<option value="${v.id}" ${i===j?'selected':''}>${pad(i+1)}　${h(v.name)}</option>`).join('')}</select></label>
    <div>${groups.map((group,g)=>`<section><h2>${group}</h2>${pairs.slice(g*4,g*4+4).map((v,i)=>`<a href="#cross/${v.id}" ${q===v?'aria-current="page"':''}><span>${pad(g*4+i+1)}</span>${h(v.name)}</a>`).join('')}</section>`).join('')}</div></aside>
    <section class="spread-body">
     <div class="row spread-first"><span class="over">${pad(j+1)} / 16　${groups[Math.floor(j/4)]}</span>
     <div class="actions">${markBtn(state,q.name,q.question,'两书互读')}${ib('share','复制对读链接','data-share')}</div></div>
     <h2>${h(q.question)}</h2>
     <div class="spread-excerpts">${side('c',0)}${side('t',1)}</div>
     <div class="spread-note"><h3>对读</h3><p>${h(q.prompt)}</p>
     ${q.id==='readtime'?' <a class="btn small fill" href="#measure">选段复算 '+icon('right',15)+'</a>':''}</div>
     <div class="row spread-links">${nav(-1)}${nav(1)}</div>
    </section></div>
   </div>`);
  on($('#pair-select'),'change',e=>navTo('#cross/'+e.target.value));
  on($('[data-share]'),'click',()=>linkHere(state))
 }
 const units=[
  ['han','汉字','字','只计汉字。文中的英文 buffer 有六个字母，不计入汉字数。'],
  ['cp','非空白码点','个','计入汉字、字母和标点。两个长横组成的破折号占两个码点，空白不计。'],
  ['seconds','合成读时','秒','整段合成输出的时长，包括首尾和段中停顿。两轮次序相反，各段的采样点数与波形校验值相同。'],
  ['trim','扣零段读时','秒','扣去首尾和内部连续全零达 120 毫秒的区间，较短的零段仍保留。这一阈值只用于比较，不能据此判断人怎样停顿。']
 ];
 const hz=22050;
 const title=v=>v.group.slice(0,1)+'一二三四五'[Number(v.id[1])-1];
 const num=(k,x,d=3)=>k<2?String(x):(x/hz).toFixed(d);
 const metric=(v,k,b)=>v[b].metrics[k];
 const ratio=(v,k)=>metric(v,k,'b')/metric(v,k,'a');
 function stats(rows,k){
  let a=sum(rows.map(v=>metric(v,k,'a'))),b=sum(rows.map(v=>metric(v,k,'b')));
  return {a,b,pooled:b/a,mean:sum(rows.map(v=>ratio(v,k)))/rows.length}
 }
 function measures({args,p}){
  let k=Math.max(0,units.findIndex(u=>u[0]===p.get('by'))),j=Math.max(0,samples.findIndex(s=>s.id===args[0]));
  let selection=new Set((p.get('take')||'').split(',').filter(id=>samples.some(v=>v.id===id)));
  const choose=which=>{selection=new Set(samples.filter(v=>which==='all'||which==='eight'&&v.id[1]!=='5'||v.id[0]===which).map(v=>v.id))};
  if(!selection.size)choose('all');
  let presets=[['all','十组'],['F','女域'],['M','男域'],['eight','去两末段']];
  let selected=()=>samples.filter(v=>selection.has(v.id));
  const state=()=>url('measure/'+samples[j].id,{by:units[k][0],take:selection.size===10?'':selected().map(v=>v.id).join(',')});
  function detail(){
   let v=samples[j],u=units[k];
   function passage(row,label){
    let i=row.text.indexOf(row.focus),before=row.text.slice(0,i),after=row.text.slice(i+row.focus.length);
    let time=`${row.metrics[0]} 字　${num(2,row.metrics[2])} 秒`;
    return `<section class="excerpt-${label}"><div class="row"><h3>${label==='a'?'简文':'详文'} <small>${h(row.style)}</small></h3><span>${time}</span></div>
     <p>${h(before)}<mark>${h(row.focus)}</mark>${h(after)}</p></section>`
   }
   $('#measure-text').innerHTML=`<div class="row m-tit"><h2>${title(v)} <small>${v.id}</small></h2>
    <div class="actions">${!selection.has(v.id)?'<button data-restore type="button" class="hintlink">加入统计</button>':''}${ib('left','上一组','data-turn="-1"')}${ib('right','下一组','data-turn="1"')}</div></div>
    ${passage(v.a,'a')}${passage(v.b,'b')}
    <div class="m-local">${u[1]}　<span>${num(k,v.b.metrics[k])} ÷ ${num(k,v.a.metrics[k])} ≈ <b>${ratio(v,k).toFixed(3)}</b></span></div>
    <details class="m-answer"><summary>${h(v.question)}？</summary><p>${h(v.scope)}。${h(v.change)}。</p></details>`
  }
  function totals(){
   const rows=selected(),s=stats(rows,k),unit=units[k],normal=rows.length===10;
   const cell=(a,b,c)=>`<div><span>${a}</span><strong>${b}</strong><small>${c}</small></div>`;
   $('#measure-result').innerHTML=cell('简文 · '+unit[2],num(k,s.a,3),rows.length+' 组小计')+cell('详文 · '+unit[2],num(k,s.b,3),rows.length+' 组小计')+cell('合计比',s.pooled.toFixed(3),'详文合计 ÷ 简文合计')+cell('逐组平均',s.mean.toFixed(3),'各组的比值取平均');
   $('#m-count').textContent=rows.length+' / 10';
   $('#m-context').textContent=unit[3];
   $('#m-highlight').textContent=normal&&k===0?'女五、男五两则简文合计 22 字，在 635 字中约占 3.46%，逐组平均时却占两成。试试去掉这两段。':
    normal&&k===2?'女一、女二的详文各有 221 个汉字，第二段的合成读时却比第一段长了 '+num(2,samples[1].b.metrics[2]-samples[0].b.metrics[2])+' 秒。':
    rows.length===1?'只选一组时，合计比和逐组平均相等。再勾一组，看哪个数变得更多。':
    '合计相除时，简文越长，对结果影响越大。逐组平均时，每组所占的分量一样。';
   $$('#m-metric button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
   $$('[data-preset]').forEach(b=>{
    let id=b.dataset.preset;
    b.setAttribute('aria-pressed',id==='all'?normal:id==='eight'?rows.length===8&&rows.every(v=>v.id[1]!=='5'):rows.length===5&&rows.every(v=>v.id[0]===id))
   });
   let lim=Math.ceil(Math.max(...samples.map(v=>ratio(v,k))));
   $$('.m-item').forEach((row,i)=>{
    let val=ratio(samples[i],k),take=selection.has(samples[i].id);
    $('input',row).checked=take;
    row.classList.toggle('m-unused',!take);
    $('button',row).setAttribute('aria-pressed',i===j);
    $('button',row).setAttribute('aria-label','对读'+title(samples[i])+'，'+unit[1]+'比 '+val.toFixed(3));
    $('em',row).textContent=val.toFixed(3);
    $('i',row).style.setProperty('--amount',100*val/lim+'%')
   });
   $('#m-scale').textContent='0 – '+lim+' 倍';
   $('#m-saved').innerHTML=markBtn(state(),'字数与读时 · '+title(samples[j]),unit[1]+'，'+rows.length+' 组，合计比 '+s.pooled.toFixed(3),'两书互读');
   replace(state())
  }
  function save(){
   let rows=selected();
   let headings=['编号','分组','简文','详文','简文焦点','详文对应说法','核对问题','简文采样点','详文采样点','简文扣零段采样点','详文扣零段采样点','采样率 Hz',...units.flatMap(u=>['简文'+u[1],'详文'+u[1],u[1]+'比'])];
   let table=rows.map(v=>[v.id,v.group,v.a.text,v.b.text,v.a.focus,v.b.focus,v.question+'？',v.a.metrics[2],v.b.metrics[2],v.a.metrics[3],v.b.metrics[3],hz,...units.flatMap((u,i)=>[num(i,v.a.metrics[i],6),num(i,v.b.metrics[i],6),ratio(v,i).toFixed(6)])]);
   let s=units.map((u,i)=>stats(rows,i));
   table.push(['合计比',...Array(6).fill(''),s[2].a,s[2].b,s[3].a,s[3].b,hz,...s.flatMap(({a,b,pooled},i)=>[num(i,a,6),num(i,b,6),pooled.toFixed(6)])]);
   table.push(['逐组平均',...Array(11).fill(''),...s.flatMap(({mean})=>['','',mean.toFixed(6)])]);
   const csv=[headings,...table].map(row=>row.map(t=>'"'+String(t).replaceAll('"','""')+'"').join(',')).join('\r\n');
   file('字数与读时-'+rows.length+'组.csv','\ufeff'+csv+'\r\n','text/csv;charset=utf-8')
  }
  paint(`<div class="wrap subpage common-lab">
   ${heading('两书之间','字数与读时','十组新古文，同各自的新现代文改写逐段对读。',tabs('measure'))}
   <div class="row m-controls"><div id="m-metric" class="tabs" role="group" aria-label="比较尺度">${units.map(([id,name],i)=>`<button type="button" class="tab" data-metric="${i}">${name}</button>`).join('')}</div>
   <div class="actions"><span id="m-saved"></span>${ib('share','复制当前对照链接','data-share')}<button type="button" class="btn small" id="m-export">${icon('download',16)}导出所选 CSV</button></div></div>
   <div id="measure-result" aria-live="polite" aria-atomic="true"></div>
   <div class="m-layout"><section class="m-board"><div class="row m-tit"><h2>逐组比较</h2><span class="micro" id="m-count"></span></div>
   <div id="m-choices" role="group" aria-label="预选组别">${presets.map(([id,name])=>`<button type="button" data-preset="${id}">${name}</button>`).join('')}</div>
   <div class="row m-hint"><span>勾选计入合计，点条形读原文。</span><span id="m-scale"></span></div>
   <div class="m-bars">${samples.map((v,i)=>`<div class="m-item"><label><input type="checkbox" aria-label="统计${title(v)}" data-include="${i}"></label><button type="button" data-openpair="${i}"><b>${title(v)}</b><i></i><em></em></button></div>`).join('')}</div>
   <div class="m-caption"><b>详文 ÷ 简文</b><p id="m-highlight"></p><p id="m-context"></p></div>
   </section>
   <article id="measure-text" tabindex="-1"></article></div>
   <section class="m-foot"><h2>计量说明</h2>
    <p>男女两域各选五组。每组各取一处语义焦点，标出详文中与它相应的说法。即使字数相近，主语、时间范围和话里作出的判断仍可能有出入。</p>
    <p>同一条合成声线 Huihui，速度档 0，单声道，每秒 22,050 个采样点。合计与比值先用整数计算，显示到小数点后三位。导出表保留采样点数。合成读时不能用来推定人的理解速度。</p>
    <div class="actions">${hop('c','read/ch19~42','《未来汉语》第 19 章')}${hop('t','read/ch13t2','《基于字素的意识生成理论》第 13 章')}</div>
   </section></div>`);
  function flush(scroll=false){
   totals();detail();
   if(scroll&&matchMedia('(max-width:840px)').matches){let area=$('#measure-text');area.focus({preventScroll:true});area.scrollIntoView({block:'start'})}
  }
  on(main,'change',e=>{
   const b=e.target.closest('[data-include]');if(!b)return;
   let id=samples[+b.dataset.include].id;
   if(b.checked)selection.add(id);
   else if(selection.size>1)selection.delete(id);
   else{b.checked=true;say('请至少保留一组。');return}
   totals();if(id===samples[j].id)detail()
  });
  on(main,'click',e=>{
   let b=e.target.closest('button');if(!b)return;
   let d=b.dataset;
   if('metric'in d){k=+d.metric;flush()}
   else if('preset'in d){choose(d.preset);if(!selection.has(samples[j].id))j=samples.indexOf(selected()[0]);flush()}
   else if('openpair'in d){j=+d.openpair;flush(true)}
   else if('turn'in d){j=(j+(+d.turn)+samples.length)%samples.length;flush();$('[data-turn="'+d.turn+'"]').focus({preventScroll:true})}
   else if('restore'in d){selection.add(samples[j].id);flush();$('#measure-text').focus({preventScroll:true})}
   else if('share'in d)linkHere(state());
   else if(b.id==='m-export')save()
  });
  flush()
 }
 add('cross','两书互读',spread);add('measure','字数与读时',measures)
})(Lab);
