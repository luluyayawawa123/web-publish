// 沿途计时取自日视。不可把通过顺序、个人暂列、累计暂列三列混用。
window.passageLink=(ed,leg,icon)=>{
  const pts=window.HAKONE_TIMING_POINTS[ed]?.[leg];
  if(!pts)return '';
  const lead=ed===99&&leg===1?'蒲田快 65 秒，交棒时却慢了 15 秒':pts.map(p=>p.place).join(' · ');
  return `<a class="passage-link" href="#passage/${ed}/${leg}"><span><b>${ed===99&&leg===1?'新田颯与富田峻平':('第 '+ed+' 回 · '+leg+' 区沿途计时')}</b><small>${lead}</small></span><strong>逐站对比 ${icon('arrow',17)}</strong></a>`;
};
window.createPassage=({archiveUI,esc,intro,more,notice,external,watchTables})=>{
  const data=window.HAKONE_TIMING_POINTS;
  const years=window.HAKONE_ARCHIVE.filter(y=>data[y.edition]).sort((a,b)=>b.edition-a.edition);
  const fmt=secs=>{
    if(secs==null)return '—';
    const h=Math.floor(secs/3600),m=Math.floor(secs/60)%60,s=String(secs%60).padStart(2,'0');
    return (h?h+':'+String(m).padStart(2,'0'):m)+':'+s;
  };
  const diff=n=>n===0?'同秒':(n<0?'快 ':'慢 ')+Math.abs(n)+' 秒';
  const label=n=>n===-1?'参考':n>0?'第 '+n:'—';
  const option=(v,t,sel)=>`<option value="${v}" ${v===sel?'selected':''}>${esc(t)}</option>`;
  const route=(e,l,k)=>'passage/'+e+'/'+l+(k?'-'+k:'');
  const source=(ed,p)=>({url:'https://www.ntv.co.jp/hakone/backnumber/'+ed+'/tsuka/'+p.k+'.html',name:'日视 · '+p.place+'快报（站外）'});
  const runnerName=r=>r.name||r.team;
  const status=r=>r.status?' <small>本棒'+esc(r.status)+'</small>':'';
  const finishLabel=l=>l===10?'总终点':l===5?'往路终点':'交棒';
  function parse(slug,num){
    const ed=Number(slug||99),[legPart,k]=String(num||1).split('-'),l=Number(legPart);
    const pts=data[ed]?.[l];
    if(!pts)return null;
    const idx=k?pts.findIndex(p=>p.k===k):0;
    if(idx<0)return null;
    const runners=archiveUI.schoolRows(ed).map(s=>s.splits[l-1]);
    return {ed,l,pts,idx,runners};
  }
  function defaults(group){
    const {ed,l,runners,pts}=group;
    if(ed===99&&l===1)return ['新田颯','富田峻平'].map(name=>runners.find(r=>r.name===name).i);
    const sorted=runners.filter(r=>r.secs&&r.place).sort((a,b)=>a.place-b.place);
    const a=sorted[0];
    // 比较区间冠军和中途最快的另一位，尽量展示跑法差异。
    const b=sorted.find(r=>r!==a&&pts.some(p=>p.rows[r.i][1]===1))||sorted[1];
    return [a.i,b.i];
  }
  function headline(g,x,y){
    if(g.ed===99&&g.l===1&&g.runners[x]?.name==='新田颯'&&g.runners[y]?.name==='富田峻平')return '从蒲田到鹤见，65 秒如何逆转？';
    return '第 '+g.ed+' 回 · '+g.l+' 区两人对比';
  }
  function battle(g,x,y){
    const {l,runners,pts}=g,a=runners[x],b=runners[y];
    if(!a||!b||a===b)return '<p class="footnote">请在左右两栏选择不同的选手。</p>';
    const lines=pts.map(p=>[p.place,p.km+' km',p.rows[x][2],p.rows[y][2]]);
    lines.push([finishLabel(l),'全区间',a.secs,b.secs]);
    const ua=esc(runnerName(a)),ub=esc(runnerName(b));
    let recent='';
    const rows=lines.map(([name,km,ta,tb],i)=>{
      const prev=lines[i-1];
      const seg=(t,c)=>t==null?null:!prev?t:prev[c]==null?null:t-prev[c];
      const ax=seg(ta,2),by=seg(tb,3),ok=ta!=null&&tb!=null;
      const last=i===lines.length-1;
      if(last&&ax!=null&&by!=null&&ax>0&&by>0){
        recent=`从${prev[0]}到${name}，${ua}用时 ${fmt(ax)}，${ub}用时 ${fmt(by)}。${ax===by?'两人这一段用时相同。':(ax<by?ua:ub)+'这一段快了 '+Math.abs(ax-by)+' 秒。'}`;
      }
      const cell=(t,s)=>`<td>${fmt(t)}${prev?'<small>'+(s>0?fmt(s):'—')+'</small>':''}</td>`;
      return `<tr ${last?'class="passage-end"':''}><th scope="row">${esc(name)}<small>${km}</small></th>${cell(ta,ax)}${cell(tb,by)}<td>${ok?diff(ta-tb):'—'}${prev?'<small>'+(ax>0&&by>0?diff(ax-by):'—')+'</small>':''}</td></tr>`;
    }).join('');
    return `<div class="table-wrap"><table class="passage-duel" aria-label="两人本棒计时与分段用时"><thead><tr><th>地点</th><th>${ua}${status(a)}</th><th>${ub}${status(b)}</th><th>左比右</th></tr></thead><tbody>${rows}</tbody></table></div>
      ${recent?`<p class="passage-result">${recent}</p>`:''}`;
  }
  function station({ed,l,runners,pts},idx,sort){
    const p=pts[idx],column=Number(sort);
    const weight=n=>n>0?n:n===-1?999:1000;
    const ordered=runners.slice().sort((a,b)=>weight(p.rows[a.i][column])-weight(p.rows[b.i][column])||a.i-b.i);
    const rows=ordered.map(r=>{
      const [pos,rank,elapsed,overall,total]=p.rows[r.i];
      const school=`<a href="#archive/${ed}/s${r.i+1}">${esc(r.team)}</a>`;
      const personal=r.name?`<a href="#${archiveUI.athleteURL(r.name)}" lang="ja">${esc(r.name)}</a>`:'—';
      const cell=(v,order,col)=>`<td class="${column===col?'sorted':''}">${fmt(v)}<small>${label(order)}</small></td>`;
      return `<tr><td class="${column===0?'sorted':''}">${pos??'—'}</td><td>${personal}<small>${school}</small>${status(r)}</td>${cell(elapsed,rank,1)}${cell(total,overall,3)}</tr>`;
    }).join('');
    const alternate=p.also?.map(([i,name])=>esc(runners[i].team)+' · 大会记作 '+esc(runners[i].name||'—')+'，日视记作 '+esc(name));
    return `<p class="passage-station"><strong>${esc(p.place)}</strong> 距本棒起点 ${p.km} 公里</p>
      ${p.note?notice(esc(p.note)):''}
      <div class="table-wrap"><table class="passage-field" aria-label="${esc(p.place)}的通过顺序、区间和累计用时"><thead><tr><th>通过</th><th>选手 / 队伍</th><th>本棒用时<small>区间暂列</small></th><th>全队累计<small>综合暂列</small></th></tr></thead><tbody>${rows}</tbody></table></div>
      ${alternate?`<details class="year-notes"><summary>本站姓名对照（${alternate.length} 条）</summary>${alternate.map(s=>'<p>'+s+'</p>').join('')}</details>`:''}
      <p class="footnote">${more('查看本区成绩与原表','archive/'+ed+'/'+l)}</p>`;
  }
  function view(slug,num){
    const g=parse(slug,num);
    if(!g)return '';
    const {ed,l,runners,pts,idx}=g,[x,y]=defaults(g);
    const choices=runners.filter(r=>r.secs||pts.some(p=>p.rows[r.i][2]));
    const pick=(id,name,index)=>`<label>${name}<select id="passage-${id}">${choices.map(r=>option(r.i,runnerName(r)+(r.name?' · '+r.team:''),index)).join('')}</select></label>`;
    const issues=new Map();
    for(const p of pts)if(p.note)issues.set(p.note,[...(issues.get(p.note)||[]),p.place]);
    return `<div class="wrap passage" data-edition="${ed}" data-leg="${l}">
      ${intro('沿途计时','CHECKPOINTS','第 74 至 102 回 · 对比两人分段用时。',more('百届成绩库','archive'))}
      <div class="passage-controls passage-jump">
        <label>届次<select id="passage-year">${years.map(o=>option(o.edition,'第 '+o.edition+' 回 · '+o.year+' 年',ed)).join('')}</select></label>
        <label>区间<select id="passage-leg">${Object.keys(data[ed]).map(n=>option(+n,(+n>5?'复路':'往路')+' · '+n+' 区',l)).join('')}</select></label>
        ${more('同届同区回顾','library/6/'+ed+'-'+l)}
      </div>
      <section><h2 id="passage-title">${headline(g,x,y)}</h2>
      <p class="footnote">大字是本棒累计用时，小字是从上一计时点跑到这里的用时。差值以左边选手为准。${l===1?'一区同时起跑。':'两人可能在不同时刻接棒，秒差只比较本棒耗时。'}</p>
      <div class="passage-controls">${pick('a','左侧选手',x)}${pick('b','右侧选手',y)}</div>
      <div id="passage-pair" aria-live="polite">${battle(g,x,y)}</div>
      ${ed===99&&l===1?more('读新田颯的突围经过','read/nitta-break'):''}
      <p class="footnote">中途用日视快报，${finishLabel(l)}据本站分区成绩表，含注明的参考、补录和待考记录。分段用时按两次读数相减，无法据此确定超越的具体位置。${window.HAKONE_RECORD_NOTES[ed]?.some(t=>t.l.includes(l))?'本区有校勘，详见分区表下方的说明。':''}${more('看分区成绩','archive/'+ed+'/'+l)}</p>
      ${issues.size?`<details class="year-notes"><summary>本区计时点校勘</summary>${[...issues].map(([msg,places])=>'<p>'+esc(places.join('、'))+' · '+esc(msg)+'</p>').join('')}</details>`:''}</section>
      <section><h2>各队经过这里时，谁在前面？</h2>
      <p class="footnote">通过顺序看路上谁先到。本棒暂列按接棒后的用时，全队累计从往路一区算起。并列沿用原表，同秒不另排。参考成绩不计正式排名，缺项和无法确认的名次标为“—”。</p>
      <div class="passage-controls"><label>计时点<select id="passage-stop">${pts.map((p,i)=>option(i,p.place+' · '+p.km+' km',idx)).join('')}</select></label>
      <label>排序<select id="passage-sort"><option value="0">通过顺序</option><option value="1">本棒暂列</option><option value="3">累计暂列</option></select></label></div>
      <div id="passage-rows">${station(g,idx,0)}</div>
      <div class="refs"><b>本区计时原表（站外）</b>${pts.map(p=>external(source(ed,p))).join('')}</div>
      <div class="bottom-nav">${more('查本届总成绩','archive/'+ed)}${more('看本区回顾','library/6/'+ed+'-'+l)}</div></section></div>`;
  }
  document.addEventListener('change',e=>{
    if(!e.target.matches('.passage select'))return;
    const container=e.target.closest('.passage');
    const val=id=>+document.getElementById('passage-'+id).value;
    const ed=val('year'),leg=val('leg');
    if(+container.dataset.edition!==ed||+container.dataset.leg!==leg){
      location.hash=route(ed,leg);
      return;
    }
    const g=parse(ed,leg);
    document.getElementById('passage-title').textContent=headline(g,val('a'),val('b'));
    document.getElementById('passage-pair').innerHTML=battle(g,val('a'),val('b'));
    document.getElementById('passage-rows').innerHTML=station(g,val('stop'),val('sort'));
    watchTables();
  });
  return {view,parse};
};
