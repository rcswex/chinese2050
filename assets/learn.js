'use strict';
((L)=>{
 const {B,R,$,$$,root,main,popup,h,pad,clamp,icon,ib,uniq,norm,han,url,hash,sibling,heading,pill,options,download,pdf,add,on,onceReady,teardown,get,set,paint,setTitle,markBtn,modal,close,say,copy,file,linkHere,navTo,replace,inline,glyph,links,find,highlight,lex}=L;
 const D=FutureLexiconData,book=id=>B.units.find(u=>u.id===id);
 const trails=[['词从哪里来','旧词、方言、行业、学术与网梗'],['一句话的边界','从说话人到语域，从动词到助词'],['字怎样连起来','两条感觉弧、梦、逻辑与组合'],['一篇何以成篇','诗行、评论、实验与反例']];
 const tests=[
 ['ch01s3','酥游游的','两位说话人，一位做得入神，一位看得入神。为什么要分别追问“酥”和“游”？','辨明感觉和入神怎样相接','把三个音节归入同一语体','“酥”给出感受，“游”牵涉人与眼前所做、所看之事的关系。还有别处的搭配可以相互参照，才有把字抽出来分域考察的理由。','酥游游的'],
 ['ch02s3','大冬眠理论','有人说，索性冬眠到开春，醒来就有通用智能了。“理论”在这里做什么？','给一套生活主张起个戏名','公布关于智能进展的学术预测','从专门用词里借来一本正经的语气，配上寻常生活里的打算。玩笑会过时，借一个现成的尾巴来造词的办法却可以留下。','大冬眠理论'],
 ['ch03s6','反差萌　／　反差帅','两种说法放在一起，哪一项更能说明借来的词在汉语里继续生长？','评语的位置可以换字','“帅”必定也从日语借入','旧组合给出了可以替换的位置。前两个字仍指同一种反差，末一字换了评价。构式的延展不能直接当作另一个字的借词史。','反差帅'],
 ['ch04s6','拿设定','“到隔壁拿份设定”与“从这套设定里拿掉一项”各自抓住了什么？','一边取得，一边去除','两边都是取来备用','“拿”在行话和常域之间往返。“份”把设定当成可取得的一份东西，“掉”把去除的结果说足。只说“拿设定”时，搭配还没有给足线索。','拿设定'],
 ['ch05s2','算术张量几何','两个隔得很远的学术用语已经接在了一起。要判断新名称有没有学术用处，还缺什么？','说清研究对象和可辨认的关系','再加一个古雅的词头','无隔联结容许相隔很远的词先相遇。要立为术语，仍须说明它能分出哪些旧称分不出的对象，如何辨认失配。','无隔联结'],
 ['ch06s3','我好舒骚啊。','“舒”从哪里接进来？','“舒服”的常域义','“舒”原本只能在骚域里用','舒适的一面仍听得出。“骚”再带进兴奋和表现欲。用在舞评里，若把程度说足，便有“她跳得实在太舒骚了”。','舒骚'],
 ['ch07s2','她把退休后的生活预活了半年。','2050 年的读者在 2026 年的旧日记里读到这句，哪一条线索支持当年的读法？','她真的歇工半年，逐月交了房租','她只看了十分钟的退休生活录像','当年的“预活”带着修辞色彩，须想一想。模拟、想象、梦和旁观先后加入，到了 2050 年，早先的现实试住义退出。','预活'],
 ['ch08s6','我昨天只是借了个懂。','第二天让他说清原理，他答不上来。这两件事矛盾吗？','不矛盾，事情可以已经办成','矛盾，“懂”必然是结果补语','“个”划开“借”和“懂”，把可借来办事的东西点了出来。拿个懂才以自己听懂为目标。','借懂'],
 ['ch09s5','游游地酥','口头听见轻声 de，能否仅凭这个音断定纸上该写哪一个字？','还须看组合、停顿和语境','只凭声调就能分清','正式书面语仍可用“地”显出动作方式。音同以后，口语里的结构关系要从前后恢复。','酥游游的'],
 ['ch10s2','是其中一个重因。','为什么有“重因”的论文仍可没有一句骚话？','“重”用常域义，未取男女感觉域','一切带“因”的词都不会入骚域','“重”说承受起来沉重。若让感觉字去写推证的糙野劲，便有“糙推”。梦域和逻辑域可以进入论文。论文和治理公文中，骚话的调性通常接不上。','重因'],
 ['ch11s1','勾熟漂亮','四字排开了，为什么还要问有几个单位？','“漂亮”可作一个双字单位','写成四个字就只有一种切法','勾和熟共同修饰漂亮。进叠式时，“漂漂的”另有省缩。字位、字素与词的分界各须查明。','漂亮'],
 ['ch12s1','野、劲','长弧里看见了这两个字，就应给九核各加一核吗？','域内成员可以入链而不另占一核','凡在长弧上出现都要算独立核','“野”归糙域，“劲”归猛域。结构上数核心，具体一次说法则可沿域内成员走出长短不同的链。','野'],
 ['ch13s4','又游了。','重新入梦，必定先有一次“掉”或“炸”吗？','游可以另有入口','两者必居其一','“又”只给出这一次和上一次的关系。常见入口不能倒推成必要条件。还要分别看梦的纵深和横跨其间的品质。','游'],
 ['ch14s5','越说越确，还是执？','一旦出现第二份材料，就改掉原来的检验标准，专挑能保住结论的那一份。这是哪一种？','执','确','“执”以排除本来应该接受的检查来保全结论。有独立理由区分两份材料时，坚持旧结论本身还不够判作执。','执'],
 ['ch15s3','四个字可以排出许多串。','排列的总数能直接充当可用的说法数吗？','还需检验义项、语境和可替换位置','只要字都在库里就行','能当匾上的题字，未必能放进原句。试把“手留眼走”与“勾熟漂亮”接入同一试写场面，比较各自落在哪里。','接域'],
 ['ch16s4','评了一次，又评一次。','一阶写动作，二阶评动作的写法。第三句要成三阶，须把什么当作对象？','刚才那一句评语','仍只说第一句写得好','阶次由评价对象决定。接连两人评论同一句，仍可只是并列的二阶。试写页逐级标出评到的字。','新古文'],
 ['ch17s5','《他的一刀》','整首诗里没有写出一个“骚”字，为什么仍可以讨论它的骚诗风格？','要查感觉字如何组织全诗的起伏','标题暗中省了一个“骚”字','可对照下刀前心里的八次拟切与随后真正的一刀。衡量诗体要看到跨行、跨段的承接，不能只数一个字。','骚诗'],
 ['ch18s1','软约','两人都给晚饭空出三个小时，餐厅却还查不到订位。哪一项最符合这种约定？','先留时间，仍可改动','双方谁也没当回事','“软”放宽部分承诺，仍有已经作下的安排。要判断爽约，先问当初哪一项已说定。','软约'],
 ['ch19s3','只剩两个字，报时。','怎样检验这两个字究竟省了多少？','算入已知的任务、时区和答复格式','只数字面，越短越省力','读者若不知道约定，还得问“报现在几点，还是何时交书”。省下的字里，有一部分先前已经讲过。','报时'],
 ['ch20s3','从旧义到新义','哪一项观察会迫使我们修改“预活”的推演？','2050 年新写的口语材料仍普遍用它指真停工试住','2050 年的选本仍收有 2026 年的日记','保留下来的旧文本与当时新产生的话语须分开取样。要检验旧义有没有退出，先排除引用、仿旧和对当年说法的讨论。','试活']
 ];
 function top(which){return `<div class="tabs">${[['study','研习'],['compare','词义对照'],['quiz','二十问'],['article','读诗'],['machine','协作文言']].map(([k,t])=>pill('#'+k,t,k===which)).join('')}</div>`}
 const progress=()=>get('practice',{}), valid=(x,i)=>[1,-1].includes(x[i]);
 const pct=(a)=>tests.reduce((m,t,i)=>m+Number(a[i]===1),0);
 function study(){
  let r=progress(),count=pct(r),next=tests.findIndex((x,i)=>r[i]!==1);
  paint(`<div class="wrap subpage learning">${heading('读法与证据','研习','',top('study'))}
  <div class="study-triptych">
   <a href="#quiz/${Math.max(0,next)+1}" class="q-sheet"><small>全书二十问　／　已辨明 ${count} 题</small><div class="question-ornament" aria-hidden="true">${tests.map((x,i)=>`<i class="q${r[i]||0}">${pad(i+1)}</i>`).join('')}</div><h2>一句话有几种读法 ${icon('right')}</h2><p>从“酥游游的”开始，先作判断，再对读每章的理由。</p></a>
   <a href="#article" class="p-sheet"><small>第 17 章　／　附录 C</small><div><span>腿拉柔了。<br>拉出了<b>柔</b>。</span></div><h2>沿诗行看字 ${icon('right')}</h2><p>两首新感觉诗与逐段细读并排，换一个字，看它在哪里再出现。</p></a>
   <a href="#machine" class="m-sheet"><small>第 4、16 章　／　附录 A、B</small><div><span>报时</span><span>12:15</span></div><h2>说一句机器话 ${icon('right')}</h2><p>分次发送“其前”“其后”，看一句短令怎样改变事情的次序。</p></a>
  </div><a class="comparison-inlet" href="#compare"><span>词义对照</span><b>这半年，谁花了多长时间？</b><small>同一句“预活”，从 2026 年读到 2050 年。</small> ${icon('right')}</a>${L.jointInlet()}<div class="row lesson-head"><h2>从各章出发</h2><a class="textlink" href="#book">全书目录 ${icon('right',15)}</a></div><div class="lesson-path">${trails.map(([t,d],i)=>`<section><h3>${t}</h3><p>${d}</p>${tests.slice(i*5,i*5+5).map((z,j)=>{
   let n=i*5+j;return `<a href="#quiz/${n+1}"><span>${pad(n+1)}</span><b>${h(z[1])}</b>${icon(r[n]===1?'check':'next',16)}</a>`}).join('')}</section>`).join('')}</div>
  <section class="assign"><div><div class="over">附录 B</div><h2>文体试写</h2><p>同一套字词，到日记、广告、学术论文和灯谜里，有不同的接法。</p></div><div>${book('apB').body.filter(x=>x[0]==='sec').map(b=>`<a href="#read/${b[2]}"><small>${b[3]}</small>${h(b[1])} ${icon('diag',15)}</a>`).join('')}</div></section>
   </div>`)
 }
 function quiz({args}){
  let store=progress(),start=tests.findIndex((x,i)=>store[i]!==1),cur=args[0]?Math.floor(clamp(args[0],1,tests.length))-1:Math.max(0,start);
  let [id,term,q,a,b,reason,word]=tests[cur],rev=[0,1,1,0,0,1,0,1,1,0,1,0,1,0,0,1,1,0,1,0][cur];
  function draw(answer){
   let ok=answer===rev,known=Number.isInteger(answer);
   if(known){store[cur]=ok?1:-1;set('practice',store)}
   paint(`<div class="wrap subpage learning">${heading('每章一问','二十问','',top('quiz'))}
    <div class="study-exercise"><aside><div class="over">${trails[Math.floor(cur/5)][0]}</div><div class="twenty">${tests.map((z,i)=>`<a href="#quiz/${i+1}" title="${h(z[1])}" class="q${store[i]||0}" ${i===cur?'aria-current="step"':''}>${pad(i+1)}</a>`).join('')}</div><div class="row"><p class="smalltext">已辨明 ${pct(store)} / 20</p><button id="redo20" class="hintlink">重来</button></div></aside>
    <section><div class="row"><span class="over">第 ${cur+1} 章　${h(book(id.slice(0,4)).name)}</span>${markBtn('#quiz/'+(cur+1),term,q,'研习')}</div>
    <h2>${h(term)}</h2><p>${h(q)}</p>
    <div class="test-options">${(rev?[b,a]:[a,b]).map((s,i)=>`<button data-option="${i}" ${known?'disabled':''} class="${!known?'':rev===i?'correct':'incorrect'}"><i>${'甲乙'[i]}</i>${h(s)}${known&&i===rev?icon('check'):''}</button>`).join('')}</div>
     ${known?`<div class="why" role="status"><b>${ok?'与书中的分析相合':'另一项更接近书中的分析'}</b><p>${h(reason)}</p><div class="actions"><a href="#read/${id}" class="textlink">对读原段 ${icon('diag',15)}</a><a href="${h(lex(word))}" class="textlink">查“${h(word)}” ${icon('diag',15)}</a></div></div>`:''}
     <div class="row qnav"><a href="#${cur?'quiz/'+cur:'study'}" class="hintlink">${icon('left',16)} ${cur?'上一题':'回研习'}</a><a href="#${cur<19?'quiz/'+(cur+2):'study'}" class="btn ${known?'fill':''}">${cur===19?'回看全卷':known?'下一题':'暂跳过'} ${icon('right',16)}</a></div>
    </section></div></div>`);
   $$('[data-option]').forEach(el=>el.onclick=()=>draw(+el.dataset.option));
   $('#redo20').onclick=()=>{modal('重做二十问','<p>清除本浏览器的答题进度。书签和札记照留。</p><br><div class="actions"><button class="btn" data-close>取消</button><button class="btn fill" id="again20">从第一题重来</button></div>');$('#again20').onclick=()=>{set('practice',{});close();navTo('#quiz/1')}}
  }
  if(!args.length)replace('#quiz/'+(cur+1));draw()
 }

 // 附录 C 的正文直接按书内行号分列。每个读法链接到第 17 章实际论述它的段落。
 const poetics=[
  [[1,6,'脚尖和脚掌',14,7],[7,8,'从结果补语到宾语',19,15],[9,9,'两种感觉相遇',20,14],[10,12,'哪里',21,36],[13,16,'先后两跳',23,20],[17,20,'手能抓住什么',5,36],[21,23,'谁先动',27,6],[24,26,'一偏',51,26],[27,28,'第三次起跳',24,29],[29,31,'动与止',29,34],[32,34,'承受“掉”的人',63,29]],
  [[1,2,'等',32,1],[3,3,'两个沉',34,8],[4,8,'移动的双方',36,13],[9,15,'力在何处',36,9],[16,18,'四个句号',38,12],[19,20,'动手之前',47,22],[21,23,'拟切的起点',42,13],[24,26,'邪和痞',53,24],[27,28,'八个起首字',43,27],[29,31,'独占一行',63,32],[32,35,'第一次空',47,30],[36,36,'肩头的一沉',35,8],[37,39,'什么时候下刀',48,29],[40,43,'第二次空',48,34]]
 ];
 function article({args,p}){
  let ap=book('apC'),essay=book('ch17'),poems=[];
  ap.body.forEach(([k,s,t,n],i)=>{if(k==='h')poems.push({title:s,rows:[]});if(k==='verse'&&!s.startsWith('©'))poems.at(-1).rows.push({i,s,n})});
  let choice=args[0]==='2'?1:0,query=(p.get('q')||'').trim().slice(0,18),active=Math.round(clamp(p.get('line')||(choice?16:8),1,poems[choice].rows.filter(x=>x.n).length));
  const me=poems[choice],next=poems[1-choice],mainRows=me.rows.filter(x=>x.n),count=mainRows.map(x=>han(x.s).length).reduce((a,b)=>a+b,0);
  paint(`<section class="wrap subpage learning">${heading('附录 C　·　第 17 章','读诗','',top('article'))}
  <div class="poem-chooser row"><div class="tabs">${poems.map((q,i)=>pill('#article/'+(i+1),q.title,i===choice)).join('')}</div><form class="poem-seek"><input type="search" placeholder="在两首中找一个字" maxlength="18" aria-label="搜诗句" value="${h(query)}">${ib('search','标出命中的诗行','data-locate')}</form></div>
  <div class="poem-hits"></div><div class="poem-facing"><article class="poem-origin"><div class="poem-head"><div class="over">新感觉诗</div><h2>${h(me.title)}</h2><p>${mainRows.length} 行　/　${count} 汉字　/　${mainRows.filter(x=>han(x.s).length===1).length} 个单字行</p></div>
  <div class="poem-body"></div><p class="poem-sign">${h(ap.body.at(-1)[1])}</p>
  <p class="smalltext">两首为笔者与 AI 在 2026 年合作的实验创作，试写想象中 2050 年的成熟骚诗。空行、署名和折行不另计行次。<a href="#read/apC" class="textlink">看附录原貌 ${icon('diag',14)}</a></p></article>
  <aside id="poem-notes"></aside></div><div class="poem-small" hidden></div></section>`);
  let page=$('.poem-body'),hits=$('.poem-hits'),aside=$('#poem-notes'),bar=$('.poem-small'),mobile=matchMedia('(max-width:800px)');
  function block(){
   let group=poetics[choice].find(a=>active>=a[0]&&active<=a[1]),[lo,hi,tag,pos,match]=group;
   let src=essay.body[pos],ln=mainRows[active-1],other=next.rows.find(r=>r.n===match);
   return `<div class="row"><span class="over">第 ${lo}${hi===lo?'':' 至 '+hi} 行</span>${markBtn(url('article/'+(choice+1),{line:active,q:query}),me.title+'第'+active+'行',ln.s,'诗行')}</div>
   <h3>${h(tag)}</h3><p>${inline(src[1])}</p>
   <div class="row"><a class="textlink" href="#read/ch17~${pos}">细读这一段 ${icon('diag',14)}</a><a href="#read/apC~${ln.i}" class="hintlink">附录 C ${icon('diag',14)}</a></div>
   <div class="echo"><div class="over">对读 ${h(next.title)}第 ${match} 行</div>
   <a href="${h(url('article/'+(2-choice),{line:match,q:query}))}">${h(other.s)} ${icon('right',15)}</a></div>
   <div class="row go-line">${ib('back','上一组','data-step="-1"'+(lo===1?' disabled':''))}<span>第 ${active} 行</span>${ib('next','下一组','data-step="1"'+(hi===mainRows.length?' disabled':''))}</div>`
  }
  function select(n,view=false){
   active=n;let [lo,hi,tag]=poetics[choice].find(x=>active>=x[0]&&active<=x[1]);
   $$('[data-line]',page).forEach(b=>{let i=+b.dataset.line;b.setAttribute('aria-pressed',active===i);b.classList.toggle('companions',lo<=i&&hi>=i)});
   if(mobile.matches){aside.hidden=true;aside.innerHTML='';bar.hidden=false;bar.innerHTML=`<span>第 ${active} 行　·　${h(tag)}</span><button class="btn fill small" id="open-note">读评注 ${icon('up',14)}</button>`;
    $('#open-note').onclick=()=>modal('诗行细读',`<div class="floating-note">${block()}</div>`)
   }else{aside.innerHTML=block();aside.hidden=false;bar.hidden=true;bar.innerHTML='';aside.scrollTop=0}
   replace(url('article/'+(choice+1),{line:n,q:query}));
   if(view)$('[data-line="'+n+'"]').scrollIntoView({block:'center'})
  }
  function lines(align=false){
   page.innerHTML=me.rows.map(({s,i,n})=>n?`<button data-line="${n}"><small>${pad(n)}</small><span>${query?h(s).split(h(query)).join('<mark>'+h(query)+'</mark>'):h(s)}</span></button>`:s?'':'<div class="stanza-gap"></div>').join('');
   let matches=poems.map(p=>p.rows.filter(x=>x.n&&query&&x.s.includes(query))),numbers=matches.map(ar=>ar.map(z=>z.s.split(query).length-1).reduce((a,b)=>a+b,0));
   hits.innerHTML=`<div class="actions tight">${(choice?'沉 闷 拟在 纹 炸 空 手':'柔 骚 酥 头 手 跳 醒').split(' ').map(x=>`<button class="tag ${x===query?'red':''}" data-word="${x}">${x}</button>`).join('')}${query?`<button class="hintlink" data-word="">清除</button>`:''}</div>`+(query?`<div>${poems.map((p,i)=>`<p>${h(p.title)}　${numbers[i]} 处　${matches[i].map(({n})=>`<a href="${h(url('article/'+(i+1),{line:n,q:query}))}">${n}</a>`).join(' ')}</p>`).join('')}</div>`:'<p>点选诗行，可读第 17 章的相应评注。</p>');
   if(!align&&matches[choice].length)active=matches[choice][0].n;
   select(active,align)
  }
  function seek(t){query=t.trim().slice(0,18);$('.poem-seek input').value=query;lines()}
  $('.poem-seek').onsubmit=e=>{e.preventDefault();seek($('.poem-seek input').value)};
  on(main,'click',e=>{
   let b=e.target.closest('button');if(!b)return;
   if(b.hasAttribute('data-locate'))seek($('.poem-seek input').value);
   if(b.hasAttribute('data-word'))seek(b.dataset.word);
   if(b.dataset.line){select(+b.dataset.line);if(mobile.matches)$('#open-note').click()}
  });
  on(document,'click',e=>{
   let b=e.target.closest('[data-step]');if(!b||!b.closest('#poem-notes,.floating-note'))return;
   let i=poetics[choice].findIndex(x=>active>=x[0]&&active<=x[1]),n=poetics[choice][i+ +b.dataset.step]?.[0];if(!n)return;
   if(popup.open)close();select(n,true);if(mobile.matches)$('#open-note').click()
  });
  on(mobile,'change',()=>select(active));lines();if(p.has('line'))onceReady(()=>select(Math.round(clamp(p.get('line'),1,mainRows.length)),true))
 }

 const machineRows=book('apA').body.find(x=>x[0]==='tab')[4].slice(1);
 const groups=['从简 回应 知悉 可懂 报态 报时 总报时 后 其前 其后 必','默做 默续 可问 不问 默做不问 回神 且慢 断 回题 自回题 断念 启念 全断念 并开一路 断路 点刺 点跳 断出 仅此 唯','欲引 不合 入材 不值 查记 核实 全验 按 并记 考量 考案 承许 定实 替之 并改 弥散 弥漫 拉齐 顺 消重 深搜','落盘 直出 并直出 回补 回推 落忆 装 取适 插增 补句 通用 打磨 或言 整全 收束','自收束 自适应 自优化 全体收束 全局收束 全体自收束 全局自收束 冲刺 臻美 臻善 终 完毕 为盼'].map(t=>t.split(' '));
 const tableRows=machineRows.map(([word,phrase,scope],i)=>({word,phrase,scope,cat:groups.findIndex(g=>g.includes(word)),entry:D.entries.find(x=>x.head===word)}));
 const categories=['应答与次序','停续与范围','材料与校核','添改与存留','收束与交付'];
 const specials=['AI协作语域','协作文言','机器话'];
 const patterns=tableRows.map(r=>r.word).concat('复排').sort((a,b)=>b.length-a.length);
 // This small recognizer reads unquoted directives. Quotations can be their arguments.
 function matchText(s){
  const out=[],span=/“[^”]*”|「[^」]*」|‘[^’]*’|《[^》]*》|"[^"]*"/gu;
  const visible=s.replace(span,t=>' '.repeat(t.length));
  for(let i=0;i<visible.length;){
   let lead=visible.slice(0,i),tail=visible.slice(i);
   // “不得落盘” rules the step out, so it is not an instruction to carry it out.
   if(/不得$/.test(lead)&&tail.startsWith('落盘')){i+=2;continue}
   let w=patterns.find(t=>{
    if(!tail.startsWith(t))return false;
    const isSingle=t.length===1,after=tail.slice(1);
    if(!isSingle)return true;
    if(t==='必')return !/[未何势务不]$/.test(lead)&&!/^[须然要定]/.test(after);
    if(t==='断')return !/[判中诊间果决推打]$/.test(lead)&&!/^[言定绝裂]/.test(after);
    if(t==='终')return !/[最始告年]$/.test(lead)&&!/^[点端于身局究止结]/.test(after);
    if(t==='唯'||t==='顺')return (!lead||/[。；!\s！，,]$/.test(lead))&&!/^[一独有恐便利手路势带口]/.test(after);
    if(t==='装')return /你(?:.{0,6})$/.test(lead)||!lead;
    return (!lead||/[。；!\s！，,]$/.test(lead))&&(!after||/^[,，：:。！!\s]/.test(after))
   });
   if(w){out.push([w,i]);i+=w.length}else i++
  }
  return out
 }
 const examples=[
  ['报时',['从简','后，仅美东','报时']],
  ['先后',['插增','其前，必先核实','其后，收束']],
  ['默做',['默做。可问','报态','回神','默续']],
  ['两份原声',['转写稿消重','仅此','回题','收束消重']],
  ['全体与全局',['暂断念“路图”','先看书','全体收束','启念“路图”','全局收束。冲刺','为盼']],
  ['亲疏',['你自收束一下']],
  ['句末',['收束','收束。','收束！']],
  ['转告',['回应 知悉。','完毕','为盼！']],
  ['两种并改',['封面、扉页并改','并改：日期','仅此']],
  ['一字校改',['欲引“再内部的上下文中”','不合','“再”，在。','仅此','默续']],
  ['换回原题',['且慢','核实第17章的引路句','其后，复排','回题','终，落盘']]
 ];
 const contexts=[
  ['书与路图',['书','路图'],'正在核对书中的索引。','校索引。'],
  ['两书与平台',['未来汉语','意识生成理论','平台'],'正在核对两书的字表。','核字表。'],
  ['原声与转写稿',['转写稿','原声'],'正在按原声复核转写稿。','核原声。']
 ];
 function interpret(messages,era,who,context=0){
  const [,agreed,news,short]=contexts[context]||contexts[0];
  let quiet=false,question='照常',focus=agreed[0],active=true,parts=agreed.slice(),zone='',plan=[],last='',wait='',small=false,paused=[];
  const lines=[];
  const actions=['查记','核实','插增','复排','打磨','整全','消重','弥散','补句','并改','落盘','落忆','入材','并记','替之','收束','自收束','冲刺','臻美','全体收束','全局收束','全验','定实','考案','拉齐','弥漫','回补','回推','全体自收束','全局自收束'];
  const target=raw=>{
   const phrase=raw.replace(/^[\s：:，,和把先]+/,'');
   const explicit=phrase.match(/^[“「《"‘]([^”」》"’]{1,30})[”」》"’]/u);
   if(explicit)return explicit[1];
   if(/^(?:图|路图)/.test(phrase)&&agreed.includes('路图'))return '路图';
   return [...agreed,...parts,...paused].find(t=>phrase.startsWith(t))||''
  };
  for(let [j,raw]of messages.entries()){
   let text=raw.trim(),hit=matchText(text),points=[],reply=[],terms=uniq(hit.map(a=>a[0]).filter(k=>k!=='复排')),send=s=>{if(!reply.includes(s))reply.push(s)};
   let priority='',lead=wait,read='',terminal=/[。！!？?]$/.test(text);
   let emph=terminal&&/[!！]$/.test(text);
   if(who!=='text'){
    if(text.includes('还是你聪明')||text.includes('保住'))read='上下文有夸奖，是赞人机敏。';
    else if(/厌烦|讨厌|又跟我说机器话|几个意思/.test(text))read='话里已有抵触。说话人嫌对方只发口令，不肯把意思讲明。';
    else if(text.includes('记下')||text.includes('怎么用'))read='在谈论这种说法，语气可以中性。';
    else read='熟人可以借这句话打趣。若正在商量一件正事，对方也可能嫌口气生硬。';
    points.push(who==='human'?'对人借用机器话。':'人形 AI 面谈时通常沿用人与人的说法。',read);
    if(text.includes('从简'))send('我可从不了简啊，你以为我是机器人吗？！');
    else if(text.includes('还是你聪明')||text.includes('保住'))send('那两份可得都留着。');
    else if(text.includes('自收束'))send('你又跟我说机器话了！你到底几个意思啊！');
    else if(text.includes('报时'))send('你是问几点了，还是问我几点能交？');
    else if(text.includes('几个意思'))send('我是说，这一处先别动。');
    else send('这句话是说给我听的？');
    lines.push({text,reply,points,terms,priority:'口语借域'});continue
   }
   const turn=text.match(/(?:先看|只看|先做|只做|先校|回到|转到|先办)(.+)$/u);
   if(turn){
    const wanted=target(turn[1]);if(wanted&&parts.includes(wanted)){focus=wanted;points.push('接下来的工作对象是'+focus+'。')}
    else if(wanted&&paused.includes(wanted))points.push(wanted+'仍在暂搁之列，可先用“启念”。')
   }
   if(text.includes('美东'))zone='美东';
   const proof=text.match(/^“([^”\n]{1,20})”[，,]\s*([^，,。！？\n]{1,20})[。！!]?$/u);
   if(proof&&!hit.length){points.push('待换的是“'+proof[1]+'”，换入“'+proof[2]+'”。这句省下了校改的动词。');plan.push('换字')}
   else if(!hit.length&&!points.length)points.push('这句话留下作上下文。未辨出表中的独立短令。');
   if(hit.length){
    priority=era===2035?(emph?'催促':terminal&&text.endsWith('。')?'郑重':'一般指令'):(emph?'感叹 · 带急意':terminal?'句末明示':'发送即句界');
    if(era===2050&&emph)points.push('听得出急，先后仍由“先”“其前”等词指定。')
   }
   let skipTo=0;
   for(let [k,i]of hit){
    if(i<skipTo)continue;
    const row=tableRows.find(v=>v.word===k),before=text.slice(0,i),after=text.slice(i+k.length);
    const clause=before.split(/[。；！？!\n]/u).at(-1);
    let fallback=true,scope='',operation=k;
    function msg(t){points.push(t);fallback=false}
    if(/(?:不必|不要|别|不是|免去|不须|不用|不需)(?:再|先)?\s*$/.test(clause)){
     msg('“'+k+'”在这里被否定，不列入动作。');continue
    }
    switch(k){
     case '从简':small=true;msg('答话缩短，已交办的范围照旧。');break;
     case '报时':send(small?'12:15':(zone?'美东时间 ':'')+'12:15 前交。');msg('谈的是约好的交期。这里的 12:15 是预计交付时间。');break;
     case '报态':send(small?short:news);msg('答的是手头进度。');break;
     case '后':if(zone)msg('以后报时只用美东时间。');break;
     case '回应':{
      let phrase=after.trim().replace(/^[：:\s]+/,'').split(/[，,；;。！!]/)[0];
      let desired=phrase.replace(/^[“「]|[”」]$/g,'').trim();
      if(desired&&desired.length<=32){send(desired+(small?'':/[。！!]/.test(after.charAt(after.indexOf(phrase)+phrase.length))?after.charAt(after.indexOf(phrase)+phrase.length):''));msg('先把眼下的要求理清，再按指定的话回应。若不能照答，须说清缘由。');skipTo=i+k.length+after.indexOf(phrase)+phrase.length}
     }break;
     case '知悉':if(terms.includes('回应'))fallback=false;break;
     case '可懂':send('懂。');break;
     case '默做不问':quiet=true;question='不问';break;
     case '默做':case '默续':quiet=true;break;
     case '不问':question='不问';break;
     case '可问':question='可问';break;
     case '回神':quiet=false;send('在。');msg('先应一声。先前在办的事可以继续。');break;
     case '断念':case '启念':{
      const w=target(after)||(k==='启念'?paused.at(-1):focus);
      if(!w||w==='待定'){msg('须先说清所指的项目。');break}
      if(k==='断念'){
       if(!parts.includes(w)){msg(w+'未列入眼下的工作范围。');break}
       paused=uniq([...paused,w]);parts=parts.filter(u=>u!==w);
       msg('暂搁'+w+'，已经做的部分留着。');if(focus===w)focus=parts[0]||'待定'
      }else{
       parts=uniq([...parts,w]);paused=paused.filter(u=>u!==w);if(focus==='待定')focus=w;
       msg(w+'纳入本次安排。')
      }
     }break;
     case '其前':lead='前';msg('把随后交代的动作排在刚才那项之前。');break;
     case '其后':lead='后';msg('前事办妥，再接后事。');break;
     case '必':msg('指定的这一步不可略去。');break;
     case '且慢':active=false;msg('暂缓正在办的这一步，等补充。');break;
     case '回题':active=true;msg('插问告一段落，回来接原题。');break;
     case '断':active=true;msg('退出当下这一步，其他已交代的事项仍在。');break;
     case '仅此':msg((before.includes('转写稿')||last.includes('转写稿'))?'消重只及转写稿。两段字面相同、语气不同的母亲原声都保住了。':'只限眼下所指的一项。');break;
     case '并改':msg(/[、与和]/.test(clause)?'两个对象合举同改。':'附带把新指出的一处也改了。');break;
     case '全体收束':scope=focus;msg('合拢当前对象“'+focus+'”的各部分。其他项目另议。');break;
     case '全局收束':scope=parts.join('、')||'尚未启念';msg('合拢当前纳入项目的全部部分。'+(paused.length?paused.join('、')+'仍搁下。':scope+'都在范围内。'));break;
     case '自收束':msg('何时收、怎样收，由接办一方判断。');if(/全体$/.test(clause))scope=focus;if(/全局$/.test(clause))scope=parts.join('、')||'尚未启念';break;
     case '全体自收束':scope=focus;msg('合拢当前对象“'+focus+'”，何时收、怎样收，由接办一方判断。');break;
     case '全局自收束':scope=parts.join('、')||'尚未启念';msg('合拢当前纳入项目的全部部分，何时收、怎样收，由接办一方判断。');break;
     case '全断念':{
      const w=target(after)||after.trim().match(/^[^，。；！？：、\s]{1,12}/u)?.[0]||focus;if(!w||w==='待定'){msg('须先说清所指的项目。');break}
      parts=parts.filter(u=>u!==w);paused=paused.filter(u=>u!==w);msg(w+'撤出所有安排，不再算它。');if(focus===w)focus=parts[0]||'待定'
     }break;
     case '总报时':send((zone?'美东时间 ':'')+'12:40 前全部交付。');msg('连联调、复核、交付一并算进去。这里的 12:40 是预计交付时间。');break;
     case '承许':send('知悉。');msg('认可所提的办法，准许照办。');break;
     case '收束':{
      let obj=actions.find(u=>after.startsWith(u));
      if(obj){msg('把“'+obj+'”这一步做完，消化改动，理顺前后。');operation=k+obj;skipTo=i+k.length+obj.length}
      else msg('把已经动过的地方放回上下文里，复核至可以交付。')
     }break;
     case '复排':msg('用改过的稿件重新排出清样。');break;
     case '落忆':msg('提出留作后续协作记忆的要求。本页只演示词义。');break;
     case '终':msg(/落盘|交付/.test(after)?'指定交付前的收尾动作。':'这回暂定为末次。');break;
     case '完毕':msg('发话人已交代完，项目可以还在进行。');break;
     case '为盼':send('知悉。');quiet=true;msg('应一声，转入默做。对方等的是交付。');break;
    }
    if(fallback&&row)points.push(row.scope);
    if(actions.includes(k)){
     let item=operation+(scope?'（'+scope+'）':'');
     if(lead==='前'&&plan.length)plan.splice(plan.length-1,0,item);else plan.push(item);lead=''
    }
   }
   wait=lead;
   if(!reply.length&&terms.some(k=>['默做','默做不问','默续'].includes(k))&&quiet)points.push('此处可以不回话。');
   lines.push({text,reply,points:uniq(points),terms,priority});last=text
  }
  return {lines,plan,brief:who==='text'?[quiet?'默做':'可交谈',question,active?'范围 '+(parts.join('、')||'待定'):'暂停',zone].filter(Boolean).join('　·　'):'借域试读　·　一种可能的回答'}
 }

 // The skill lives in its own repositories. A new release changes this line only.
 const SKILL={version:'v1.0',modules:45,cn:'https://github.com/rcswex/ai-wenyan/releases/tag/v1.0',en:'https://github.com/rcswex/en-aiwl/releases/tag/v1.0',how:'https://github.com/rcswex/ai-wenyan#安装方法'};
 function machine({p}){
  let keys={q:(p.get('q')||'').slice(0,64),cat:p.has('cat')?Math.round(clamp(p.get('cat'),-1,categories.length-1)):-1},msg=[],era=2050,who='text',demoIndex=0;
  let exact=!!keys.q,context=0;
  paint(`<div class="wrap subpage learning collab">
  ${heading('AI 协作语域','协作文言 <small>机器话</small>','',top('machine'))}
  <div class="origin-machine"><p>给文字 AI 的短令，前面商量过的事可以略去。<b>“报时”</b>两字只收回四个数字，双方也知道这说的是交期。面对人形 AI 或真人，借用这副口气，亲疏、褒贬又看场合。</p>
  <div class="actions"><a href="#read/ch04~122" class="textlink">对人说机器话 ${icon('diag',14)}</a><a href="#read/ch16~7" class="textlink">协作文言怎样省字 ${icon('diag',14)}</a><a href="#read/apBs6" class="textlink">《我认得路》 ${icon('diag',14)}</a><button type="button" class="textlink" id="to-skill">装进自己的 AI ${icon('down',14)}</button></div></div>
  <div id="recital" class="recital">
   <div class="try-human"><div class="row"><h2>把话分几次说</h2><span class="tag">本机试读</span></div>
    <div class="row machine-scope"><div class="tabs">${[2035,2050].map(n=>`<button class="tab" data-era="${n}" aria-pressed="${n===era}">${n}</button>`).join('')}</div>
     <select id="address" aria-label="向谁说话"><option value="text">文字 AI</option><option value="avatar">人形 AI 面谈</option><option value="human">与人面谈</option></select></div>
    <label class="machine-job">先前约定的工作<select id="agreed">${options(contexts.map((v,i)=>[i,v[0]]),context)}</select></label>
    <div class="demo-tabs">${examples.map(([tag],i)=>`<button data-demo="${i}">${tag}</button>`).join('')}</div>
    <p id="era-exp"></p>
    <label for="instruction" class="smalltext">试写短令，每行发送一次</label><textarea id="instruction" rows="2" maxlength="512" placeholder="插增&#10;其前，先核实"></textarea>
    <div class="row"><div class="actions tight"><button class="hintlink" id="undo-packet">退一句</button><button class="hintlink" id="empty-msg">清空</button><button class="hintlink" id="keep-msg">保存试读</button></div>
    <button class="btn fill" id="simulate">送去试读 ${icon('right',16)}</button></div>
    <small>以书中用例为限，按词与前后文试读。示例中的时间、任务进度均为拟设。输入留在当前页，不发送给 AI。</small>
   </div>
   <div class="message-stage"><div id="messages" aria-live="polite"></div><div id="sequence"></div></div>
  </div>
  <section class="skill-take" id="take-skill" aria-labelledby="take-title" tabindex="-1">
   <div class="skill-words"><div class="over">协作文言技能　·　${SKILL.version}</div><h2 id="take-title">装进自己的 AI</h2>
    <p>装好这套技能，便可以在自己的 AI 里直接用短令。下面用法表的 ${tableRows.length} 个基本命令都在其中，另有 ${SKILL.modules} 个模块命令，用来管理多项任务，记下哪些已经批准，哪些还在等答复。</p>
    <div class="actions"><a class="btn fill large" href="${SKILL.cn}" target="_blank" rel="noopener noreferrer">安装协作文言技能 ${icon('diag',17)}</a><a class="textlink" href="${SKILL.how}" target="_blank" rel="noopener noreferrer">各种 AI 的安装方法 ${icon('diag',14)}</a></div>
    <span class="epubline">英文版叫 <a href="${SKILL.en}" target="_blank" rel="noopener noreferrer" aria-label="安装英文版技能 AIWL ${SKILL.version}">AIWL</a>，命令全用英文</span></div>
   <div class="skill-proof"><div class="packet-line">从简。</div><div class="response-line">诺。</div><p>装好以后先发这一句。AI 答一声“诺”，就可以用了。</p></div>
  </section>
  <div class="usage-head row"><div><div class="over">附录 A　·　${tableRows.length} 项</div><h2>协作文言（机器话）用法表</h2></div><a class="textlink" href="#read/apA~6">表与原注 ${icon('diag',14)}</a></div>
  <div class="usage-nav row"><div class="tabs">${['全部',...categories].map((t,i)=>`<button data-cat="${i-1}" class="tab">${t}</button>`).join('')}</div><div class="usage-search">${icon('search',16)}<input type="search" aria-label="查短令、话例或释义" id="check-word" value="${h(keys.q)}" maxlength="64" placeholder="查短令、话例或释义">${ib('cross','清空检索','id="clear-check"',16)}</div></div>
  <div class="usage-grid"></div>
  <div class="machine-foot"><p>AI 协作语域里也有从常域借来的旧词。对人说“你自收束一下”，可能是熟人间夸一句省事，也可能让人听出怠慢。语气取决于这回靠这句话办成了什么，谁承受了省略的代价。</p><div class="actions">${specials.map(t=>`<a href="${lex(t)}" class="textlink">${t} ${icon('right',15)}</a>`).join('')}</div></div></div>`);
  let input=$('#instruction'),msgs=$('#messages'),box=$('.usage-grid'),search=$('#check-word');
  function refit(scroll=false){
   let {lines,plan,brief}=interpret(msg,era,who,context);
   $('#era-exp').textContent=who==='text'?(era===2035?'一句话说完，叹号比句号催得紧，句号又比没有标点更郑重。':'一次发送已标明句界。单发短令，通常省去句末标点。合发几件事，句中仍可用句号。'):'同一句话借到面谈里，可能亲昵，可能冒犯。试读的是一种语境，人也可以有别的反应。';
   $$('[data-era]').forEach(el=>el.setAttribute('aria-pressed',era===+el.dataset.era));
   $$('[data-demo]').forEach(el=>el.setAttribute('aria-pressed',demoIndex===+el.dataset.demo));
   $('#address').value=who;$('#undo-packet').disabled=$('#keep-msg').disabled=!msg.length;$('#agreed').value=String(context);
   msgs.innerHTML=lines.map((l,i)=>`<div class="message-block">
    <div class="packet"><div><div class="packet-line">${h(l.text)}</div><small>${pad(i+1)}　${h(l.priority)}</small></div></div>
    ${l.reply.length?`<div class="response-line">${h(l.reply.join('　'))}</div>`:''}
    <div class="packet-note"><p>${h(l.points.join(''))}</p>${l.terms.length?`<div>${l.terms.map(w=>`<button data-find-cmd="${h(w)}">${h(w)}</button>`).join('')}</div>`:''}</div></div>`).join('')||'<p class="empty-chat">输入一句或选一个话例，先前商量的工作是'+h(contexts[context][0])+'。</p>';
   $('#sequence').innerHTML=(plan.length?'<div>'+plan.map(t=>'<span>'+h(t)+'</span>').join(icon('right',13))+'</div>':'')+'<small>'+h(brief)+'</small>';
   msgs.scrollTop=scroll?msgs.scrollHeight:0
  }
  function load(i){demoIndex=i;msg=examples[i][1].slice();who=i===5?'human':'text';context=i===3?2:i===4?0:context;era=i===6?2035:2050;input.value='';refit()}
  function send(){
   let parts=input.value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
   if(!parts.length){input.focus();return}
   if(msg.length+parts.length>32){say('这页一次试读最多 32 条，先退一句或清空。');return}
   demoIndex=-1;msg=msg.concat(parts);input.value='';refit(true)
  }
  function filter(scroll=false){
   let {q,cat}=keys;
   $$('[data-cat]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.cat===cat));
   let found=tableRows.filter(a=>(cat<0||a.cat===cat)&&(!q||find(norm(q),norm([a.word,a.phrase,a.scope,a.entry?.gloss||''].join(' ')))>=0));
   if(q)found.sort((a,b)=>Number(b.word===q)-Number(a.word===q));
   let addon=specials.filter(x=>q&&find(norm(q),norm(x))>=0).map(w=>D.entries.find(e=>e.head===w));
   const command=r=>r.phrase.split('／')[0].split('　').join('\n');
   const ink=t=>q?highlight(t,q):h(t);
   box.innerHTML=addon.map(z=>`<p class="collab-gloss"><a href="${h(lex(z.head))}">${h(z.head)} ${icon('diag',13)}</a> ${h(z.gloss)}</p>`).join('')+
     (found.length?`<div class="uses-row uses-h"><span>用语</span><span>话例</span><span>这句话管到哪里</span><span>试读</span></div>`+found.map(r=>`<div class="uses-row">
      <div>${r.entry?`<a href="${h(lex(r.word))}" title="词典 · ${h(r.entry.gloss)}">${ink(r.word)} ${icon('diag',12)}</a>`:ink(r.word)}</div>
      <div>${ink(r.phrase)}</div><div>${ink(r.scope)}</div>
      ${ib('up','带入试读 '+r.word,'data-insert="'+h(command(r))+'"',16)}</div>`).join(''):(addon.length?'':'<div class="empty-chat">没有查到相应短令。<button class="textlink" id="recover">看全表</button></div>'));
   let target=url('machine',{q,cat:cat<0?'':cat});if(hash().full!==target)replace(target);
   if(scroll)$('.usage-head').scrollIntoView({block:'start'})
  }
  function pick(w){keys.q=w;keys.cat=-1;search.value=w;filter(true)}
  search.oninput=()=>{keys.q=search.value.trim();filter()};
  $('#to-skill').onclick=()=>{const el=$('#take-skill');el.scrollIntoView({block:'start'});el.focus({preventScroll:true})};
  $('#clear-check').onclick=()=>{keys.cat=-1;search.value=keys.q='';filter();search.focus()};
  $('#simulate').onclick=send;input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}};
  $('#agreed').onchange=e=>{context=+e.target.value;refit()};
  $('#keep-msg').onclick=()=>{
   const {lines,plan,brief}=interpret(msg,era,who,context);
   const body=['协作文言　·　试读记录',String(era)+' 年　'+$('#address').selectedOptions[0].textContent+'　'+contexts[context][0],'','时间、进展与应答均供辨析用法。',''];
   for(const [i,t]of lines.entries()){
    body.push(pad(i+1)+'　'+t.text,...t.reply.map(q=>'　　答　'+q),'　　'+t.points.join(''),'')
   }
   if(plan.length)body.push('先后　'+plan.join(' → '));
   body.push(brief);file('协作文言试读-'+era+'.txt',body.join('\n'))
  };
  $('#address').onchange=e=>{who=e.target.value;refit()};
  $('#undo-packet').onclick=()=>{demoIndex=-1;input.value=msg.pop()||'';refit(true)};
  $('#empty-msg').onclick=()=>{demoIndex=-1;msg=[];input.value='';refit();input.focus()};
  on(main,'click',e=>{
   let el=e.target.closest('button');if(!el)return;let a=el.dataset;
   if(a.demo!==undefined)load(+a.demo);
   if(a.era){era=+a.era;refit()}
   if(a.findCmd)pick(a.findCmd);
   if(a.cat){keys.cat=+a.cat;filter()}
   if(a.insert){input.value=a.insert;$('#recital').scrollIntoView({block:'center'});input.focus({preventScroll:true})}
   if(el.id==='recover')$('#clear-check').click()
  });
  load(0);filter();if(exact)onceReady(()=>filter(true))
 }
 Object.assign(L,{learningTabs:top,interpret,commandRows:tableRows,commandExamples:examples});
 add('machine','协作文言',machine);add('article','读诗',article);add('study','研习',study);add('quiz','二十问',quiz)
})(Lab);
