/* 同一篇故事从资料库、当届总表和区间页进入，保留稳定的 read 地址。 */
window.createChronicle=({norm,esc,icon,external,more,archiveUI})=>{
  const years=window.HAKONE_ARCHIVE;
  const documents=Object.keys(window).filter(k=>k.startsWith('HAKONE_MOMENTS_')).flatMap(k=>window[k]);
  const byEdition=ed=>years.find(a=>a.edition===+ed);
  const legName=l=>'一二三四五六七八九十'[l-1]+'区';
  // 早期版本的校史稿按实际重点挂接，避免把正文顺带提到的前一届也算作本届区间内容。
  const legacyLegs={19:[6],56:[10],88:[5],89:[5],90:[3,5],91:[4,5],92:[1,2,3,4,5,7,8,10],93:[6,7,8,9,10],
    94:[6,7,8],95:[6,7,8,9],96:[1,2,3,4],97:[10],98:[9,10],99:[5,6],100:[3],101:[4,5,6,8,10]};
  const options=(items,current)=>items.map(([key,label])=>`<option value="${key}" ${String(key)===String(current)?'selected':''}>${esc(label)}</option>`).join('');
  const photos=window.HAKONE_RETRO_PHOTOS||{};
  function closeup(id){
    const p=photos[id];
    if(!p?.focus)return '';
    return `<figure class="runner-scene" data-person="${esc(p.person)}">
      <button type="button" data-action="scene-view" aria-label="查看起跑全景" style="--fx:${p.focus[0]}%;--fy:${p.focus[1]}%">
        <img src="./assets/gallery/${p.file}" alt="${esc(p.caption)}" width="${p.size[0]}" height="${p.size[1]}" fetchpriority="high">
        <span>查看起跑全景</span>
      </button>
      <figcaption><b>${esc(p.person)}　/　${esc(p.bib)}</b>${esc(p.caption)}
        <small>${external({name:p.work+' · '+p.author,url:p.source})}　${external({name:p.label,url:p.license})}　局部放大，可看全景</small>
      </figcaption></figure>`;
  }
  const picture=id=>{
    const p=photos[id];
    if(!p)return '';
    return `<figure class="memory-photo"><img src="./assets/gallery/${p.file}" loading="lazy" alt="${esc(p.caption)}">
      <figcaption>${esc(p.caption)}　${external({name:(p.work||'摄影')+' · '+p.author,url:p.source})}　${external({name:p.label,url:p.license})}</figcaption></figure>`;
  };
  const splitHeading=(doc)=>doc.edition?`第 ${doc.edition} 回${doc.legs?.length?' · '+doc.legs.map(legName).join('、'):''}${doc.topic?' · '+doc.topic:''}`:'专题史料';
  function register(docs,paths){
    for(const d of docs.values()){
      if(d.category!==6)continue;
      d.edition=Number(d.title.match(/第\s*(\d+)\s*[届回]/)?.[1])||0;
      if(d.edition===103){d.category=3;continue;}
      d.topic=d.edition>=88?'校史':'沿革';
      if(legacyLegs[d.edition])d.legs=legacyLegs[d.edition];
      if(d.edition===102){
        const m=d.url.match(/articles\/(.*)/)?.[1];
        const tactics=window.HAKONE_TACTICS?.find(t=>m&&t.sources[0].url.endsWith(m));
        if(tactics){d.legs=[tactics.leg];d.topic='赛况';d.summary=tactics.article.summary;d.note=d.note||tactics.article.note;}
        else if(d.title.includes('追到往路第一'))d.legs=[1,2,3,4,5];
        else if(d.title.includes('盐出翔太'))d.legs=[6,7,8,9,10];
      }
    }
    const entries=[...documents];
    for(const item of window.HAKONE_TACTICS||[]){
      const {leg,sources,article}=item;
      if(!article||paths.has(sources[0].url))continue;
      entries.push({...article,id:'relay-102-'+leg,edition:102,legs:[leg],topic:'赛况',sources});
    }
    for(const d of entries){
      if(docs.has(d.id))throw Error('史料 ID 重复 '+d.id);
      const origins=[...new Set(d.sources.map(s=>s.url))];
      const labels=Object.fromEntries(d.sources.map(s=>[s.url,s.name]));
      docs.set(d.id,{...d,category:6,url:origins[0],origins,labels,story:true});
      for(const u of origins)if(!paths.has(u.split('#')[0]))paths.set(u.split('#')[0],'read/'+d.id);
    }
    for(const d of docs.values()){
      if(d.category!==6)continue;
      const year=byEdition(d.edition)?.year;
      d.search=norm([d.title,d.summary,...d.paragraphs,d.note,d.edition?splitHeading(d):'',year?year+'年':'',...(d.legs||[]).map(l=>l+'区'),d.id==='nitta-break'?'新年萨 新田萨 nittahayate':''].join(' '));
      // 只把确实提及相应选手的文章编入译名索引。
      d.people=window.pastTerms.filter(r=>{
        if(r.key==='ビンセント')return d.search.includes(r.label)&&(r.team==='国士馆大学'||d.search.includes('东京国际'));
        return d.search.includes(r.label)||d.search.includes(r.key);
      });
      for(const p of d.people)d.search+='|'+p.terms.join('|');
      if(['m84-three-stops','89-two-stops'].includes(d.id))d.search+=norm('|退赛|弃权|棄権|中途退出');
      if(d.id==='m87-terada')d.search+='|跑错路|跑偏|迷路|走错路';
    }
  }
  const history=list=>list.filter(d=>d.category===6).sort((a,b)=>b.edition-a.edition||Number(!!b.story)-Number(!!a.story));
  function selection(token){
    const [ed,l]=String(token||'0').split('-').map(Number);
    return {ed:byEdition(ed)?ed:0,leg:l>=1&&l<=10&&Number.isInteger(l)?l:0};
  }
  const yearMap=new Map(years.map(a=>[a.year,a.edition]));
  const cn='零一二三四五六七八九';
  const editionNames=new Map(years.map(({edition:n})=>{
    const ones=n%10?cn[n%10]:'';
    const name=n<10?ones:n<100?(n<20?'':cn[Math.floor(n/10)])+'十'+ones:'一百'+(ones?'零'+ones:'');
    return [name,n];
  }));
  const aliases=q=>norm(q).replace(/新年萨|新田萨|nittahayate|hayatenitta/g,'新田飒');
  let previousTerm,previousQuery;
  function parseQuery(term){
    if(previousQuery&&previousTerm===term)return previousQuery;
    let q=aliases(term).replace(/箱根驿传|箱根站传|箱根駅伝/g,'');
    q=q.replace(/[零一二三四五六七八九十百]+(?=回|届)/g,s=>editionNames.get(s)??s);
    let ed,leg;
    const shortcut=q.match(/^第?(\d{1,3})[-/](10|[1-9])区?$/);
    if(shortcut){
      ed=+shortcut[1];leg=+shortcut[2];q='';
    }else{
      // 年份优先，再拆届次与区间。人名既可放在最前，也可放在筛选条件后面。
      const year=q.match(/(?:19|20)\d{2}年/)||q.match(/^(?:19|20)\d{2}|(?:19|20)\d{2}$/);
      const issue=q.match(/第?(\d{1,3})(?:回|届)/)||q.match(/^第?(\d{1,3})$/)||
        (!/^第?10区/.test(q)&&q.match(/^第?(\d{1,3}?)(?=第?(?:10|[1-9一二三四五六七八九十])区)/));
      if(year){ed=yearMap.get(parseInt(year[0],10))??-1;q=q.replace(year[0],'');}
      if(issue&&(!year||q.includes(issue[0]))){
        ed=ed===undefined||ed===+issue[1]?+issue[1]:-1;q=q.replace(issue[0],'');
      }
      const part=q.match(/第?(10|[1-9一二三四五六七八九十])区/);
      if(part){
        leg=Number(part[1])||'一二三四五六七八九十'.indexOf(part[1])+1;
        q=q.replace(part[0],'');
      }
      q=q.replace(/^[-/，、]+|[-/，、]+$/g,'');
    }
    previousTerm=term;
    return previousQuery={ed,leg,q};
  }
  function matches(d,term){
    if(!term)return true;
    if(d.category!==6)return d.search.includes(norm(term));
    const {ed,leg,q}=parseQuery(term);
    if(ed!==undefined&&ed!==d.edition&&!(q&&d.alsoCovers?.includes(ed)))return false;
    if(leg&&!d.legs?.includes(leg))return false;
    if(/^(?:繰り?上げ(?:スタート)?|提前出发|提前起跑|提前发车|提前发枪|提前发跑)$/.test(q))
      return /繰り?上げ|提前(?:出发|起跑|发车|发枪|发跑)/.test(d.search);
    return !q||d.search.includes(q);
  }
  const route=(ed,l)=>'library/6'+(ed||l?'/'+ed+(l?'-'+l:''):'');
  function toolbar(list,token){
    const {ed,leg}=selection(token);
    const counts=new Map(),legs=Array(11).fill(0);
    for(const story of list)if(story.category===6&&story.edition){
      counts.set(story.edition,(counts.get(story.edition)||0)+1);
      if(!ed||story.edition===ed)for(const l of story.legs||[])legs[l]++;
    }
    const editions=years.filter(y=>counts.has(y.edition));
    return `<div class="memory-filter">
      <label>届次 <select id="memory-year" aria-label="按届次找史料">${options([[0,'全部届次'],...editions.map(y=>[y.edition,y.year+' · 第 '+y.edition+' 回'])],ed)}</select></label>
      <label>区间 <select id="memory-leg" aria-label="按区间找史料">${options([[0,'全部区间'],...Array.from({length:10},(_,i)=>[i+1,legName(i+1)+' · '+legs[i+1]+' 篇'])],leg)}</select></label>
      ${ed?more('第 '+ed+' 回'+(leg?' · '+legName(leg):'')+'成绩','archive/'+ed+(leg?'/'+leg:'')):''}</div>`;
  }
  if(typeof document!=='undefined')document.addEventListener('change',e=>{
    if(!['memory-year','memory-leg'].includes(e.target.id))return;
    location.hash=route(+document.querySelector('#memory-year').value,+document.querySelector('#memory-leg').value);
  });
  const artwork=()=>`<svg viewBox="0 0 420 156" role="img" aria-label="新田领先优势从五公里的五十五秒扩大到七点八公里的一分十九秒，十五公里时仍有一分零五秒，二十点三公里左右被追上">
    <g stroke="#a2c1cc" opacity=".26" stroke-dasharray="3 5"><path d="M18 116H406M18 72H406M18 28H406"/></g>
    <path d="M26 116L106 58L156 32L283 47L375 116H26" fill="#83c4c7" opacity=".14"/>
    <path d="M26 116L106 58L156 32L283 47L375 116" fill="none" stroke="#9fd9d9" stroke-width="2.5" stroke-dasharray="5 4"/>
    <g fill="#f45837" stroke="#fff9ed" stroke-width="1.5">${[[26,116],[106,58],[156,32],[283,47],[375,116]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.3"/>`).join('')}</g>
    <g fill="#fffbef" text-anchor="middle" font-size="14" font-weight="700"><text x="90" y="44">55 秒</text><text x="163" y="17">1 分 19 秒</text><text x="287" y="31">1 分 05 秒</text><text x="373" y="98">被追上</text></g>
    <g text-anchor="middle" fill="#ccdbe1" font-size="13"><text x="26" y="142">起点</text><text x="106" y="142">5 km</text><text x="159" y="142">7.8</text><text x="283" y="142">15</text><text x="376" y="142">约 20.3 km</text></g>
    </svg>`;
  const feature=()=>`<a href="#read/nitta-break" class="memory-feature">
    <div><div class="memory-eyebrow">第 99 回　/　一区　·　2023.01.02</div><h2>新田飒，一个人的开场</h2>
    <p>他原本只想领跑到一公里。没人跟上来，他便一路跑向鹤见。</p><strong>读新田的赛后回忆 ${icon('arrow',16)}</strong></div>
    <figure>${artwork()}<figcaption>新田相对追赶集团的领先时间 · 虚线连接已报道的观测点</figcaption></figure>
    </a>`;
  const paths=window.HAKONE_READING_PATHS;
  const pick=token=>paths.find(p=>'picks-'+p.key===token);
  function themes(active){
    return `<nav class="reading-paths" aria-label="按主题精选">
      <b>主题选读</b>
      ${paths.map(p=>`<a href="#library/6/picks-${p.key}" ${p===active?'aria-current="page"':''}>${esc(p.title)}</a>`).join('')}
    </nav>`;
  }
  const clock=secs=>secs==null?'待核':Math.floor(secs/3600)+':'+String(Math.floor(secs/60)%60).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
  function leaders(ed,leg){
    const rows=archiveUI.schoolRows(ed).map(s=>s.splits[leg-1]);
    const best=rows.filter(r=>r.place>0&&r.place<=3).sort((a,b)=>a.place-b.place);
    const issue=!best.some(r=>r.place===1);
    const special=ed===99&&leg===1;
    return `<aside class="memory-score">
      <h3>第 ${ed} 回 · ${legName(leg)}个人成绩</h3>
      ${issue?'<p>现存资料不足以确认区间第一，请参见成绩页的校勘说明。</p>':`<ol>${best.map(r=>`<li><b>${r.place}</b><div>${r.name?`<a href="#${archiveUI.athleteURL(r.name)}" lang="ja">${esc(r.name)}</a>`:'姓名待核'}<a href="#archive/${ed}/s${r.i+1}">${esc(r.team)}</a></div><strong>${clock(r.secs)}</strong></li>`).join('')}</ol>`}
      ${special?'<p>新田颯 1:02:59 第三个交棒，联合队成绩作参考。正式第三名是松永伶。</p>':''}
      <div>${more('全部队伍与原表','archive/'+ed+'/'+leg)}${window.HAKONE_TIMING_POINTS[ed]?.[leg]?more('沿途计时与两人对比','passage/'+ed+'/'+leg):''}${more('这一届的全部回顾',route(ed,0))}</div>
    </aside>`;
  }
  function index(list,token,term){
    const {ed,leg}=selection(token);
    const path=pick(token);
    const all=history(list), found=all.filter(d=>(!path||path.ids.includes(d.id))&&(!ed||d.edition===ed)&&(!leg||d.legs?.includes(leg))&&matches(d,term));
    const separated={};
    for(const d of found)(separated[d.edition||'0']??=[]).push(d);
    const groups=Object.keys(separated).map(Number).sort((a,b)=>b-a);
    const spotlight=!term&&!path&&!leg&&(!ed||ed===99)&&found.some(d=>d.id==='nitta-break');
    const destinations=[...new Set(all.map(d=>d.edition).filter(Boolean))];
    const quick=(!ed&&!leg&&!term)?`<div class="memory-shortcuts">${[102,101,100,99,98,97,95,88,1].filter(x=>destinations.includes(x)).map(v=>`<a href="#library/6/${v}">第 ${v} 回</a>`).join('')}</div>
      <nav class="eras" aria-label="跳到历史年代">${[...new Set(destinations.map(i=>Math.floor(byEdition(i).year/10)*10))].map(y=>`<button data-era="${y}">${y} 年代</button>`).join('')}</nav>`:'';
    if(path){
      const ordered=path.ids.map(id=>found.find(d=>d.id===id)).filter(Boolean);
      return `${themes(path)}
        <section class="memory-collection"><h2>${esc(path.title)}</h2><p>${esc(path.lead)}</p>
        <div class="memory-total"><span>${ordered.length} 篇选读</span><button data-action="reset-memory">全部史料</button></div>
        <div class="memory-entries">${ordered.map(d=>`<a href="#read/${d.id}"><div><small>${byEdition(d.edition).year} · 第 ${d.edition} 回　${esc(d.legs?.map(legName).join('、')||d.topic||'史料')}</small><h3>${esc(d.title)}</h3>${d.summary?`<p>${esc(d.summary)}</p>`:''}</div>${icon('right',18)}</a>`).join('')}</div>
        ${ordered.length?'':'<p>当前主题没有符合关键词的文章，试试其他主题或清空搜索。</p>'}</section>`;
    }
    return `${spotlight?feature():''}${!ed&&!leg&&!term?themes():''}${quick}
      <div class="memory-total"><span>${found.length} 篇史料${!ed?' · 涉及 '+groups.filter(Boolean).length+' 届':''}</span>${ed||leg||term?'<button data-action="reset-memory">清除筛选</button>':''}</div>
      ${!found.length?`<div class="empty"><strong>这个范围暂无专题文章</strong><p>${ed?'可以直接查当届逐校与分区记录。':'试试其他届次、区间或选手姓名。'}</p>${more(ed?'查当届成绩':'所有届次','archive'+(ed?'/'+ed+(leg?'/'+leg:''):''))}</div>`:''}
      ${groups.map(num=>{
        const a=byEdition(num), group=separated[num];
        const folded=!ed&&!leg&&!term&&group.length>4;
        const tiles=items=>`<div class="memory-entries">${items.map(d=>`<a href="#read/${d.id}"><div><small>${esc([d.legs?.map(legName).join('、'),d.topic].filter(Boolean).join(' · '))}</small>
            <h3>${esc(d.title.replace(/^第\s*\d+\s*[届回]\s*·\s*/,''))}</h3>
            ${d.summary?`<p>${esc(d.summary)}</p>`:''}</div>${icon('right',18)}</a>`).join('')}</div>`;
        return `<section class="memory-group" tabindex="-1" data-decade="${a?Math.floor(a.year/10)*10:''}">
          <div class="memory-year">${a?`<b>${a.year}</b><h2>第 ${num} 回</h2><small>${group.length} 篇回顾</small>${!ed?more('看本届','library/6/'+num+(leg?'-'+leg:'')):''}${more('查成绩','archive/'+num+(leg?'/'+leg:''))}`:'<h2>历史专题</h2>'}</div>
          <div>${tiles(folded?group.slice(0,4):group)}
            ${folded?`<details class="memory-extra"><summary>第 ${num} 回还有 ${group.length-4} 篇</summary>${tiles(group.slice(4))}</details>`:''}</div>
        </section>`;
      }).join('')}${ed&&leg&&!term?leaders(ed,leg):''}`;
  }
  if(typeof document!=='undefined')document.addEventListener('click',e=>{
    const btn=e.target.closest('[data-era]');
    if(!btn)return;
    const section=document.querySelector('.memory-group[data-decade="'+btn.dataset.era+'"]');
    section?.focus({preventScroll:true});
    section?.scrollIntoView({block:'start'});
  });
  function handover(){
    const rows=window.HAKONE_PASSING[99][0].xs.map(([,time,order],i)=>{
      const [name,,place]=window.HAKONE_EARLY[99][i][0];
      const team=window.HAKONE_ARCHIVE_RESULTS[99][i].team;
      return {name,time,team,place,order};
    }).sort((a,b)=>a.order-b.order);
    return `<section class="tsurumi"><h2>鹤见交接站的最后 16 秒</h2>
      <p>从富田到松永，四人先后交棒。时间为日本当地时间。</p>
      <div class="table-wrap"><table><thead><tr><th>交棒顺序</th><th>选手与学校</th><th>交接时刻</th><th>区间名次</th></tr></thead>
      <tbody>${rows.slice(0,4).map(r=>`<tr${r.place?'':' class="guest"'}><td>${r.order}</td><td><a href="#archive/find/${encodeURIComponent(r.name)}">${esc(r.name)}</a><small>${esc(r.team)}</small></td><td>${r.time}</td><td>${r.place||'参考'}</td></tr>`).join('')}</tbody></table></div>
      ${more('查看一区全部 21 队','archive/99/1')}</section>`;
  }
  function related(list,term,rows){
    if(!rows.length||new Set(rows.map(r=>norm(r.name))).size!==1)return '';
    const name=norm(rows[0].name);
    if(name.length<2)return '';
    const schools=new Set(rows.map(r=>r.team));
    const group=window.pastTermFor(rows[0].name,rows[0].team);
    if(schools.size>1&&group)return '';
    const picked=history(list).filter(d=>group?d.people?.includes(group):d.search.includes(name));
    if(!picked.length)return '';
    return `<div class="memory-related"><div><b>提到${esc(rows[0].name)}的回顾</b></div>
      ${picked.map(d=>`<a href="#read/${d.id}">${d.edition?'第 '+d.edition+' 回 · ':''}${esc(d.title)}${icon('right',15)}</a>`).join('')}</div>`;
  }
  function compareDescent(){
    // 同名跑者沿同一里程的两次用时，直接从比赛表和沿途计时生成。
    const rows=[83,85].map(ed=>{
      const runner=archiveUI.schoolRows(ed).map(r=>r.splits[5]).find(r=>r.name==='川内優輝');
      if(!runner)return [];
      return [...window.HAKONE_TIMING_POINTS[ed][6].map(p=>[p.place,p.rows[runner.i][2]]),['小田原',runner.secs]];
    });
    if(rows[0].length!==5||rows[0].some(([place,t],i)=>!t||!rows[1][i]?.[1]||place!==rows[1][i][0]))return '';
    const time=t=>(t>=3600?'1:':'')+String(Math.floor(t/60)%60).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
    return `<figure class="descent-splits"><table><caption>川内优辉 · 从芦之湖出发的累计用时</caption>
      <thead><tr><th scope="col">地点</th><th scope="col">2007</th><th scope="col">2009</th><th scope="col">第二次</th></tr></thead>
      <tbody>${rows[0].map(([place,a],i)=>{
        const b=rows[1][i][1],diff=a-b;
        return `<tr><th scope="row">${esc(place)}</th><td>${time(a)}</td><td>${time(b)}</td><td class="${diff>0?'quicker':'slower'}">${diff>0?'快':'慢'} ${Math.abs(diff)} 秒</td></tr>`;
      }).join('')}</tbody></table></figure>`;
  }
  function articleTop(d){
    if(d.id==='kawauchi-splits')return picture(d.id)+compareDescent();
    if(d.id==='nitta-break')return `<figure class="escape-chart"><h2>追赶集团落后新田多少时间？</h2>${artwork()}<figcaption>各处差距取自沿途报道。虚线仅连结有记录的点，途中领先优势可能反复变化。</figcaption></figure>`;
    return picture(d.id)+(photos[d.id]?.companion?picture(photos[d.id].companion):'');
  }
  const links=(list,ed,leg)=>{
    const found=history(list).filter(d=>d.edition===ed&&(!leg||d.legs?.includes(leg)));
    if(leg)found.sort((a,b)=>a.legs.length-b.legs.length||Number(b.topic==='赛况')-Number(a.topic==='赛况'));
    return found;
  };
  const moreFor=(list,ed,leg)=>{
    const picked=links(list,ed,leg);
    if(!picked.length)return '';
    if(leg){
      const cross=list.filter(d=>d.alsoCovers?.includes(+ed)&&d.legs.includes(+leg));
      if(cross.length)picked.splice(1,0,...cross);
    }
    return `<div class="memory-related"><div><b>${leg?legName(leg)+'故事':'这一届的故事'}</b>${more('读全部 '+picked.length+' 篇',route(ed,leg))}</div>
      ${picked.slice(0,3).map(d=>`<a href="#read/${d.id}">${esc(d.title)}${icon('right',15)}</a>`).join('')}</div>`;
  };
  return {register,route,toolbar,index,feature,articleTop,links,moreFor,parseQuery,matches,picture,closeup,splitHeading,handover,related,pick};
};
