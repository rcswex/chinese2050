'use strict';
/* 汉语的几种未来。柜台上说的是通用汉语，旁边是各个圈子里的话。 */
((L)=>{
 const {B,h:esc,icon,heading,paint,add,on,setTitle}=L;
 const q=(s,d=document)=>d.querySelector(s),qa=(s,d=document)=>[...d.querySelectorAll(s)];
 const pic={
  '耳机':'M14 38V30a18 18 0 0 1 36 0v8M14 36h7v14h-4a3 3 0 0 1-3-3zM50 36h-7v14h4a3 3 0 0 0 3-3z',
  '文件袋':'M12 14h40v38H12zM12 14l20 17 20-17M28 40h8',
  '保温桶':'M19 24h26v28H19zM22 18h20v6H22zM24 18c0-10 16-10 16 0M19 34h26',
  '帽子':'M8 44c10 6 38 6 48 0M17 43c0-20 5-26 15-26s15 6 15 26M17 36c9 4 21 4 30 0',
  '旧琴':'M37 30 53 10l4 3-16 20M41 33c5 6 1 10-3 12-4 3-4 10-13 10S10 49 13 41c2-6 8-5 10-9 3-5 9-7 14-2zM22 46l6-6',
  '发箍':'M12 50c-4-34 44-34 40 0M22 27 16 11M42 27l6-16M13 9a3 3 0 1 0 6 0 3 3 0 0 0-6 0M45 9a3 3 0 1 0 6 0 3 3 0 0 0-6 0',
  '听诊器':'M17 9h-4v15a11 11 0 0 0 22 0V9h-4M24 35v8a12 12 0 0 0 24 0v-9M48 34a5 5 0 1 0 0-10 5 5 0 0 0 0 10z',
  '手办':'M31 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM31 20v17M31 26l-9 8M31 26l13-5M44 28V5M31 37l-7 16M31 37l8 16M16 53h31v5H16z'};
 const guests=[
  {who:'队员',thing:'耳机',in:'救我，我 lag 到 die。',talk:[['柜员','您好，找什么？'],['队员','一副耳机，星期二早上落在二号线上了。黑的，带盒子。'],['柜员','黑耳机这儿有十一副。盒子上有没有记号？'],['队员','贴着一张画，画的是鸡腿。'],['柜员','是这副吧？星期二晚上就给您发了认领通知，一直未读。'],['队员','我开着勿扰，没留神。'],['柜员','在这儿签收。']]},
  {who:'小陈',thing:'文件袋',in:'我正在感觉不好。',talk:[['小陈','您好，昨天末班车上，我落了个蓝色的文件袋。'],['柜员','里头装的什么？'],['小陈','一张假条，还有半盒退烧药。'],['柜员','烧退了没有？'],['小陈','退了。就是假条再不交，要算旷工了。']]},
  {who:'孙女',thing:'保温桶',in:'我 made the dumplings.',talk:[['孙女','（举着手机，手机念）我丢了一个保温桶，里面是饺子。'],['柜员','昨天下午收的。饺子搁不住，已经倒了，桶给您洗干净了。'],['孙女','（看完手机，手机念）谢谢。饺子我再包。'],['柜员','盖子上贴着“奶奶”两个字，是您写的吧？'],['孙女','是我。']]},
  {who:'东干人',thing:'帽子',in:'我明儿到衙门办事去呢。',talk:[['东干人','我的帽子忘在车上了，黑的。'],['柜员','哪天，坐的哪条线？'],['东干人','昨儿早上，上机场去的那一趟。'],['柜员','里头绣着两个字母的，是不是？'],['东干人','就是。我妈绣的。']]},
  {who:'发帖人',thing:'旧琴',in:'旧琴，我◎店主〣回，到手◼ 弦不准（',talk:[['发帖人','我来找一把琴，旧的，琴盒上少一个扣。'],['柜员','昨晚有人送来一把。您说说，还有什么记号？'],['发帖人','四根弦，没一根是准的。'],['柜员','这我可听不出来。'],['发帖人','您拨一下就听出来了。']]},
  {who:'会计',thing:'发箍',in:'祂把我◎得迷透透',talk:[['会计','请问有没有收到一个绿的发箍，上头竖着两根触角？'],['柜员','有。昨天夜里还一闪一闪的，今天早上不亮了。'],['会计','没电了，换两节电池就行。'],['柜员','您这是演什么去了？'],['会计','外星人。白天做账。']]},
  {who:'急诊医生',thing:'听诊器',in:'三床STEMI，door-to-balloon卡九十分钟，CT先不做，通知导管室。',talk:[['医生','我下夜班坐过了站，把听诊器落在座位上了。'],['柜员','蓝管子的？'],['医生','对，管子上缠着一圈胶布，写了我的姓。'],['柜员','找着了。有个孩子拿它听了一路，他妈妈给送来的。'],['医生','听见什么了？'],['柜员','说是车在打呼噜。']]},
  {who:'看动漫的人',thing:'手办',in:'出一个反差萌的。假发还没到，太地狱了。',talk:[['动漫迷','我丢了个盒子，这么大，里面是个塑料小人儿。'],['柜员','小人儿什么样？'],['动漫迷','红头发，手里举着一把剑。'],['柜员','有。可是剑断了一截。'],['动漫迷','买来就是断的，便宜。'],['柜员','那您收好。']]}];
 /* 原书里的几段对话，按头一句去找，书改了页也不会错。 */
 const day=[['早上，后厨','ch04','前天那笼',3],['上午，排练厅','ch20','你刚才最后那个转身',3],['中午，姐弟通话','ch18','你跟爸谈得怎么样',6],['下午，会议室','ch07','刚才那段讨论帮我回纸',3],['傍晚，编辑部','ch18','星期四是死线',5],['夜里，散场以后','ch09','他还闷着呢',4]];
 const find=([when,id,first,n])=>{const u=B.units.find(x=>x.id===id),i=u?u.body.findIndex(a=>a[0]==='talk'&&a[1].startsWith(first)):-1;if(i<0)return null;let s=i;while(s&&u.body[s][0]!=='sec')s--;const lines=[];for(let k=i;k<i+n&&u.body[k]?.[0]==='talk';k++)lines.push(u.body[k]);return{when,lines,to:u.body[s][2],no:u.body[s][3]}};
 L.dayTalks=()=>day.map(find);
 /* 节号随书变动，按题目去找。 */
 const sec=t=>B.units.find(u=>u.id==='ch00')?.body.find(a=>a[0]==='sec'&&a[1]===t)?.[2];
 const sure=()=>[
  ['核心层','人人通用，听不出说话人是谁',[
   ['通用的汉语','素不相识的人，一听就懂','本书推演的一种',sec('本书推演的是哪一种')],
   ['译文腔','放心，我会让你感受到。','今天已有']]],
  ['并在层','只在一部分人中间通行',[
   ['夹外语的话，圈内的话','退退退，塔の下 regroup。','今天已有，限于熟人和网上'],
   ['各行的用语','航向幺拐洞。','今天已有，限于同行',sec('核心层和并在层')],
   ['译借体，动漫体','太地狱了。','今天已有，常见于看动漫的人','ch18s5'],
   ['东干语','我明儿到衙门办事去呢。','今天已有，年轻人之间常说俄语'],
   ['只剩“我”和“你”','我 made the dumplings again.','构拟'],
   ['简帖体','到手◼ 弦不准（','构拟','ch16s6']]],
  ['假定','设想人人都改说这一种',[
   ['混成一种的汉语','Boss bin 醒。',''],
   ['照外语直译的汉语','我正在感觉不好。',''],
   ['只有一层的汉语','叫大夫再看一回。',''],
   ['乱层语','祂把我◎得迷透透','没有定规'],
   ['心灵感应','','没有可靠的实验证实']]]];
 /* 语层图两面，和书中序篇末尾的两页相同。 */
 const sides=[['today','今天','今天的中文语层图。上半是夜空，为并在层，急诊、塔台、打碟、动漫各成星座，“忽悠”“搞掂”“取り消し”“萌え”“Wi-Fi”化作流星落到地面，“の”“太地狱了”碰到地面又折返，“衙门”由地面升回天上。下半是大地，为核心层，排满人人会说的词。'],['2050','2050 年','2050年中文语层图。夜空里，简帖体成了月亮，外圈是六十四卦，“耍起”“姣”“将后”“介助”是推断会落下的流星，另有几颗流星没有写字。大地隆起，长出“借智”“预活”“酥游游的”“闷骚骚的”等新词。']];
 L.layerMap=()=>`<div class="layermap"><div class="tabs" role="group" aria-label="语层图">${sides.map(([k,n],i)=>`<button type="button" class="tab" data-side="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div><a class="layer-sheet" href="assets/layer-today.svg" target="_blank" rel="noopener" title="单独打开，可以放大">${sides.map(([k,,alt],i)=>`<img ${i?'':'class="on" '}data-side="${k}" src="assets/layer-${k}.svg" width="465" height="665" loading="lazy" decoding="async" alt="${alt}"${i?' aria-hidden="true"':''}>`).join('')}</a></div>`;
 L.layerSwitch=()=>{const m=q('.layermap');on(q('.tabs',m),'click',e=>{const k=e.target.closest('[data-side]')?.dataset.side;if(!k)return;
  qa('button',m).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.side===k)));
  qa('img',m).forEach(g=>{const o=g.dataset.side===k;g.classList.toggle('on',o);o?g.removeAttribute('aria-hidden'):g.setAttribute('aria-hidden','true')});
  q('.layer-sheet',m).href=`assets/layer-${k}.svg`})};
 const line=([w,t])=>`<div class="talk"><b>${esc(w)}</b><div>${esc(t)}</div></div>`;
 function futures(){
  setTitle('汉语的几种未来');const met=new Set([0]);let now=0;
  paint(`<div class="wrap subpage futures">${heading('2050 年','汉语的几种未来')}
   <div class="desk"><section class="counter"><div class="shelfline" aria-hidden="true">${guests.map(g=>`<svg viewBox="0 0 64 64" data-thing="${g.thing}"><path d="${pic[g.thing]}"/></svg>`).join('')}</div><h2>地铁失物招领处</h2><div class="desk-talk" aria-live="polite"></div><p class="desk-end" role="status"></p></section>
   <aside class="circles"><h3>来以前，他们在圈子里说</h3>${guests.map((g,i)=>`<button type="button" data-g="${i}"><small>${g.who}</small><span>${esc(g.in)}</span></button>`).join('')}</aside></div>
   <section class="oneday"><h2>大家都在说的话</h2><div class="day-grid">${L.dayTalks().filter(Boolean).map(d=>`<article><h3>${d.when}</h3>${d.lines.map(a=>`<div class="talk"><b>${esc(a[3])}</b><div>${L.inline(a[1])}</div></div>`).join('')}<a class="hintlink" href="#read/${d.to}">第 ${esc(d.no)} 节 ${icon('right',14)}</a></article>`).join('')}</div>
    <div class="actions"><a class="btn fill large" href="#read/ch01">从第 1 章读起 ${icon('right',18)}</a><a class="btn large" href="#compose">试写一句</a></div></section>
   <section class="layers"><h2>语层图</h2><p>地上是核心层，人人通用。天上是并在层，只在一部分人中间通行。天上的词先变成汉语的样子，才能落到地上。</p>${L.layerMap()}</section>
   <section class="sure"><h2>有多大把握</h2>${sure().map(([n,d,a],i)=>`<section class="tier t${i}"><h3>${n}<small>${d}</small></h3><ol>${a.map(([n,s,k,to])=>`<li><b>${to?`<a href="#read/${to}">${n}</a>`:n}</b><span>${esc(s)}</span><small>${k}</small></li>`).join('')}</ol></section>`).join('')}<p><a class="textlink" href="#read/ch00">读序篇 ${icon('right',15)}</a></p></section></div>`);
  const draw=i=>{now=i;const g=guests[i];met.add(i);
   q('.desk-talk').innerHTML=g.talk.map(line).join('');
   qa('.shelfline svg').forEach(s=>s.classList.toggle('on',s.dataset.thing===g.thing));
   qa('.circles button').forEach((b,k)=>{b.setAttribute('aria-pressed',String(k===i));b.classList.toggle('met',met.has(k))});
   q('.desk-end').textContent=met.size===guests.length?'八个人到了柜台，说的是同一种话。':''};
  on(q('.circles'),'click',e=>{const b=e.target.closest('[data-g]');if(b){draw(+b.dataset.g);if(innerWidth<800)q('.counter').scrollIntoView({block:'start',behavior:'smooth'})}});draw(0);L.layerSwitch()
 }
 function layers(){
  setTitle('语层图');
  paint(`<div class="wrap subpage futures"><section class="layers alone">${heading('今天，2050 年','语层图')}<p>地上是核心层，人人通用。天上是并在层，只在一部分人中间通行。天上的词先变成汉语的样子，才能落到地上。</p>${L.layerMap()}<p class="actions"><a class="btn" href="#read/${sec('核心层和并在层')||'ch00'}">读序篇 ${icon('right',16)}</a><a class="btn" href="#futures">汉语的几种未来 ${icon('right',16)}</a></p></section></div>`);L.layerSwitch()
 }
 L.futuresBand=()=>{const d=guests[0].talk.slice(1,4);return `<section class="wrap home-futures"><div class="hf-talk">${d.map(line).join('')}</div><div><div class="over">2050 年，地铁失物招领处</div><a href="#futures" class="hall-title"><h2>汉语的几种未来</h2> ${icon('diag',26)}</a><p>素不相识的人，头一回开口就听得懂。这样的汉语会长成什么样子？</p><div class="actions"><a class="btn" href="#futures">到柜台看看 ${icon('right',16)}</a><a class="btn" href="#online">2050年的网上 ${icon('right',16)}</a><a class="btn" href="#play">动手试 ${icon('right',16)}</a></div></div></section>`};
 add('futures','汉语的几种未来',futures);add('layers','语层图',layers)
})(Lab);
