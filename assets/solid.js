/* 凝实 · Seven drawings and a single navigable plate. No remote dependencies.
   Every point is in SVG coordinates; the same drawing drives the poster and the viewer. */
'use strict';
((L)=>{
 const {B,root,main,$,$$,h,icon,ib,clamp,pad,add,paint,modal,close,on,teardown,markBtn,file,say,replace,url,linkHere,sibling}=L;
 const jacket=FolioData,plans=[
  ['scripts','怎样把“火”写进一格？','apZs2','2050 年日语','ch15f10','三种刻法'],
  ['fields','把当事人和参照分别留下，会得到什么？','ch10s1','感觉与域','ch04f5','三域与四位'],
  ['empty','“没有”与一格空白相差什么？','ch11s8','公域与私域','ch03f2','从“有”到未刻'],
  ['arcs','“漂亮”写两字，在弧上算几步？','ch11f1','女域长弧','ch14f4','两条弧的母序'],
  ['logic','一项判断有了根据，为什么还可能变成执？','ch14f2','逻辑域的温度意象','ch04f5','逻辑域的位置'],
  ['flow','从感觉走到梦，一定得经过掉或炸吗？','ch13f3','游的入口','ch04f6','往复与重启'],
  ['cycle','字擦掉以后，原来那一格能再用吗？','ch07s6','凝虚与凝实','ch07f5','字模循环']
 ].map(([key,question,ref,refName,to,toName],i)=>({id:i+1,key,name:jacket.panels[i][0],question,ref,refName,to,toName}));
 const female=['勾','漂亮',...'熟滑润顺嫩柔娇姣骚爽作酥爆掉'], male=[...'闷沉猛糙邪痞寸冲炸'],reason=[...'疑辨明确执昏傻'];
 const R=Math.PI/180, n=v=>Math.round(v*10)/10,seq=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
 const line=(x,y,X,Y,c='rule',w=1,d='')=>`<path d="M${n(x)} ${n(y)}L${n(X)} ${n(Y)}" class="${c}" stroke-width="${w}" fill="none" ${d}/>`;
 const stroke=(d,c='rule',w=1,extra='')=>`<path d="${d}" class="${c}" stroke-width="${w}" fill="none" ${extra}/>`;
 const orbit=(x,y,r,c='rule',w=1,extra='')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" class="${c}" stroke-width="${w}" ${extra}/>`;
 const dot=(x,y,r=3,c='mint')=>orbit(x,y,r,'fill '+c,0);
 const pt=(x,y,r,a)=>[n(x+r*Math.cos(a*R)),n(y+r*Math.sin(a*R))];
 const ringseg=(x,y,r,a,b,c='rule',w=1,extra='')=>stroke(`M${pt(x,y,r,a)}A${r} ${r} 0 ${Math.abs(b-a)>180?1:0} ${a<b?1:0} ${pt(x,y,r,b)}`,c,w,extra);
 const dash='stroke-dasharray="5 7"',fine='stroke-dasharray="1 6" stroke-linecap="round"';
 function head(x,y,a,c='mint',s=10){
  return `<path class="fill ${c}" stroke="none" d="M${x} ${y}L${pt(x,y,s,a-154)} L${pt(x,y,s*.7,a+180)} L${pt(x,y,s,a+154)}Z"/>`
 }
 const text=(v,x,y,size=24,c='ink',font='song',wt=600)=>`<text x="${n(x)}" y="${n(y+size*(font==='serial'?.322:.349))}" font-size="${size}" font-weight="${wt}" class="${font} ${c}" text-anchor="middle">${h(v)}</text>`;
 const cap=(v,x,y,s=17,c='note')=>text(v,x,y,s,c,'sans',500);
 const code=(v,x,y,s=15,c='note')=>text(v,x,y,s,c,'serial',400);
 function frame(x,y,w,hh,c='ink',r=1,sw=1.65,fill='cell'){
   return `<rect x="${n(x-w/2)}" y="${n(y-hh/2)}" width="${n(w)}" height="${n(hh)}" rx="${r}" class="${c} ${fill}" stroke-width="${sw}"/>`
 }
 function glyph(v,x,y,s=44,c='ink',sel=false){
   let wide=v==='漂亮'||v==='不是'||v==='醒？',size=wide?s*1.67:s;
   return `<g class="sq ${sel?'chosen':''}">`+frame(x,y,size,s,c,c==='alert'?s*.15:1,sel?2.65:1.55,sel?'current':'cell')+ (v?text(v,x,y,s*(wide?.607:.665),c):'')+`</g>`
 }
 const svg=(w,y,inner,label,other='')=>`<svg xmlns="http://www.w3.org/2000/svg" class="engraving" viewBox="0 0 ${w} ${y}" role="group" aria-label="${h(label)}" ${other}>${inner}</svg>`;
 const ticks=(x,y,r,count,length,offset=0)=>seq(count,i=>{
   const a=offset+360*i/count,k=i%10===0?2.2:i%5===0?1.6:1;
   return line(...pt(x,y,r,a),...pt(x,y,r+length*k,a),i%10?'rule':'note',i%5?1:1.35)
 });
 function medallion(id){
  let a=line(12,102,314,102,'rule',1,fine);
  if(id==='atlas'){
   a+=orbit(163,102,87,'rule')+ticks(163,102,74,72,4)+orbit(163,102,56,'mint',1,dash)+orbit(163,102,36,'rule')+
     seq(8,j=>glyph('睡颤游荡迷深漾透'[j],...pt(163,102,58,45*j-90),24,j===2?'alert':'mint'))+glyph('梦',163,102,38)
  }else if(id==='lex'){
   a+=seq(2,i=>{const x=125+76*i;return frame(x,102,70,70,'rule')+line(x,66,x,138,'rule',1,fine)+line(x-34,67,x+34,137,'rule',1,dash)+line(x+34,67,x-34,137,'rule',1,dash)+text('舒嫩'[i],x,102,54,i?'mint':'ink')})+
    stroke('M90 55V43H236V55','mint')+dot(163,43,3.3,'alert')+text('shūnèn',163,160,17,'note','py',400)
  }else{
   a+=[...'酥游游的'].map((t,i)=>glyph(t,94+46*i,68,37,i===2?'alert':'ink')).join('')+stroke('M140 92V101H186V92M163 102V121','mint',1.4)+head(163,121,90)+[...'后 一 游'.replaceAll(' ','')].map((t,i)=>text(t,117+46*i,144,25,i===2?'alert':'mint')).join('')
  }
  return svg(326,202,a,'栏目题图','aria-hidden="true"')
 }
 const marks=['full','round','point','empty','cross','sprout'],stepNames=['满格','全角句号','半角句点','空模','刻入','重生'];
 function phase(i,x,y,s,selected=false){
  const key=marks[i],color=i>3?'mint':'ink';
  let a=frame(x,y,s,s,color,1,selected?3:1.7,selected?'current':'cell');
  if(key==='full')a+=frame(x,y,s*.85,s*.85,color,0,0,'fill');
  if(key==='round')a+=orbit(x,y,s*.249,color,s*.062);
  if(key==='point'||key==='sprout')a+=dot(x,y,s*(i===2?.051:.089),color);
  if(key==='cross')a+=line(x-s*.19,y-s*.19,x+s*.19,y+s*.19,color,s*.049)+line(x-s*.19,y+s*.19,x+s*.19,y-s*.19,color,s*.049);
  return a
 }
 const pick=(i,label,content,state=false)=>`<g class="figure-key" role="button" tabindex="0" data-step="${i}" aria-label="${h(label)}" aria-pressed="${state}"><title>${h(label)}</title>${content}</g>`;
 function whole(small=false){
  const cx=620,cy=551,r=316;
  const pin=(i,title,art)=>small?art:`<g class="visit" data-visit="${i}"><title>${h(title)}</title>${art}</g>`;
  const zone=(k,content)=>`<g class="zone z${k}" data-zone="${k}" ${small?'':'role="link" tabindex="0" aria-label="打开'+plans[k-1].name+'"'}><title>${plans[k-1].name}</title>${content}</g>`;
  let a=`<g class="armature">`+seq(4,i=>{
    let x=i%2?1195:45,y=i>1?1013:47;
    return line(x-12,y,x+12,y,'rule',1.2)+line(x,y-12,x,y+12,'rule',1.2)+dot(x,y,2.3,i%2?'alert':'mint')
  });
  a+=orbit(cx,cy,r+43,'rule',1.3)+orbit(cx,cy,r+36,'rule')+orbit(cx,cy,r-43,'rule',1,fine)+ticks(cx,cy,r+17,240,6);
  a+=seq(20,j=>{const v=j*18;return line(...pt(cx,cy,r+47,v),...pt(cx,cy,r+64,v),'rule',1.15)});
  a+=ringseg(cx,cy,r+70,-62,62,'mint',1.2,dash)+ringseg(cx,cy,r+70,118,242,'mint',1.2,dash);
  a+=seq(8,i=>`<ellipse cx="${cx}" cy="${cy}" rx="${524-i*4}" ry="${129+i*7}" class="rule" stroke-width=".76" transform="rotate(${(i%2?-1:1)*(26+i*.68)} ${cx} ${cy})" opacity=".6"/>`);
  a+='</g>';
  // I. Different ways to occupy an equal comparison window.
  a+=zone(1,line(336,67,906,67,'note',1.1,fine)+
    pin(0,'满格刻',glyph('火',427,67,66,'ink')+cap('满格',427,127,19))+
    pin(1,'组合刻',frame(620,67,66,66)+code('fire',620,67,23,'ink')+cap('组合',620,127,19))+
    pin(2,'叠层刻',frame(813,67,66,66)+text('火',803,76,39)+text('ひ',828,51,22,'mint','jp',400)+cap('叠层',813,127,19)));
  // III. The last outline is still a form. Keep the space after it unmarked.
  const steps=['有','不是','無','0',''];
  a+=zone(3,steps.map((v,i)=>{
    const x=620+(i-2)*81;
    return pin(i,empties[i][1],glyph(v,x,173,37,i<2?'mint':'ink')+(i===4?cap('未刻',838,173,17):''))+(i<4?line(x+(i===1?35:23),173,x+(i===0?46:55),173,'note',1.25)+head(x+(i===0?46:55),173,0,'note',8):'')
  }).join(''));
  // VII. Six positions of a reusable square, around the whole field.
  let wheel='';
  for(let i=0;i<6;i++){
    const v=-90+60*i,[x,y]=pt(cx,cy,r,v),c=i<3?'ink':'mint',q=pt(cx,cy,r,v+52);
    wheel+=ringseg(cx,cy,r,v+8,v+52,c,2.45)+head(...q,v+142,c,15);
    let tx=x+(i<3?1:-1)*71,ty=y;
    if(i===0||i===3){tx=x;ty=y+(i===0?45:-48)}
    if(i===1||i===2){tx=x+91}
    wheel+=pin(i,stepNames[i],phase(i,x,y,58)+cap(stepNames[i],tx,ty,18,c))
  }
  wheel+=stroke('M590 850 C452 801 335 623 357 435','mint',1.6,dash)+head(357,435,-82,'mint',12);
  a+=zone(7,wheel);
  a+=text('凝实',620,333,65,'ink')+line(482,331,527,331,'mint',2)+line(713,331,758,331,'mint',2)+dot(482,331,3.8)+dot(758,331,3.8,'alert');
  // II and VI. Two axes, three occupied positions. A return and an alternative passage.
  let grid=line(620,424,620,711,'rule',1.6)+line(438,605,802,605,'rule',1.6)+pin(0,'生与醒',glyph('生',620,392,31))+pin(2,'死与醒',glyph('死',620,737,33))+pin(0,'生与醒',glyph('醒',414,605,33))+pin(1,'生与梦',glyph('梦',826,605,33));
  grid+=pin(0,'感觉域',glyph('想',497,497,59,'mint')+cap('感觉域',497,548,22,'mint'))+
    pin(1,'梦域',glyph('梦',743,497,59,'mint')+cap('梦域',743,548,22,'mint'))+
    pin(2,'逻辑域',glyph('伦',497,667,54)+cap('逻辑域',497,716,21));
  grid+=pin(3,'死与梦 · 第四位留白',`<rect x="679" y="625" width="118" height="81" class="blank-hit" pointer-events="all" stroke="none" fill="transparent"/>`);
  a+=zone(2,grid);
  let transitions=stroke('M497 458 C522 418 713 418 743 458','mint',2.4)+head(743,458,49,'mint',12)+pin(0,'掉 · 由女域到梦域',glyph('掉',597,429,33,'alert'))+pin(1,'炸 · 由男域到梦域',glyph('炸',643,429,33,'alert'));
  transitions+=line(538,497,702,497,'mint',1.8,dash)+head(702,497,0,'mint',12)+pin(2,'游 · 另一条入口',glyph('游',620,497,35,'mint'));
  transitions+=stroke('M705 556Q618 601 535 556','mint',2.3)+head(535,556,-149,'mint',12)+pin(3,'醒 · 由梦域返回',glyph('醒',620,579,32,'mint'));
  transitions+=pin(6,'醒？· 梦与空接壤',glyph('醒',779,575,28,'alert')+text('？',802,575,19,'alert'));
  transitions+=pin(4,'傻 · 单向',stroke('M460 665C410 665 432 733 464 695','alert',2.2)+head(464,695,-47,'alert',11));
  a+=zone(6,transitions);
  // IV. Two arcs flank the circular plate. Their outer contours are not a time scale.
  let flanks='';
  [female,male].forEach((list,j)=>{
    const a0=j?-51:231,a1=j?46:134;
    flanks+=ringseg(cx,cy,501,a0,a1,'mint',3)+ringseg(cx,cy,531,a0,a1,'rule',1.4)+ringseg(cx,cy,541,a0,a1,'mint',1.6,fine);
    flanks+=seq(list.length,i=>{
      const v=a0+(a1-a0)*i/(list.length-1),[x,y]=pt(cx,cy,501,v);
      return line(...pt(cx,cy,454,v),...pt(cx,cy,531,v),'rule',1.6)+pin(j*16+i,(j?'男域':'女域')+' · '+list[i],glyph(list[i],x,y,i===list.length-1?44:35,i===list.length-1?'alert':'mint'))
    });
    const x=j?1094:146;
    flanks+=pin(j*16,j?'男域九核':'女域十六核',cap(j?'男域':'女域',x,106,30,'ink')+cap(j?'九核':'十六核',x,148,20,'mint'));
    flanks+=stroke(j?'M1072 188L1015 188L957 220':'M168 188L225 188L283 220','rule',1.6)+dot(j?1072:168,188,4);
    for(let i=0;i<3;i++){
      const angle=a0+(a1-a0)*(.18+i*.315),[bx,by]=pt(cx,cy,562,angle);
      const stage=(j?['蓄压','临界','释放']:['展示','上升','溶解'])[i];
      flanks+=pin((j?[16,19,23]:[0,5,10])[i],stage,cap(stage,bx,by,20,'note'))
    }
  });
  a+=zone(4,flanks);
  // V. A colour turn remains legible through a change of shape at 执.
  let track=line(276,971,961,971,'rule',1.4)+line(290,971,607,971,'mint',2.2)+line(749,971,946,971,'alert',2.2);
  track+=reason.map((v,i)=>{
    let x=620+(i-3)*94;
    return pin(i,'逻辑域 · '+v,(i===4?frame(x,971,54,54,'ink',0,1.35,'diamond').replace('<rect ',`<rect transform="rotate(45 ${x} 971)" `):'')+glyph(v,x,971,i===6?58:43,i<4?'mint':i===4?'ink':'alert'))
  }).join('');
  track+=cap('逻辑域',157,970,24,'ink')+cap('冷定',459,1024,18,'mint')+cap('僵持',715,1024,18)+cap('失辨',885,1024,18,'alert')+cap('温度意象',1080,970,21);
  a+=zone(5,track);
  return svg(1240,1070,a,'凝实。三种字模、有到未刻、三域四位、感觉双弧、逻辑温度、域间往来与字模循环。',small?'aria-hidden="true"':'data-poster="true"')
 }

 // The questions and examples follow the two books. The original image never serves as a hit map.
 const scriptRows=[
  ['火','fire','ひ','着火的“火”。日语单独说火，这里读「ひ」。'],
  ['水','water','みず','水面、水声都能写这个“水”。这一格只取单独说水的读法「みず」。'],
  ['木','tree','き','这里选一棵树。单说树的“木”读「き」，换到“木材”还要再选读法。'],
  ['月','moon','つき','这里说天上的月亮。换到一年十二个月里去，英文的词和日语的读法都可能换。']
 ];
 const positions=[
  ['感觉域','生 · 醒','生','醒','我等得心里发急。','保留这一刻由谁来承受，也保留他在等什么。对感觉的分析落在这一位。'],
  ['梦域','生 · 梦','生','梦','我还在等船，脚下却已经是甲板。','仍有人在等。用来认定“我在哪儿”的依据可以在途中改变。'],
  ['逻辑域','死 · 醒','死','醒','解缆两次，过江一次。','抽去乘客的心情，仍可照发船记录复核两种计数。这里的“死”只说这一步抽去了什么。'],
  ['空域','死 · 梦','死','梦','第四位留白。','连承受这段历程的人和可复查的参照也撤去了。图上留白供指认。若给那里安上一个做梦的人，已经又有了承受者。']
 ];
 const empties=[
  ['有','确认','有一声碗响。','承认有这一声。接下来还可以问谁听见了。'],
  ['不是','域内改判','不是碗响，是杯子响。','声音还在。改判所听见的是什么。'],
  ['無','否定有无','这段录音里没有碗响。','问题还在，指定的这一项不在。写下一个“無”字，纸上的位置已经占了。'],
  ['0','数值为零','听到碗响就按键。按键次数为零。','“零”写十三画，数字 0 可以一笔写成。两边都有记录。按键次数为零，也还不能断定碗没有响过。'],
  ['','未刻','记录栏还空着。','留下了供填写的位置，尚未取定内容。没有填写，不能按零次处理。'],
  ['','全空','连记录栏也撤去。','再抽去候选、格位和记录的人。“全空”指这一步的极限。眼前尚可指认的空白只用来比照。']
 ];
 const qualities=[
  ['先牵住注意，未必已经看清。','先认作一整个评价。“漂亮”写两字，弧上只占一个核位。','成熟的储备已足，读 shú。这里和练熟一套动作的“熟”分开。','接触面移动时少有滞碍。','干涩的条件变了，才有润泽可说。','后一段接得住前一段的来势。','触感新鲜，还留着容易受触动的一面。','随力变形而保有连贯的支撑。','略一显露，使对方愿意照应。','有所牵引，又留着收回的余地。书中拟读 xiáo，与“娇”分用。','兴奋而欲表现。这里标出女域的一处核位。作为域名，“骚”兼指两路感觉资源。','放开时通透痛快。这一峰可以直接接到“掉”。','再起一层，越过平常的分寸表现自己。读 zuō。','一层层松软下来。这一峰也可以直接接到“掉”。','感觉迸开。由这一峰也可以到“掉”。','溶解到此可以收住。再转进梦中，是另一段行程。'],
  ['有话、有力，先收在内。闷着、收闷、闷骚都读 mēn。','收在里面的力有了重量和支点。','来势增强，逼近临界。行进中可带出“劲”。','摩擦和未加修饰的质地显出来。“野”在这里有了依托。','推进的方向偏离一贯的正向。','偏离之外，还有向既有规矩挑衅的意味。','余地极小，偏又向里紧逼一点。','把积蓄的势头向外送出。','压力全量放出。长弧末尾可接“空”，交代释放以后的情形。']
 ];
 const logic=[
  ['疑','这到底算第几趟？','“趟”从哪里算起，还没有定。'],
  ['辨','离岸与过江分开数。','船离岸以后折回，再次离岸才过江。两件事各有起讫。'],
  ['明','按离岸算两次，按过江算一次。','两种算法各有什么结果，已经明白。退票用哪一种，还须查约定。'],
  ['确','离岸两次，这一点可以定。','在选定的口径内，行程记录足以支持这项判断。'],
  ['执','凡是说“两趟”，就只能指离岸两次。','把已经确立的一条判据推到所有场合，连要问的问题变了也不换。'],
  ['昏','究竟问船开几次，还是问谁能退票？','几个问题挤到一处，刚才分得开的项目又混在一起。'],
  ['傻','兜了几圈，连该数什么也分不出来了。','沿用眼下的证据和分法，再问仍不能区分。换一个问题，或补一条约定，判断才有机会重启。']
 ];
 const travel=[
  ['掉','由女域到梦域','感觉的支撑忽然松脱，此处可以停，也可以续入梦中。'],
  ['炸','由男域到梦域','压力放尽。若后面另起梦景，才沿上弧接到梦域。'],
  ['游','另一条入口','“没掉，也没炸，又游了。”等候尚未结束，心神已到另一处。'],
  ['醒','由梦域返回','“醒？”还在查验此刻身在何处。新的参照立得住，才可循回弧返回。'],
  ['傻','旧题里的单向性','旧题、旧证据和旧分法都不变，再问一遍也生不出新的分别。'],
  ['擦边','感觉同空','极处一瞬失去支撑，仍能凭前后两边的反差，说出刚才发生了什么。'],
  ['接壤','梦同空','梦里还可以追问“醒？”时，发问的人仍在。再撤去这一个条件，才到图上的留白。'],
  ['对比','逻辑同空','一张白纸和一张写满字的纸放在一起，能引起新的分别。对比本身没有把一边送进另一边。']
 ];
 const cycles=[
  ['满格','整个位置已被取定。黑与白互换以后，满格仍占满一格。'],
  ['全角句号','以圈形示意。这里比较看得见的形态，字宽并不因此缩小。'],
  ['半角句点','由圈换成点。若只能在原版上削去材料，圈心已经削空，未必还印得出居中的点。'],
  ['空模','内容暂退，格位还在。能否再写，取决于这一格可否复用。'],
  ['刻入','叉号标出新的一次取定。它是本图的一步记号，重写未必先画这个叉。'],
  ['重生','同一位置可以再有一点。即使重写原字，擦除和重写也已经进入这次经历。']
 ];
 const stageNames=['展示','上升','溶解','蓄压','临界','释放'];
 const per=(arr,k,fn)=>arr.map((item,i)=>pick(i,item[0],fn(item,i),i===k)).join('');
 function scriptLayout(k,row,readings){
  const [han,latin,kana]=scriptRows[row];let a='';
  ['满格刻','组合刻','叠层刻'].forEach((name,i)=>{
    const x=154+266*i,c=i===k?'mint':'ink';
    let b=frame(x,203,218,218,c,1,i===k?3:1.5,i===k?'current':'cell');
    b+=line(x-107,203,x+107,203,'rule',1,fine)+line(x,96,x,310,'rule',1,fine);
    b+=code('0'+(i+1),x,50,20,i===k?'mint':'note');
    if(i===0)b+=text(han,x,203,160,c);
    if(i===1)b+=[...latin].map((t,j)=>code(t,x+(j-(latin.length-1)*.5)*36,204,49,c)).join('');
    if(i===2)b+=text(han,x,221,121,c)+ (readings?text(kana,x,131,33,'mint','jp',400):'');
    b+=text(name,x,370,32,c)+cap(['中文','English','日本語'][i],x,422,21,'note');
    a+=pick(i,name,b,k===i)
  });
  return a
 }
 function quadrants(k){
  let a=line(419,67,419,401,'note',1.55)+line(87,234,753,234,'note',1.55);
  a+=glyph('生',419,38,42,k<2?'mint':'ink')+glyph('死',419,430,42,k>=2?'mint':'ink');
  a+=glyph('醒',54,234,42,k%2?'ink':'mint')+glyph('梦',786,234,42,k%2?'mint':'ink');
  a+=per(positions,k,([title],i)=>{
    const x=253+(i%2)*334,y=i<2?135:330,c=i<2?'mint':'ink';
    if(i===3)return `<rect x="440" y="254" width="292" height="154" class="blank-hit" fill="transparent" stroke="none" pointer-events="all"/>`;
    let b=frame(x,y,290,155,c,5,i===k?3.5:1.3,i===k?'current':'cell');
    b+=glyph('想梦伦'[i],x-62,y-27,42,c)+text(title,x+29,y-27,29,c);
    const keys=[['掉','炸'],[...'睡颤游荡迷深'],reason][i];
    b+=keys.map((t,j)=>glyph(t,x+(j-(keys.length-1)*.5)*(i===0?60:i===1?40:37),y+33,i===0?44:30,'掉炸傻'.includes(t)?'alert':c)).join('');
    return b
  });
  return a
 }
 function blankLayout(k){
  let a='';
  const x=steps=>85+134*steps;
  for(let i=0;i<5;i++){
    const c=i<2?'mint':'ink',size=80;
    let b=glyph(empties[i][0],x(i),203,size,c,k===i)+cap(empties[i][1],x(i),291,21,i===k?'mint':'note')+code('0'+(i+1),x(i),122,18);
    if(i>0)b+=line(x(i-1)+(i===2?70:46),203,x(i)-(i===1?74:46),203,'note',1.25)+head(x(i)-(i===1?74:46),203,0,'note',9);
    a+=pick(i,empties[i][1],b,i===k)
  }
  a+=pick(5,'全空',cap('全空',755,291,21,k===5?'mint':'note')+code('06',755,122,18)+`<rect class="blank-hit" x="695" y="146" width="122" height="118" pointer-events="all"/>`,k===5);
  a+=line(42,338,790,338,'rule')+text(['有所指','另有所指','撤去所问之物','数值仍已填写','空格还在','连格位也撤去'][k],420,387,28);
  return a
 }
 function arcLists(long){
  const lower=male.slice();if(long)lower.splice(5,0,'野');
  return [female,lower]
 }
 function doubleArc(k,long){
  const [f,m]=arcLists(long);let a='';
  const point=(s,i,w)=>[52+736*(i/(w-1)),s?384-127*(1-Math.cos(i/(w-1)*Math.PI))/2:84+117*(1-Math.cos(i/(w-1)*Math.PI))/2];
  [f,m].forEach((v,j)=>{
   a+=stroke('M'+v.map((_,i)=>point(j,i,v.length).map(n).join(' ')).join(' L'),'mint',2.25);
   let item=j?k-f.length:k;
   v.forEach((t,i)=>{
     let [x,y]=point(j,i,v.length),isEnd=i===v.length-1,isWild=t==='野';
     const s=isEnd?46:i===1&&!j?31:35;
     let b=glyph(t,x,y,s,isEnd?'alert':isWild?'blue':'mint',i===item);
     if(isWild)b+=orbit(x,y-32,6,'blue',2)+cap('插入',x,y+38,17,'blue');
     if(i===item)b+=dot(x,y+(j?-1:1)*(isWild?32:s*.5+12),isWild?3.3:4.5,'alert');
     a+=pick((j?f.length:0)+i,(j?'男域 ':'女域 ')+t,b,i===item)
   });
   const y=j?445:29;
   const spans=j?[[26,211],[232,604],[625,815]]:[[26,202],[223,494],[515,815]];
   spans.forEach(([x,X],i)=>{
     a+=line(x,y,(x+X)/2-33,y,'rule',1.7)+line((x+X)/2+33,y,X,y,'rule',1.7)+cap(stageNames[j*3+i],(x+X)/2,y,20)
   });
   a+=text(j?'男域':'女域',j?100:663,j?301:100,30)+cap(j?'九核':'十六核',j?180:762,j?301:100,20,'mint')
  });
  if(long)a+=cap('余势',708,344,17)+glyph('空',784,344,33);
  else a+=cap('三峰可分别接到',615,346,20)+glyph('掉',738,346,37,'alert');
  return a
 }
 function cooling(k){
  const pts=reason.map((t,i)=>[84+112*i,[173,210,248,287,330,237,142][i]]);
  let a=cap('冷定',245,69,23,'mint')+cap('冻结',532,69,23)+cap('失辨',697,69,23,'alert');
  a+=line(62,107,445,107,'mint',4)+line(475,107,575,107,'ink',4)+line(604,107,784,107,'alert',4);
  a+=line(532,132,532,406,'rule',1.5,dash)+line(62,393,781,393,'rule',1.6);
  a+=pts.map(([x,y],i)=>{
   const c=i<4?'mint':i===4?'ink':'alert';
   return (i?line(...pts[i-1],x,y,c,3):'')+line(x,y,x,391,'rule',1.4,fine)+dot(x,393,3.5,c)
  }).join('');
  a+=pts.map(([x,y],i)=>{
   let c=i<4?'mint':i===4?'ink':'alert';
   let b=i===4?stroke('M532 273l58 57-58 57-58-57Z',c,1.7):'';
   if(i===4)b+=stroke('M527 255l-5 13 16 11-9 13 8 9 M530 358l9 12-13 12 7 15',c,2);
   return pick(i,reason[i],b+glyph(reason[i],x,y,i===6?73:57,c,i===k)+code('0'+(i+1),x,428,19,k===i?'mint':'note'),k===i)
  }).join('');
  return a
 }

 function routes(k){
   let a=frame(149,172,207,102,'mint',3,1.7)+frame(691,172,207,102,'mint',3,1.7);
   a+=text('感觉域',149,171,31,'mint')+text('梦域',691,171,31,'mint');
   a+=frame(149,365,207,112,'ink',3,1.7)+text('逻辑域',149,341,30);
   const top=k===0||k===1;
   a+=stroke('M149 108 C216 8 624 8 691 108','mint',top?4:1.7)+head(691,108,57,'mint',15);
   a+=line(267,171,572,171,'mint',k===2?4:1.7,dash)+head(572,171,0,'mint',15);
   a+=stroke('M592 237 Q420 325 248 237','mint',k===3?4:1.7)+head(248,237,-152,'mint',15);
   a+=stroke('M150 430C278 476 294 390 270 385','alert',k===4?4:1.8)+head(270,385,193,'alert',15);
   a+=stroke('M468 276L596 357','note',k===5?4:1.7,fine);
   a+=stroke('M690 237L690 355','note',k===6?4:1.7,dash);
   a+=line(270,383,573,383,'note',k===7?4:1.7)+line(270,374,270,392,'note',2)+line(573,374,573,392,'note',2);
   [[372,39],[468,39],[420,171],[420,280],[148,390],[540,320],[690,293],[420,383]].forEach(([x,y],i)=>{
    const v=travel[i][0],c=i===2||i===3?'mint':i<5?'alert':'ink';
    let b=i<5?glyph(v,x,y,i===4?42:48,c,i===k):
      frame(x,y,79,40,c,1,i===k?2:0,i===k?'current':'cell')+cap(v,x,y,21,i===k?'mint':'ink');
    a+=pick(i,v,b,i===k)
   });
   a+=cap('单向',309,432,18,'alert')+cap('空域',688,402,25);
   return a
 }
 function wheel(k,direct){
   const cx=420,cy=234,r=184,order=direct?[0,1,2,3,5]:[0,1,2,3,4,5];
   let a=orbit(cx,cy,r-34,'rule',1)+ticks(cx,cy,r-44,120,3.5);
   order.forEach((i,j)=>{
     const v=-90+60*i,to=v+((direct&&i===3)?120:60),[x,y]=pt(cx,cy,r,v),c=i>2?'mint':'ink';
     const focused=order[(j+1)%order.length]===k;
     let b=ringseg(cx,cy,r,v+14,to-14,c,focused?4:1.8, direct&&i===3?dash:'')+head(...pt(cx,cy,r,to-14),to+76,c,15);
     let tx=x+(i===0||i===3?102:i<3?112:-112);
     a+=pick(i,stepNames[i],b+phase(i,x,y,65,i===k)+cap(stepNames[i],tx,y,23,c),k===i)
   });
   a+=phase(k,cx,cy-12,117,true)+text(stepNames[k],cx,cy+84,24,k>3?'mint':'ink');
   return a
 }
 const about=[
  '原图以三个等大的格子比较写法。这里增列水、木、月。外框只为对照，英文照常横排，日语只举加注假名的写法。',
  '原图把感觉、梦与逻辑排在四位图中。在语言书里，“骚域”只合女、男两路。这幅图另借理论书的三个运行域，按当事人与参照两项条件安排。',
  '旧图在 0 下标出十三刀。十三画说的是汉字“零”。把字写进格子、写多少画、值是多少，可以分别查问。',
  '原图写的是一次走法。按母序，女域十六核，男域九核。长弧可以插入“野”，也可以带出“劲”。二字各有归属，核数不因多写几字而增加。',
  '原图从冷定画到热寂。折线说明判断还能不能调整，图中没有摄氏度数。不同的人可以各走其中一段。',
  '原图把擦边、接壤与对比画在空处。这里把三线同可以往返的路径分开。对比一线两端封口，两项可以比较，彼此不相通。',
  '原图沿六个位置绕行。按理论书的讨论，叉号只记一种写法。从空模重新落笔，也可以不经过叉号。字形的再现与同一次经历的延续须分开查验。'
 ];
 function describe(id,k,mode){
   if(id===1){
     const [han,latin,kana,extra]=scriptRows[mode.row];
     return [['满格刻','组合刻','叠层刻'][k],[han,latin,mode.kana?'「'+han+'（'+kana+'）」':'「'+han+'」'][k],
      [extra,'这里依次排入 '+latin.length+' 个字母。换一组字母，原有的词界也可能跟着变。',mode.kana?'标出「'+kana+'」，就给这一次的“'+han+'”选定了读音。保留汉字，另加一层读音。':'撤去注音，汉字仍在。这里少给了哪一项信息？'][k]]
   }
   if(id===2){let [a,b,,,c,d]=positions[k];return [a+'　'+b,c,d]}
   if(id===3){let [,a,b,c]=empties[k];return [a,b,c]}
   if(id===4){
    let j=k>=female.length?1:0,i=k-j*female.length,v=arcLists(mode.long)[j][i],idx=(j?male:female).indexOf(v);
    return [(j?'男域':'女域')+'　'+(idx<0?'长弧插入':'第 '+(idx+1)+' 核'),v,idx<0?'“野”写路数的粗放，以“糙”为核。原例放在“邪”和“痞”之间，仍不另占一个核位。':qualities[j][idx]]
   }
   if(id===5)return logic[k];
   if(id===6){const [a,b,c]=travel[k];return [b,a,c]}
   return ['字模循环',cycles[k][0],cycles[k][1]]
 }
 const getSteps=(id,m)=>[[],['满格','组合','叠层'],positions.map(a=>a[0]),empties.map(a=>a[1]),arcLists(m.long).flat(),reason,travel.map(a=>a[0]),stepNames][id];
 const draw=(id,k,m)=>[null,()=>scriptLayout(k,m.row,m.kana),()=>quadrants(k),()=>blankLayout(k),()=>doubleArc(k,m.long),()=>cooling(k),()=>routes(k),()=>wheel(k,m.direct)][id]();
 const opt=(val,txt,active,t='choose')=>`<button type="button" aria-pressed="${active}" data-${t}="${val}">${h(txt)}</button>`;
 const variants=(id,k,m)=>{
   if(id===1)return scriptRows.map(([w],i)=>opt(i,w,i===m.row,'row')).join('')+opt('kana',m.kana?'收起假名':'添上假名',m.kana,'variant');
   if(id===2)return [opt(0,'生',k<2,'axis'),opt(1,'死',k>=2,'axis'),'<span class="short-rule"></span>',opt(2,'醒',k%2===0,'axis'),opt(3,'梦',k%2===1,'axis')].join('');
   if(id===4)return opt('roots','只看母序',!m.long,'variant')+opt('route','长弧加“野”',m.long,'variant');
   if(id===7)return opt('via','经由叉号',!m.direct,'variant')+opt('direct','直接重写',m.direct,'variant');
   return ''
 };

 // A scrollable drawing retains the same centre on zoom. At normal scale the
 // reader can scroll the page without the plate capturing the gesture.
 function panZoom(view,plane,controls,max=4){
  let z=1,held=null,moved=false;
  const label=$('[data-size]',controls),minus=$('[data-less]',controls),plus=$('[data-more]',controls);
  function zoom(amt,x=.5,y=.5){
   const width=view.clientWidth,height=view.clientHeight;
   const fx=(view.scrollLeft+width*x)/Math.max(view.scrollWidth,1),fy=(view.scrollTop+height*y)/Math.max(view.scrollHeight,1);
   z=clamp(amt,1,max);
   plane.style.setProperty('--zoom',z);
   view.dataset.zoomed=z>1?'yes':'no';
   label.textContent=Math.round(z*100)+'%';minus.disabled=z===1;plus.disabled=z===max;
   view.scrollLeft=view.scrollWidth*fx-width*x;view.scrollTop=view.scrollHeight*fy-height*y
  }
  label.onclick=()=>zoom(1);minus.onclick=()=>zoom(z-.5);plus.onclick=()=>zoom(z+.5);
  view.addEventListener('dblclick',e=>{
    if(e.target.closest('[role=link],[role=button]'))return;
    const b=view.getBoundingClientRect();zoom(z>1?1:2.5,(e.clientX-b.x)/b.width,(e.clientY-b.y)/b.height)
  });
  view.addEventListener('pointerdown',e=>{
   moved=false;if(z===1||e.pointerType==='touch'||e.button!==0)return;
   held=[e.clientX,e.clientY,view.scrollLeft,view.scrollTop,e.pointerId]
  });
  view.addEventListener('pointermove',e=>{
   if(!held||e.pointerId!==held[4]||!e.buttons)return;
   const dx=held[0]-e.clientX,dy=held[1]-e.clientY;
   if(!moved&&Math.hypot(dx,dy)<4)return;
   if(!moved){view.setPointerCapture(e.pointerId);moved=true}
   view.scrollLeft=held[2]+dx;view.scrollTop=held[3]+dy
  });
  view.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopImmediatePropagation();moved=false}},true);
  for(const key of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(key,()=>held=null);
  zoom(1);
  return zoom
 }
 const toolbar=(label)=>`<div class="pan-tools" role="group" aria-label="${h(label)}">${ib('minus','缩小','data-less',17)}<button data-size title="还原比例" aria-label="还原比例">100%</button>${ib('plus','放大','data-more',17)}</div>`;
 const modeName=()=>L.isInk()?'炫酷式':'纸张式';
 function posterLink(){
  const words='凝实-'+modeName()+'.svg';
  return `<a class="textlink" href="assets/folio/${words}" download="${words}" data-save-poster>${icon('download',16)}下载${modeName()} SVG</a>`
 }
 const srcOf=id=>'assets/folio/'+pad(id)+'.png';
 const artLink=(id,label='保存原图')=>`<a class="textlink" href="${srcOf(id)}" download="${pad(id)}-${plans[id-1].name}.png">${icon('download',16)}${label}</a>`;
 const original=(id,lazy=false)=>`<img src="${srcOf(id).replace('.png','.webp')}" width="${jacket.panels[id-1][1]}" height="${jacket.panels[id-1][2]}" alt="原图 ${pad(id)}　${plans[id-1].name}" draggable="false" ${lazy?'loading="lazy"':''}>`;
 const pickPoster=(n,i)=>L.navTo(n?'#solid/'+plans[n-1].key+(i!=null?'?at='+i:''):'#solid');
 const activate=(box,fn)=>{
   let keyPin=null;
   function focusPin(a,pin){
    if(keyPin){
     const group=keyPin.closest('[data-zone]');
     keyPin.classList.remove('reading');if(group)group.setAttribute('aria-label','打开'+plans[+group.dataset.zone-1].name)
    }
    keyPin=pin;
    if(!pin)return;
    pin.classList.add('reading');
    a.setAttribute('aria-label',plans[+a.dataset.zone-1].name+'，'+$('title',pin).textContent);
    pin.scrollIntoView({block:'nearest',inline:'nearest'})
   }
   const run=e=>{
    const a=e.target.closest('[data-zone],[data-step]');if(!a)return;
    const keyboard=e.type==='keydown';
    if(keyboard&&a.dataset.zone&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)){
     e.preventDefault();const pins=$$('[data-visit]',a),last=pins.length-1;
     if(last<0)return;
     let i=pins.indexOf(keyPin),back=e.key==='ArrowLeft'||e.key==='ArrowUp';
     i=e.key==='Home'?0:e.key==='End'?last:i<0?back?last:0:(i+(back?-1:1)+pins.length)%pins.length;
     focusPin(a,pins[i]);return
    }
    if(keyboard&&!['Enter',' '].includes(e.key))return;
    if(keyboard)e.preventDefault();
    const pin=keyboard?keyPin:e.target.closest('[data-visit]');
    fn(a,keyboard,pin?.dataset.visit)
   };
   box.addEventListener('focusout',()=>focusPin(null,null));
   box.addEventListener('click',run);box.addEventListener('keydown',run)
 };
 function enlarge(id,pic,raw=false,go){
  const target=id?plans[id-1].name:'凝实',title=(raw?'原图 ':'')+(id?pad(id)+'　':'')+target;
  const pop=modal(title,`<div class="expand-stage ${raw?'facsimile':''}" tabindex="0" aria-label="放大后可拖动或用方向键移动"><div class="expand-plane">${pic}</div></div>
    <div class="expand-bar">${toolbar('调整图幅')}${raw?artLink(id):id?'<button class="textlink" data-facsimile>查看原图</button>':posterLink()}</div>`,{cls:'plate-pop'});
  const view=$('.expand-stage',pop),plane=$('.expand-plane',pop);
  view.style.setProperty('--ratio',raw?jacket.panels[id-1][1]/jacket.panels[id-1][2]:id?840/466:1240/1070);
  panZoom(view,plane,pop,6);
  if(raw){
   const img=$('img',plane);
   img.style.setProperty('--img-aspect',img.width/img.height);
   plane.style.setProperty('--ratio',img.getAttribute('width')/img.getAttribute('height'))
  }else{
   if(id)$('[data-facsimile]',pop).onclick=()=>enlarge(id,original(id),true);
   activate(view,(a,keyboard,index)=>{
    if(a.hasAttribute('data-zone')){close();pickPoster(+a.dataset.zone,index)}
    else if(go){close();go(+a.dataset.step)}
   })
  }
 }
 function sectionNav(id){
  return `<nav class="solid-nav" aria-label="凝实图目"><a href="#solid" ${id?'':'aria-current="page"'}>总图</a>${plans.map(p=>`<a href="#solid/${p.key}" ${id===p.id?'aria-current="page"':''}><span>${pad(p.id)}</span>${p.name}</a>`).join('')}</nav>`
 }
 function poster(){
  paint(`<section class="wrap folio-page">
   ${sectionNav(0)}
   <div class="index-folio">
    <div class="index-caption">
     <div class="over">未来汉语　/　七图合观</div><h1>凝实</h1>
     <p>两条弧，一条到<a class="glyph" href="#solid/arcs?at=15">掉</a>，一条到<a class="glyph" href="#solid/arcs?at=24">炸</a>。没掉，也没炸，怎么入梦？<span class="journey">看图心的<a class="glyph" href="#solid/flow?at=2">游</a>。</span></p>
     <p>点字细看。也可用 <span lang="en">Tab</span> 键换图，方向键选字，回车进入。</p>
     <div class="folio-key"><span>形与位置</span><span>生成与往复</span><span>转折与终止</span></div>
     <div class="poster-actions"><button class="btn fill" data-enlarge>${icon('move',17)}放大总图</button>${posterLink()}</div>
     <div class="index-notes"><a class="textlink" href="#read/ch07s6">从“凝实”读起 ${icon('right',16)}</a><a class="textlink" href="${sibling}#read/ch07f5">对读字模循环 ${icon('diag',16)}</a></div>
    </div>
    <div class="index-plate"><div class="drawing-stage" tabindex="0" aria-label="凝实总图，按 Tab 换图，方向键选字，回车细看"><div class="zoom-plane">${whole()}</div></div><div class="poster-tools">${toolbar('总图比例')}<div>${ib('move','放大总图','data-enlarge')}${ib('share','复制总图链接','data-link-plate')}${markBtn('#solid','凝实','七幅图合观','凝实')}</div></div></div>
   </div>
   <div class="folio-directory"><div class="folio-heading"><h2>七幅原图</h2><span>点图看原稿，点图题进入交互图。</span></div>
   <div class="archive-grid">${plans.map(p=>`<article>
     <button class="negative" data-open-raw="${p.id}" aria-label="展开原图 ${p.name}">${original(p.id,true)}${icon('move',15)}</button>
     <a href="#solid/${p.key}"><small>${pad(p.id)}</small><span>${p.name}</span>${icon('right',17)}</a>
     <p>${p.question}</p></article>`).join('')}</div>
   <p class="source-line">原图保留早期用字与排法。交互图按两书定稿重绘，图下可查相应段落。<a class="textlink" href="#figures">全书图表目录 ${icon('right',15)}</a></p></div>
  </section>`);
  const el=$('.index-plate');
  panZoom($('.drawing-stage',el),$('.zoom-plane',el),el);
  activate(el,(a,keyboard,index)=>pickPoster(+a.dataset.zone,index));
  $$('[data-enlarge]').forEach(b=>b.onclick=()=>enlarge(0,whole()));
  $$('[data-open-raw]').forEach(b=>b.onclick=()=>{let i=+b.dataset.openRaw;enlarge(i,original(i),true)});
  $('[data-link-plate]').onclick=()=>linkHere();
  on(document,'foliochange',()=>$$('[data-save-poster]').forEach(a=>a.outerHTML=posterLink()))
 }
 function detail(plan,p){
  const {id,key,name,question,ref,refName,to,toName}=plan;
  L.setTitle(name+' · 凝实');
  const m={long:p.get('long')==='1',direct:p.get('direct')==='1',row:clamp(Math.trunc(+p.get('row')),0,3),kana:p.get('kana')!=='0'};
  const order=()=>getSteps(id,m).map((_,i)=>i).filter(i=>!(id===7&&m.direct&&i===4));
  let k=p.has('at')?clamp(Math.trunc(+p.get('at')),0,getSteps(id,m).length-1):[0,0,0,0,1,3,2,0][id];
  if(!order().includes(k))k=5;
  let auto=0;
  paint(`<section class="wrap folio-page">${sectionNav(id)}
   <header class="folio-heading head-diagram"><h1><small>${pad(id)}</small>${name}</h1>
     <div class="diagram-utils"><button data-raw>原图 ${icon('open',15)}</button>${ib('share','复制当前读法的链接','data-link-plate')}<span id="keep-plate"></span></div></header>
   <div class="studio">
    <div class="sketch">
     <div class="drawing-stage" tabindex="0" aria-label="${name}，点选图中各项切换读法"><div class="zoom-plane"></div></div>
     <div class="poster-tools">${toolbar(name+'比例')}<div class="sketch-buttons">${ib('back','上一步','data-prev') }<button data-play>逐步看</button>${ib('next','下一步','data-next')}${ib('move','放大交互图','data-enlarge')}</div></div>
    </div>
    <div class="detail-reading"><div class="over">${question}</div>
     <div class="control-set variants" aria-label="切换条件"></div>
     <div class="plate-answer" aria-live="polite" aria-atomic="true"></div>
     <div class="control-set sequence-opts" aria-label="选择图中位置"></div>
     <div class="folio-related"></div>
    </div>
   </div>
   <aside class="old-and-new">
    <button class="negative" data-raw aria-label="看原图 ${name}">${original(id,true)}${icon('move',16)}</button>
    <div><h2>对读原图</h2><p>${about[id-1]}</p>
    <div class="original-actions"><button class="textlink" data-raw>展开原图 ${icon('move',15)}</button>${artLink(id)}</div></div>
   </aside>
   <nav class="adjacent" aria-label="相邻图"><a href="${id>1?'#solid/'+plans[id-2].key:'#solid'}">${icon('left',16)}${id>1?plans[id-2].name:'总图'}</a><a href="#solid">${icon('tiles',16)}<span>凝实</span></a><a href="${id<7?'#solid/'+plans[id].key:'#solid'}">${id<7?plans[id].name:'总图'}${icon('right',16)}</a></nav>
  </section>`);
  const board=$('.sketch'),plane=$('.zoom-plane',board),view=$('.drawing-stage',board),control=$('.detail-reading'),play=$('[data-play]');
  panZoom(view,plane,board);
  function locationOf(){
    return url('solid/'+key,{at:k,row:id===1&&m.row?m.row:null,kana:id===1&&!m.kana?0:null,long:id===4&&m.long?1:null,direct:id===7&&m.direct?1:null})
  }
  function render(sync=true){
   let labels=getSteps(id,m),[heading,line,body]=describe(id,k,m);
   const prev=document.activeElement,owned=main.contains(prev)&&prev.closest('[data-jump],[data-step],[data-axis],[data-row],[data-variant]');
   const flag=owned?['jump','step','axis','row','variant'].find(key=>owned.hasAttribute('data-'+key)):null;
   const attr=flag?owned.getAttribute('data-'+flag):'';
   plane.innerHTML=svg(840,466,draw(id,k,m),name);
   $('.variants').innerHTML=variants(id,k,m);
   $('.plate-answer').innerHTML=`<div class="answer-title"><h2>${h(heading)}</h2><span>${pad(order().indexOf(k)+1)} / ${pad(order().length)}</span></div><p class="sample">${h(line)}</p><p>${h(body)}</p>`;
   $('.sequence-opts').innerHTML=order().map(i=>(id===4&&i===16?'<div class="cut-kept"></div>':'')+opt(i,labels[i],i===k,'jump')).join('');
   const links=[[ref,refName]];
   if(id===4)links.push(['ch12f1','男域长弧']);
   if(id===1)links.unshift(['apZs1','2050 年英文']);
   const ext=id===4?'<a href="'+sibling+'#arc">对演双弧 '+icon('diag',14)+'</a>':'';
   $('.folio-related').innerHTML=links.map(([x,t])=>`<a href="#read/${x}">${h(t)} ${icon('right',14)}</a>`).join('')+`<a href="${sibling}#read/${to}">对读《意识生成器》· ${h(toName)} ${icon('diag',14)}</a>${ext}`;
   $('#keep-plate').innerHTML=markBtn(locationOf(),name+' · '+heading,line,'凝实');
   if(flag&&attr!=null)$(`.studio [data-${flag}="${attr}"]`)?.focus({preventScroll:true});
   if(sync)replace(locationOf())
  }
  function stop(){
   clearTimeout(auto);auto=0;play.innerHTML=icon('play',15)+'逐步看';play.setAttribute('aria-pressed','false')
  }
  function choose(i,keyFocus=false){
   stop();k=i;render();
   if(keyFocus)$(`[data-step="${i}"]`,plane)?.focus({preventScroll:true})
  }
  function step(sign){
   const os=order();k=os[(os.indexOf(k)+sign+os.length)%os.length];render()
  }
  play.onclick=()=>{
   if(auto){stop();return}
   const advance=()=>{step(1);if(k===order().at(-1))stop();else auto=setTimeout(advance,3300)};
   play.innerHTML=icon('pause',15)+'暂停';play.setAttribute('aria-pressed','true');
   if(k===order().at(-1)){k=0;render()}
   auto=setTimeout(advance,1800)
  };
  $('[data-prev]').onclick=()=>{stop();step(-1)};
  $('[data-next]').onclick=()=>{stop();step(1)};
  activate(view,(a,keyboard)=>choose(+a.dataset.step,keyboard));
  control.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   const d=b.dataset;stop();
   if('jump'in d)k=+d.jump;
   if('axis'in d)k=+d.axis<2?+d.axis*2+k%2:k-k%2+(+d.axis-2);
   if('row'in d){m.row=+d.row;m.kana=true}
   if(d.variant==='kana'){m.kana=!m.kana;k=2}
   if(['roots','route'].includes(d.variant)){
    const old=getSteps(id,m)[k];m.long=d.variant==='route';
    k=m.long?getSteps(id,m).indexOf('野'):getSteps(id,m).indexOf(old==='野'?'糙':old)
   }
   if(['via','direct'].includes(d.variant)){m.direct=d.variant==='direct';k=3}
   render()
  });
  $$('[data-raw]').forEach(b=>b.onclick=()=>{stop();enlarge(id,original(id),true)});
  $('[data-link-plate]').onclick=()=>{stop();replace(locationOf());linkHere()};
  $('[data-enlarge]').onclick=()=>{stop();enlarge(id,plane.innerHTML,false,choose)};
  on(document,'visibilitychange',()=>{if(document.hidden)stop()});
  teardown(stop);render(false);stop()
 }
 // A native a[download] can navigate away from file: instead of saving a copy.
 // Only load the separate offline bundle if the reader actually asks to save.
 let offline;
 function nativeCopies(){
  if(!offline)offline=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src='assets/folio/local.js';
   script.onload=()=>{const data=window.OfflineFolio;delete window.OfflineFolio;script.remove();resolve(data)};
   script.onerror=()=>{script.remove();offline=null;reject(new Error('no gallery data'))};
   document.head.append(script)
  });
  return offline
 }
 async function saveArt(e){
  const a=e.target.closest('a[download][href^="assets/folio/"]');
  if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();const src=a.getAttribute('href'),name=src.split('/').pop();
  try{
   const data=await nativeCopies(),[sum,raw]=data[name];
   const bytes=Uint8Array.from(atob(raw),ch=>ch.charCodeAt(0));
   if(globalThis.crypto?.subtle){
    const key=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
    if(key!==sum)throw Error('different image')
   }
   file(a.download,bytes,name.endsWith('.svg')?'image/svg+xml':'image/png');
   say('已请求保存 '+a.download)
  }catch{
   offline=null;
   modal('保存图版','<p>请在新页里打开图版，选择“另存为”。</p><p class="actions"><a href="'+h(src)+'" class="btn fill" target="_blank" rel="noopener">另页查看</a></p>')
  }
 }
 function start({args,p}){
  if(location.protocol==='file:')on(document,'click',saveArt);
  const plan=plans.find(a=>a.key===args[0]||pad(a.id)===args[0]);
  if(!plan)return poster();
  return detail(plan,p)
 }
 Object.assign(L,{whole,plans,medallion});
 add('solid','凝实',start)
})(Lab);
