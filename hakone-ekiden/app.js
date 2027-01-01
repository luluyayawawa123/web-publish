(() => {

  'use strict';
  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];
  const edition=window.HAKONE_EDITION;
  const news = window.HAKONE_NEWS.slice().sort((a,b)=>b.date.localeCompare(a.date));
  const teams = window.HAKONE_TEAMS, course = window.HAKONE_COURSE;
  $('#edition-date').dateTime=edition.asOf;
  $('#edition-date').textContent=edition.asOf.split('-').map(Number).join(' / ');
  $('#review-date').dateTime=edition.checked;
  $('#review-date').textContent=edition.checked.split('-').map(Number).join(' / ');
  const last = window.HAKONE_LAST, champions = window.HAKONE_HISTORY;
  const runners = teams.flatMap(team => team.runners.map((r,i) => ({...r, ...window.HAKONE_PROFILES[team.id][i], team, leg:i<10?i+1:0, index:i})));
  const pages = {home:'首页', news:'赛事资讯', teams:'参赛队伍', runners:'选手资料', course:'赛道解析', guide:'观赛指南', history:'历届成绩', saved:'我的收藏',inside:'跑道之外'};
  const cats = ['全部','争冠焦点','阵容动态','选手故事','赛季战报','观赛情报'];
  const pad = n => String(n).padStart(2,'0');
  const esc = t => String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icons = {
    search:'<circle cx="10.7" cy="10.7" r="7.6"/><path d="m16.4 16.4 5 5"/>',
    bookmark:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.8L5 21V4a1 1 0 0 1 1-1Z"/>',
    close:'<path d="M5 5l14 14M19 5 5 19"/>',
    menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
    arrow:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
    swap:'<path d="M3 8h18l-4-4m4 12H3l4 4"/>',
    external:'<path d="M5 19 19 5M5.5 5H19v13.5"/>',
    up:'<path d="M12 21V3m-7 7 7-7 7 7"/>',
    right:'<path d="m9 5 7 7-7 7"/>',
    left:'<path d="m15 5-7 7 7 7"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h2m3 0h2m3 0h.1M7 17h2m3 0h2"/>',
    pin:'<circle cx="12" cy="10" r="3"/><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/>',
    timer:'<circle cx="12" cy="14" r="8"/><path d="M10 2h4m-2 0v4m6 2 2-2m-8 8 3-4"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.1"/>',
    route:'<path d="M9 5h8a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h8"/><circle cx="6" cy="5" r="2.6"/><circle cx="18" cy="19" r="2.6"/>',
    link:'<path d="m10 13 4-4m-4-2 3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 0 1-7-7l3-3"/>',
    download:'<path d="M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5"/>',
    plus:'<path d="M12 4v16M4 12h16"/>',
    trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0ZM7 6H3q0 6 5 6m9-6h4q0 6-5 6m-4 2v6m-4 0h8"/>',
    flame:'<path d="M10 3c2 6-6 6-6 12a8 8 0 0 0 16 0q0-4-3-7 0 4-2 4 1-6-5-9ZM10 21c-3-4 3-5 2-8 2 2 5 5 2 8"/>',
    tv:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M8 22h8M9 2l3 3 3-3m-5 8v6l5-3Z"/>',
    users:'<circle cx="9" cy="8" r="4"/><path d="M2 20v-2c0-5 14-5 14 0v2m0-16a4 4 0 0 1 0 8m2 3q4 0 4 5"/>',
    check:'<path d="m4 12 5 5L20 6"/>'
  };
  const icon = (id,w=20) => `<svg class="icon" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[id]}</svg>`;
  $$('[data-icon]').forEach(el=> el.innerHTML=icon(el.dataset.icon));
  const key = 'hakone-103-saved';
  const read = (name,fallback) => {try{return localStorage.getItem(name) || fallback}catch{return fallback}};
  const write = (name,value) => {try{localStorage.setItem(name,value);return true}catch{return false}};
  const saved = new Set(read(key,'').split(',').filter(Boolean));
  const state = {
    homeCat:0, newsCat:0, teamCat:0, history:'time',
    zone:read('hakone-zone','cn')==='jp'?'jp':'cn',
    query:'', rosterLeg:'all', rosterYear:'all', rosterOrder:'team', rosterTeam:'all', rosterPage:1
  };
  const sources = {
    schedule:{name:'关东学联 · 大会要项',url:'https://www.kgrr.org/files/upload/202612/103hakone_yoko1127.pdf'},
    regulations:{name:'关东学联 · 竞赛实施要项',url:'https://www.hakone-ekiden.jp/_assets/2026/103hakone_competition%20implementation%20guidelines.pdf'},
    timings:{name:'关东学联 · 预计通过时刻及换人规则',url:'https://www.kgrr.org/files/competition/148/20/103hakone_competition%20caution1110.pdf#page=2'},
    watch:{name:'大会官网 · 转播及沿途观赛说明',url:'https://www.hakone-ekiden.jp/spectators/'},
    entry:{name:'12 月 29 日区间报名表',url:'https://www.kgrr.org/files/competition/148/40/103hakone_kukanentry.pdf'},
    traffic:{name:'交通管制与应援须知',url:'https://www.hakone-ekiden.jp/regulation/'},
    finish:{name:'大手町终点区及车站公告',url:'https://www.hakone-ekiden.jp/topics/7d1cd174c4b2c1e05d6ea5a65017413338dc6b6f.html'},
    ntv:{name:'日本电视台赛事专题',url:'https://www.ntv.co.jp/hakone/'},
    tver:{name:'TVer 观看说明',url:'https://tver.jp/series/srd34zubbr'},
    official:{name:'大会公告导读',url:'https://www.hakone-ekiden.jp/'},
    results:{name:'关东学联 · 大会资料与成绩',url:'https://www.kgrr.org/competition/?id=148'}
  };
  const external = (s,cls='')=>{
    const limited=/^https:\/\/(?:www\.soka\.ac\.jp\/news\/|help\.tver\.jp\/|historium\.takushoku-u\.ac\.jp\/trivia\/15\.html|ageocity-marathon\.com\/result\/img\/2026\/1_h_m_daigaku\.pdf|www\.waseda-ac\.org\/history\/|www\.ninomiyasports\.com\/archives\/425)/.test(s.url);
    const suffix=limited&&!/访问受限|可能超时|无法打开|网络不稳/.test(s.name)?'（部分网络访问受限）':'';
    return `<a href="${esc(s.url)}" class="${cls}" target="_blank" rel="noopener noreferrer">${esc(s.name+suffix)} ${icon('external',15)}</a>`;
  };
  const link=(s,cls='')=>library.anchor(s,cls);
  const refs = list=>`<div class="refs"><b><a href="#library">中文资料与出处</a></b>${list.map(s=>link(s)).join('')}</div>`;
  const notice = text=>`<aside class="notice">${icon('info',18)}<div>${text}</div></aside>`;
  const heading = (zh,en,action='')=>`<div class="section-title"><h2>${zh}</h2><span class="label">${en}</span>${action}</div>`;
  const more = (text,url)=>`<a class="more" href="#${url}">${text} ${icon('arrow',17)}</a>`;
  const crumb = (title, parent='home')=>`<div class="crumb"><a href="#${parent}">${icon('left',16)}${pages[parent]}</a><span>/</span>${title}</div>`;
  const tabs = (options,selected,group)=>`<div class="tabs" role="group" aria-label="筛选">${options.map((item,i)=>`<button type="button" data-${group}="${i}" aria-pressed="${selected===i}">${item}</button>`).join('')}</div>`;
  const saveBtn = (id,label=false)=>`<button type="button" class="save${label?' with-label':''}" data-save="${id}" aria-pressed="${saved.has(id)}" aria-label="${saved.has(id)?'取消收藏':'收藏'}">${icon('bookmark',18)}${label?(saved.has(id)?'已收藏':'收藏'):''}</button>`;
  const articlePath = n=>'article/'+n.id;
  const teamPath = t=>'team/'+t.id;
  const storyArt = window.createStoryArt({esc,external,icon});
  const dayText = d=>d.replaceAll('-','.');
  const articleCard = (n,i=0,compact=false) => `<article class="story ${compact?'compact':''}">
    <a class="picture" href="#${articlePath(n)}" tabindex="-1" aria-hidden="true">
      ${storyArt.cover(n)}
      ${compact?'':`<span class="tag">${n.category}</span>`}
    </a>
    <div class="story-copy">
      <div class="meta">${compact?`<b>${n.category}</b><i></i>`:''}<time datetime="${n.date}">${dayText(n.date)}</time>${saveBtn(articlePath(n))}</div>
      <h3><a href="#${articlePath(n)}">${n.title}</a></h3><p>${n.summary}</p>
    </div>
  </article>`;

  // 中国与日本均无夏令时。所有时间先按日本当地时刻录入。
  const zone = ()=>state.zone==='jp'?'日本时间':'北京时间';
  const time = jp=>pad(+jp.split(':')[0]-(state.zone==='jp'?0:1))+jp.slice(-3);
  const starts = ['08:00','09:00','10:07','11:08','12:13','08:00','08:57','10:00','11:04','12:14'];
  const zonePicker = ()=>`<div class="switch"><button data-zone="cn" aria-pressed="${state.zone==='cn'}">北京时间</button><button data-zone="jp" aria-pressed="${state.zone==='jp'}">日本时间</button></div>`;
  const startAt = day=>Date.parse(`2027-01-0${day}T08:00:00+09:00`);
  function updateClock(){
    const el = $('.countdown');
    if(!el)return;
    const now = Date.now(), day = now<startAt(2)?2:3;
    const remain = Math.ceil((startAt(day)-now)/1000);
    if(remain<=0){
      if(!el.classList.contains('over')){
        el.classList.add('over');
        el.innerHTML=`<h3>${icon('trophy')} 第 103 回箱根驿传</h3><p>两日赛程均已发枪</p>${link(sources.results,'text-link')}`;
      }
      return;
    }
    const values = [Math.floor(remain/86400),Math.floor(remain/3600)%24,Math.floor(remain/60)%60,remain%60];
    const name = day===2?'往路':'复路';
    if(el.dataset.day!==String(day)){
      el.dataset.day=day;
      el.innerHTML=`<h3>${icon('timer',22)} 距离${name}开跑<span class="label">COUNTDOWN</span></h3>
        <div class="digits" role="timer">${['天','时','分','秒'].map(u=>`<div><b></b><small>${u}</small></div>`).join('<i>:</i>')}</div>`;
    }
    $$('.digits b',el).forEach((b,i)=>{const v=pad(values[i]);if(b.textContent!==v)b.textContent=v});
  }
  const sidebar = ()=>`<aside class="sidebar">
    <section class="race-box">
      <div class="countdown"></div>
      <div class="race-body">
        <div class="side-top"><h3>赛事日程</h3><button data-action="zone" title="点击切换时区">${zone()} ${icon('swap',14)}</button></div>
        ${['往路','复路'].map((leg,i)=>`<a href="#guide/${i+1}" class="race-day">
          <div><strong>01.0${2+i}</strong><small>周${i?'日':'六'} · ${time('08:00')}</small></div>
          <div><b>${leg}</b><em>${i?'109.6':'107.5'} km</em><small>${i?'箱根 · 芦之湖 → 东京':'东京 · 大手町 → 箱根'}</small></div>${icon('right',16)}
        </a>`).join('')}
        <a class="race-url" href="#guide">${icon('tv',17)} 直播与观赛指南 ${icon('arrow',16)}</a>
      </div>
    </section>
    <section class="picks">${heading(edition.picksTitle,'PICKS')}
      ${edition.picks.map(id=>news.find(n=>n.id===id)).filter(Boolean).map((n,i)=>`<a href="#${articlePath(n)}"><span>${pad(i+1)}</span>${n.title}</a>`).join('')}
    </section>
    <a href="#runners" class="roster-link"><small>ATHLETES</small><strong>336 人报名名单</strong><span>按区间查选手成绩 ${icon('arrow',16)}</span></a>
    <div class="shortcut-list">
      <a href="#compare">${icon('users',18)} 21 队数据对比 ${icon('right',15)}</a>
      <a href="#duel">${icon('swap',18)} 两名选手对比 ${icon('right',15)}</a>
      <a href="#season">${icon('trophy',18)} 本季四场比赛成绩 ${icon('right',15)}</a>
      <a href="#read/watch-ten">${icon('route',18)} 逐区赛前展望 ${icon('right',15)}</a>
      <a href="#read/watch-schools">${icon('users',18)} 21 队赛前专栏 ${icon('right',15)}</a>
      <a href="#library">${icon('search',18)} 中文资料库 ${icon('right',15)}</a>
      <a href="#library/6">${icon('flame',18)} 史料回顾 ${icon('right',15)}</a>
      <a href="#archive">${icon('trophy',18)} 102 届全队成绩 ${icon('right',15)}</a>
      <a href="#inside">${icon('flame',18)} 跑道之外 · ${voiceCount} 则问答 ${icon('right',15)}</a>
    </div>
  </aside>`;
  const rosterMedia=window.createRosterMedia({esc,external,icon});
  const firstRace=window.createFirstRace({course,more,icon,esc,external});
  const hero = ()=>`<section class="hero" aria-label="第 103 回箱根驿传">
    <div class="wrap"><div class="hero-copy">
      <div class="eyebrow"><b>第 103 回</b><span>HAKONE EKIDEN</span></div>
      <h1><img src="./assets/title.webp" alt="箱根驿传" width="2172" height="724" fetchpriority="high"></h1>
      <div class="when"><strong>2027.01.02 <i></i> 01.03</strong><span class="barline"></span><span>${icon('pin',19)} 东京 ${icon('swap',17)} 箱根</span></div>
      <div class="hero-buttons"><a class="primary" href="#guide">观赛指南 ${icon('arrow',19)}</a><a class="outline" href="#course">${icon('route',18)} 探索赛道</a></div>
    </div></div>
  </section>`;
  const listByCat = cat => news.filter(n=>!cat||n.category===cats[cat]);
  function newsSection(home){
    const current= home?state.homeCat:state.newsCat;
    let items=listByCat(current);
    if(home&&!current){
      const chosen=edition.featured.map(id=>news.find(n=>n.id===id)).filter(Boolean);
      items=[...new Set([...chosen,...news])];
    }
    if(home) items=items.slice(0,7);
    return `${home?heading('赛事资讯','NEWS',more('全部资讯','news')):''}
      ${tabs(cats,current,'cat')}
      <div class="features">${items.slice(0,2).map((n,i)=>articleCard(n,i)).join('')}</div>
      <div class="story-list">${items.slice(2).map((n,i)=>articleCard(n,i+2,true)).join('')}</div>
      ${home?`<a class="all-link" href="#news/${current}">查看${current?cats[current]:'全部资讯'}（${listByCat(current).length}）${icon('arrow',16)}</a>`:''}`;
  }
  const homePage = ()=>`${hero()}${firstRace.entrance(true)}<div class="wrap layout landing"><section class="news-feed">${newsSection(true)}</section>${sidebar()}</div>
    <section class="wrap home-course">${heading('十区间速览','COURSE',more('赛道解析','course'))}${miniCourse()}</section>
    <section class="wrap home-memory">${heading('史料回顾','RACE STORIES',more('按届次找故事','library/6'))}${library.memory.feature()}</section>
    ${galleryPreview()}`;
  const intro = (title,en,desc,action='')=>`<header class="page-top"><div><span class="label">${en}</span><h1>${title}</h1><p>${desc}</p></div>${action}</header>`;
  const newsPage = ()=>`<div class="wrap">${intro('赛事资讯','NEWS',`第 103 回${edition.phase} · 共 ${news.length} 篇`,'<button class="outline" data-action="search">'+icon('search',17)+' 搜索</button>')}
    <nav class="issue-links" aria-label="赛前专栏"><span class="label">元旦专栏</span>${more('十区展望','read/watch-ten')}${more('21 队看点','read/watch-schools')}${more('选手特写','library/8')}${more('跑道之外','inside')}</nav>
    <div class="layout"><section class="news-feed">${newsSection(false)}</section>${sidebar()}</div></div>`;
  const mainStory=['aogaku-finale','kokugakuin-depth','juntendo-second','waseda-triple','chuo-hundred','komazawa-rebuild','josai-change','soka-wildcard','teikyo-returns','aces-at-totsuka','toyo-qualifier','chuo-gakuin-climb','tokai-reset','hiramatsu-twins','nodai-maeda','yamanashi-handoff','daito-rookies','kanagawa-brothers','nssu-streak','hosei-father','kanto-alliance'];
  function mentions(n,t){
    if(n.id===mainStory[t.bib-1]||n.teamIds?.includes(t.id))return true;
    if((n.id==='ageo-half'&&t.id==='kanagawa')||(n.id==='hosei-father'&&t.id==='tokai'))return false;
    const all=[n.title,n.summary,...n.body].join(' ');
    if(t.id==='nihon')return /(?<!全)日本大学(?!驿传)|日大(?!学)/.test(all);
    if(t.id==='chuo')return /中央(?!学院|通|大道|区|路|车站|广场|分隔|线)/.test(all);
    if(t.id==='kanto')return /关东(学生)?联合/.test(all);
    if(t.id==='tokai')return /东海(?!道)/.test(all);
    return [t.name.replace('大学',''),t.short].some(s=>all.includes(s));
  }
  function storyLinks(n){
    const links=[];
    const urls=new Set(n.sources.map(s=>s.url.split('#')[0]));
    const used=url=>url&&urls.has(url.split('#')[0]);
    if(n.id==='kawauchi-six')links.push(['read/kawauchi-splits','川内两次下山，57 秒差距从哪里拉开']);
    if(n.id==='relay-depth')links.push(['read/kawauchi-out','往路一至五区 · 按棒次读访谈'],['read/kawauchi-back','复路六至十区 · 按棒次读访谈'],['read/decade-leaders','近十届各区最快五次']);
    if(used(ageo.url)||n.id==='ageo-half')links.push(['season/ageo','上尾半马 · 394 人成绩与分段']);
    for(const e of window.HAKONE_SEASON){
      if([e.source,e.sourceLineup,e.sourceIndividuals].some(used)||n.id===e.id||n.id===e.id+'-opener')
        links.push(['season/'+e.id,e.name+' · 校队与个人成绩']);
    }
    course.forEach((c,i)=>{
      if(edition.courseNews[i]?.includes(n.id))links.push(['course/'+c.leg,c.leg+' 区 · '+c.from+' → '+c.to]);
    });
    return links.length?`<h2 class="story-people">相关数据与路线</h2><div class="related">${links.map(([url,title])=>`<a href="#${url}">${esc(title)} ${icon('right',14)}</a>`).join('')}</div>`:'';
  }
  function storyPage(n){
    const check=window.HAKONE_CHECKS?.[n.id];
    const relevant=teams.filter(t=>mentions(n,t));
    const people=runners.filter(r=>mentionedIn(r,n));
    return `<div class="wrap">${crumb(n.category,'news')}<div class="layout reading">
      <article class="article">
        <div class="meta"><b>${n.category}</b><i></i><time>${dayText(n.date)}</time>${check?`<i></i>${check.type}`:''}</div>
        <h1>${n.title}</h1><div class="article-actions">${saveBtn(articlePath(n),true)}<button data-action="share">${icon('link',17)}复制链接</button></div>
        <p class="lead">${n.summary}</p>
        ${rosterMedia.article(n.id)}
        ${storyArt.body(n)}
          ${n.id==='cheer-map'?cheerLink():''}
        ${check?.note?notice(check.note):''}
        ${people.length?`<h2 class="story-people">文中选手</h2><div class="related">${people.map(r=>`<a href="${runnerLink(r)}">${teamDot(r.team)}${r.name} · ${legName(r)} ${icon('right',14)}</a>`).join('')}</div>`:''}
        ${storyLinks(n)}
        ${refs(n.sources)}
        ${relevant.length?`<div class="related">${relevant.map(t=>`<a href="#${teamPath(t)}">${teamDot(t)}${t.name} ${icon('right',14)}</a>`).join('')}</div>`:''}
        <div class="doc-related">${heading("延伸阅读","READ MORE")}${news.filter(o=>o!==n).map(o=>({o,score:Number(o.category===n.category)+2*relevant.filter(t=>mentions(o,t)).length})).sort((a,b)=>b.score-a.score).slice(0,3).map(({o})=>`<a href="#${articlePath(o)}">${esc(o.title)}${icon("right",15)}</a>`).join("")}</div>
      </article>${sidebar()}</div></div>`;
  }

  const teamDot=t=>`<span class="team-dot" style="--team:${t.color}"></span>`;
  function bib(t){
    const v=t.color.slice(1).match(/../g).map(ch=>parseInt(ch,16)/255);
    const lum=v.reduce((a,x,i)=>a+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4),0);
    return `<span class="bib${lum>.30?' light':''}">${pad(t.bib)}</span>`;
  }
  const teamTabs=idx=>`<div class="switch squad-nav">${['队伍','选手','数据对比','本季战绩'].map((text,i)=>`<a href="#${['teams','runners','compare','season'][i]}" ${idx===i?'aria-current="page"':''}>${text}</a>`).join('')}</div>`;
  const teamCard = t=>`<article class="team" style="--team:${t.color}">
    <div class="team-title">${bib(t)}
      <div><h3><a href="#${teamPath(t)}">${t.name}</a></h3><span>${t.status} ${t.appearances?'· 第 '+t.appearances+' 次出场':''}</span></div>${saveBtn(teamPath(t))}
    </div><p>${t.summary}</p>
    <div class="team-facts"><span>${t.qualRank?'预选第 '+t.qualRank+' 名':t.lastRank?'上届第 '+t.lastRank+' 名':'上届参考成绩'}</span><b>${t.qualTime||t.lastTime}</b>${icon('arrow',17)}</div>
  </article>`;
  const teamCategories = ['全部','种子校','预选晋级','公开参赛'];
  const entryNote = edition.entryNote;
  const teamsPage = ()=>`<div class="wrap">
    ${intro('参赛队伍','TEAMS','10 所种子校、10 所预选晋级校和关东学生联合队。',teamTabs(0))}
    ${tabs(teamCategories,state.teamCat,'teamcat')}
    <div class="team-grid">${teams.filter(t=>!state.teamCat||t.status===teamCategories[state.teamCat]).map(teamCard).join('')}</div>
    ${notice('号码按本届报名顺序排列。色块为近似队色，供识别用。关东学生联合队的团队与个人成绩均作参考，不计入正式排名。')}
    ${refs([sources.entry,sources.schedule])}
  </div>`;
  const legName = r=>r.leg?`${r.leg} 区`:'替补';
  const runnerPath=r=>`runner/${r.team.id}/${r.index+1}`;
  const runnerLink = r=>`#${runnerPath(r)}`;
  function rosterTable(group,showTeam=true,activeIndex=-1){
    if(!group.length) return empty('未找到匹配的选手','换一个名字，或重置筛选条件。');
    return `<div class="table-wrap"><table class="roster"><thead><tr><th>区间</th><th>选手 / 学年</th>${showTeam?'<th>队伍</th>':''}<th>5000 米</th><th>10000 米</th><th>半马</th></tr></thead>
    <tbody>${group.map(r=>`<tr class="${r.index===activeIndex?'highlight':''}"><td>${r.leg?`<a href="#course/${r.leg}">${legName(r)}</a>`:'替补'}</td>
      <td><div lang="ja"><a href="${runnerLink(r)}">${r.name}</a><small>${r.year} 年</small>${current==='saved'?saveBtn(runnerPath(r)):''}</div>
      ${r.team.id==="kanto"?`<small lang="ja">${r.team.runners[r.index].school}</small>`:''}</td>${showTeam?`<td><a href="#${teamPath(r.team)}">${teamDot(r.team)}${r.team.short}</a></td>`:''}
      ${['k5','k10','half'].map(field=>`<td class="${showTeam&&state.rosterOrder===field?'sorted':''}">${r[field]||'—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  const tableNote = `<p class="footnote">成绩为报名表所列个人最好成绩（PB）。“—”表示未列成绩。学年与姓名按日本校方及报名资料显示。</p>`;
  function teamPage(t,index){
    const data=runners.filter(r=>r.team===t);
    const features=data.filter(r=>window.HAKONE_RUNNER_NOTES[runnerId(r)]);
    const related=news.filter(n=>mentions(n,t)).sort((a,b)=>Number(b.id===mainStory[t.bib-1])-Number(a.id===mainStory[t.bib-1]));
    return `<div class="wrap team-page" style="--team:${t.color}">${crumb(t.name,'teams')}
      <div class="team-title">${bib(t)}<div><h1>${t.name}</h1><span lang="ja">${t.jp} · ${t.status}</span></div>${saveBtn(teamPath(t),true)}</div>
      <div class="team-stats">
        <div>累计参赛<b>${t.appearances?t.appearances+' 次':'公开参赛'}</b></div>
        <div>上届总排名<b>${t.lastRank?'第 '+t.lastRank+' 名':t.lastTime?'参考成绩':'未出场'}</b></div>
        <div>上届总用时<b>${t.lastTime||'—'}</b></div>
        <div>预选成绩<b>${t.qualTime||(t.status==='种子校'?'直接晋级':'—')}</b></div>
      </div><div class="team-analysis"><h2>${t.summary}</h2><div class="prose">${t.body.map(s=>`<p>${s}</p>`).join('')}</div></div>
      <div class="school-brief">${more('本队赛前专栏',library.schoolArticle(t))}${more('队员问答与履历','inside/'+t.id)}</div>
      ${teamExtras(t)}${seasonForTeam(t)}${cheerLink(t)}
      ${heading('报名名单','LINEUP',more('全部选手','runners'))}${notice(entryNote)}
      ${rosterTable(data,false,index)}${tableNote}
      ${refs(t.sources)}
      ${campus(t)}
      ${features.length?`<section class="doc-related">${heading('队员特写','RUNNER STORIES',more('全部人物','library/8'))}${features.map(r=>`<a href="#read/portrait-${runnerId(r)}">${esc(window.HAKONE_RUNNER_NOTES[runnerId(r)].title)} ${icon('right',15)}</a>`).join('')}</section>`:''}
      ${related.length?`<div class="more-news">${heading('队伍资讯','TEAM NEWS')}${related.map((n,i)=>articleCard(n,i,true)).join('')}</div>`:''}
      <div class="bottom-nav">${more('下一队 · '+teams[t.bib%teams.length].name,teamPath(teams[t.bib%teams.length]))}</div></div>`;
  }

  const norm=window.hakoneNorm;
  const matchTeam = (t,q)=>window.teamTerms(t).some(name=>norm(name).includes(q));
  const alternateNames = r=>[r.name,r.alias,...(window.HAKONE_ALIASES?.[runnerId(r)]||[])].filter(Boolean);
  const matchRunner = (r,q)=>[...alternateNames(r),r.school,r.roman,r.team.runners[r.index].school].some(v=>v&&norm(v).includes(q));
  const mentionedIn = (r,n)=>alternateNames(r).some(name=>{
    const key=norm(name);
    return (name===r.name||key.length>=3)&&storyText.get(n).includes(key);
  });
  const storyText=new Map(news.map(n=>[n,norm([n.title,n.summary,...n.body].join(' '))]));
  const toSeconds = text=>text?text.split(':').reduce((s,d)=>s*60 + +d,0):Infinity;
  function runnerRows(){
    const q=norm(state.query);
    const list=runners.filter(r=>
      (state.rosterLeg==='all'||r.leg===+state.rosterLeg) &&
      (state.rosterYear==='all'||r.year===+state.rosterYear) &&
      (state.rosterTeam==='all'||r.team.id===state.rosterTeam) &&
      (!q||matchTeam(r.team,q)||matchRunner(r,q)));
    if(state.rosterOrder!=='team') list.sort((a,b)=>toSeconds(a[state.rosterOrder])-toSeconds(b[state.rosterOrder]));
    const size=32, pages=Math.ceil(list.length/size);
    const page=state.rosterPage=Math.max(1,Math.min(state.rosterPage,pages));
    const pagination=pages<2?'':`<div class="pagination">
      <button data-page="${page-1}" ${page===1?'disabled':''}>${icon('left',15)} 上一页</button>
      <select data-jump aria-label="跳转页码">${Array.from({length:pages},(_,i)=>`<option value="${i+1}" ${i+1===page?'selected':''}>${i+1} / ${pages}</option>`).join('')}</select>
      <button data-page="${page+1}" ${page===pages?'disabled':''}>下一页 ${icon('right',15)}</button></div>`;
    return `<div class="table-head"><p class="result-count">共 ${list.length} 人${state.rosterOrder==='team'?' · 按队伍号码排列':' · 按个人最好成绩从快到慢排列'}</p>${pagination}</div>${rosterTable(list.slice((page-1)*size,page*size))}${pagination}`;
  }
  function select(name,label,options){
    return `<select name="${name}" aria-label="${label}">${options.map(([val,text])=>`<option value="${val}" ${state[name]===String(val)?'selected':''}>${text}</option>`).join('')}</select>`;
  }
  const runnersPage=()=>`<div class="wrap">
    ${intro('选手资料','ATHLETES','21 支队伍 · 210 个区间名额 · 126 名替补',teamTabs(1))}
    ${notice(entryNote+'<a href="#duel">对比两位选手 '+icon('arrow',15)+'</a>')}
    <div class="filters"><label>${icon('search',17)}<input type="search" id="athlete-q" placeholder="姓名、罗马字、毕业校" value="${esc(state.query)}" aria-label="选手或学校"></label>
      ${select('rosterTeam','队伍',[['all','全部队伍'],...teams.map(t=>[t.id,t.name])])}
      ${select('rosterLeg','区间',[['all','全部区间'],...course.map(c=>[c.leg,c.leg+' 区']),[0,'替补']])}
      ${select('rosterYear','学年',[['all','全部学年'],...[1,2,3,4].map(y=>[y,y+' 年级'])])}
      ${select('rosterOrder','排序',[['team','队伍顺序'],['k5','5000 米最快'],['k10','10000 米最快'],['half','半马最快']])}
      <button data-action="reset">重置</button></div>
    <section id="results">${runnerRows()}</section>${tableNote}${refs([sources.entry,sources.schedule])}</div>`;

  const playerStories=window.createPlayerStories(teams);
  const inside = t=>playerStories.get(t);
  const voiceCount=[...playerStories.values()].flatMap(i=>i.snippets).filter(s=>s.kind==='问答').length;
  const photoSource=t=>t.sources.find(s=>s.url.includes('ntv.co.jp/hakone/team/'));
  const pbLabels={k5:'5000 米',k10:'10000 米',half:'半程马拉松'};
  const pace = (mark,km)=>{
    if(!mark||!km)return '—';
    const secs=Math.round(toSeconds(mark)/km);
    return `${Math.floor(secs/60)}′${pad(secs%60)}″`;
  };
  const rankByPB = (group,r,f)=>group.filter(other=>toSeconds(other[f])<toSeconds(r[f])).length+1;
  const fieldRatio = (group,r,f)=>`${rankByPB(group,r,f)} / ${group.filter(o=>o[f]).length}`;
  const profileFor = (t,name)=>runners.find(r=>r.team===t&&r.name===name);
  const experienced = group=>group.filter(r=>r.history.length).length;
  function teamExtras(t){
    const info=inside(t);
    const group=runners.filter(r=>r.team===t);
    const speed=['k5','k10','half'].map(f=>{
      const r=group.filter(r=>r[f]).sort((a,b)=>toSeconds(a[f])-toSeconds(b[f]))[0];
      return r?`<a href="${runnerLink(r)}"><span>${pbLabels[f]}最快</span><b>${r[f]}</b><em lang="ja">${r.name}</em></a>`:'';
    }).join('');
    return `<div class="stats-section">
    ${heading('队伍数据','SQUAD',more('横向对比','compare'))}
    <div class="stat-grid">${speed}<div><span>有箱根正赛履历</span><b>${experienced(group)} / 16</b><em>近三届参赛人数</em></div></div>
    <div class="byline"><span>${info?`主教练　<strong lang="ja">${info.coach||'—'}</strong>　　 队长　<strong lang="ja">${info.captain||'—'}</strong>${info.captain&&!profileFor(t,info.captain)?'（未列入本届 16 人名单）':''}`:''}</span>
    ${link({url:photoSource(t).url,name:'日视选手名册 · 中文版'})}</div>
    <div class="school-cross">${more('查'+t.short+'历届成绩和区间第一',archiveUI.schools.route(t.name))}${more('所有校队','archive/school')}</div>
    ${info?.ranks?.length?`<h3>近十届综合名次</h3><div class="ranks">${info.ranks.slice().reverse().map((rank,i)=>`<div><span>${rank||'—'}</span><i style="--rank:${rank?25-rank:0}"></i><small>${2017+i}</small></div>`).join('')}</div><p class="footnote">柱越高，名次越靠前。“—”表示该届没有综合排名。</p>`:''}
    ${info?.snippets?.length?`<div class="inside">${heading('跑道之外','OFF THE TRACK',more('全队人物','inside/'+t.id))}<div class="anecdotes">${info.snippets.slice(0,4).map(s=>{
      const r=profileFor(t,s.name);
      return `<div><h3>${r?`<a href="${runnerLink(r)}">${s.name} ${icon('arrow',16)}</a>`:s.name}</h3><p>${s.kind==='履历'?'<b>履历 · </b>':''}${esc(s.story)}</p></div>`;
    }).join('')}</div>
      <p class="footnote">主教练、队长及问答据${link({url:info.url,name:'《月刊陸上競技》赛前名鉴'})}（11 月 20 日刊，后有增补）。联合队队长据官方报名表。个人意愿与 12 月 29 日报名可能不同。</p></div>`:''}</div>`;
  }

  const season = window.HAKONE_SEASON;
  const ageo=window.HAKONE_AGEO;
  const ageoIndex=new Map(ageo.rows.filter(row=>row.id).map(row=>[row.id,row]));
  const unionQualifiers=window.HAKONE_UNION_QUALIFIER;
  const autumnMark=(r,e)=>{
    if(r.team.id==='kanto'&&e.id==='qualifier')return unionQualifiers[r.index];
    if(r.team.id==='kanto'&&r.name==='小柴裕士郎'&&e.id==='all-japan')return {name:r.name,leg:1,rank:22,time:'28:15',selection:true};
    return e.results.find(t=>t.id===r.team.id)?.legs.find(l=>l.registered&&l.name===r.name);
  };
  function individualResults(expanded){
    const people=[...unionQualifiers].sort((a,b)=>a.rank-b.rank);
    const t=teams.find(t=>t.id==='kanto');
    return `<details data-union ${expanded?'open':''}>
      <summary><em>个</em><b>关东学生联合队 · 16 人原校成绩</b><strong>个人表</strong>${icon('plus',18)}</summary>
      <p class="footnote">这 16 人在立川分别代表自己的大学参赛。个人名次沿用整场预选赛的排名，分段是从起点算起的累计用时。预选赛没有以“联合队”名义计算的团体成绩。</p>
      <div class="table-wrap"><table><thead><tr><th>选手</th><th>原校</th><th>名次</th><th>半马</th><th>5 km</th><th>10 km</th><th>15 km</th><th>20 km</th></tr></thead>
      <tbody>${people.map(p=>`<tr><td lang="ja"><a href="${runnerLink(profileFor(t,p.name))}">${p.name}</a></td><td>${t.runners.find(r=>r.name===p.name).school}</td><td>${p.rank}</td><td>${p.time}</td>${p.splits.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="bottom-nav">${more('比较两名选手','duel/kanto-1/kanto-2')}${more('关东学生联合队','team/kanto')}</div>
    </details>`;
  }
  const eventLink=(e,t)=>`#season/${e.id}/${t.id}`;
  function seasonForTeam(t){
    if(t.id==='kanto')return `<section class="season-section">${heading('预选赛原校成绩','QUALIFIER',more('看 16 人分段','season/qualifier/kanto'))}
      <p>本届联合队报名的 16 人在立川预选赛分属 16 所大学。佐野颯人以 1:02:39 排个人第 16，三秒后阿部宥人跑到终点。两人分列本届一区和二区报名表，阿部在前。</p></section>`;
    const races=season.filter(e=>e.results.some(x=>x.id===t.id));
    if(!races.length) return '';
    return `<section class="season-section">${heading('本季战绩','ROAD TO HAKONE',more('全部场次','season'))}
      ${races.map(e=>{
        const result=e.results.find(x=>x.id===t.id);
        return `<a href="${eventLink(e,t)}" class="result-link"><small>${dayText(e.date)}</small><b>${e.name}</b><span>第 ${result.rank} 名</span><strong>${result.time}</strong>${icon('right',17)}</a>`;
      }).join('')}</section>`;
  }
  function seasonForRunner(r){
    const events=season.map(e=>{
      const mark=autumnMark(r,e);
      if(!mark)return '';
      if(mark.selection)return `<a href="#read/event-all-japan" class="result-link"><small>${dayText(e.date)}</small><b>全日本大学驿传 <em>日本学联选拔 · 1 区</em></b><span>区间第 22 名</span><strong>28:15</strong>${icon('right',17)}</a>`;
      const km=e.km[mark.leg?mark.leg-1:0];
      const summary=mark.leg?`${mark.leg} 区 · ${km} km`:`半马 · ${mark.school?r.team.runners[r.index].school:mark.counted?'计入团体成绩':'未计入团体成绩'}`;
      return `<a href="${eventLink(e,r.team)}" class="result-link"><small>${dayText(e.date)}</small><b>${e.name} <em>${summary}</em></b>
        <span>${mark.leg?'区间':'个人'}第 ${mark.rank} 名</span><strong>${mark.time}</strong>${icon('right',17)}</a>`;
    }).join('');
    const a=ageoIndex.get(runnerId(r));
    const road=a?`<a href="#season/ageo/${a.rank}" class="result-link"><small>${dayText(ageo.date)}</small><b>上尾城市半马 <em>大学男子组</em></b><span>第 ${a.rank} 名</span><strong>${a.time}</strong>${icon('right',17)}</a>`:'';
    return events||road?`<section class="season-section">${heading('本季战绩','ROAD TO HAKONE')}${road}${events}</section>`:'';
  }
  const meetTabs=selected=>`<div class="season-tabs">${[...season,{id:'ageo',name:'上尾半马'}].map(o=>`<a href="#season/${o.id}" ${o.id===selected?'aria-current="page"':''}>${o.name}</a>`).join('')}</div>`;
  function ageoTable(term,onlyRoster,mode){
    const q=norm(term);
    const exact=teams.find(t=>window.teamTerms(t).some(name=>norm(name)===q));
    const found=ageo.rows.filter(d=>{
      if(onlyRoster&&!d.id)return false;
      if(!q)return true;
      if(exact)return exact.id==='kanto'?d.id.startsWith('kanto-'):norm(d.school.replace(/陸上部$/,''))===norm(exact.jp);
      const runner=d.id&&runners.find(r=>runnerId(r)===d.id);
      return String(d.rank)===q||norm(d.name).includes(q)||norm(d.school).includes(q)||(runner&&matchRunner(runner,q));
    });
    if(!found.length)return empty('没有找到这名选手','可以尝试姓名、校名，或取消只看箱根报名选手。');
    const segments=mode==='split';
    return `<p class="footnote">共 ${found.length} 人 · ${segments?'分段按相邻累计时间相减，最后一段为 1.0975 公里':'各计时点均为从起点算起的累计时间'}</p>
      <div class="table-wrap"><table class="ageo-list"><thead><tr><th>名次</th><th>选手</th><th>学校</th><th>半马</th>${(segments?['0–5','5–10','10–15','15–20','末段']:['5','10','15','20']).map(k=>`<th>${k}${k==='末段'?'':' km'}</th>`).join('')}</tr></thead>
      <tbody>${found.map(d=>{
        const x=d.splits.length?segments?[...d.splits,d.time].map((s,i)=>fmtTime(toSeconds(s)-(i?toSeconds(d.splits[i-1]):0))):d.splits:Array(segments?5:4).fill('—');
        const rider=d.id&&runners.find(r=>runnerId(r)===d.id);
        return `<tr data-ageo-rank="${d.rank}" class="${location.hash.endsWith('/'+d.rank)?'active':''}"><td>${d.rank}</td><td lang="ja">${rider?`<a href="${runnerLink(rider)}">${esc(d.name)}</a>`:esc(d.name)}</td><td>${esc(d.school||'—')}</td><td class="sorted">${d.time}</td>${x.map(s=>`<td>${s}</td>`).join('')}</tr>`;
      }).join('')}</tbody></table></div>`;
  }
  function ageoPage(){
    return `<div class="wrap">${intro('本季战绩','ROAD TO HAKONE','出云、箱根预选、全日本大学驿传与上尾城市半马。',teamTabs(3))}
      ${meetTabs('ageo')}<section class="event-overview"><div><span class="label">2026.11.22</span><h2>上尾城市半马</h2></div><p>大学男子组 · 21.0975 公里。松尾航希从 15 公里到 20 公里用时 14:07，跑出全程最快的一个 5 公里分段，最后半圈完成反超。切换到分段用时，比较每个人在哪里加速。</p>${more('现场赛况','article/ageo-half')}</section>
      ${notice('表内保留单位和姓名原写法，个人名次按正式成绩计。9 人在原表未列所属单位，以“—”表示。第 39 名中村蓮与箱根名单的中村漣用字不同，暂不合并。第 369 名的 10 公里读数大于终点时间，分段留空。')}
      <div class="filters"><label>${icon('search',17)}<input type="search" id="ageo-q" maxlength="50" aria-label="查上尾半马" placeholder="搜姓名、学校或名次"></label>
      <select id="ageo-scope" aria-label="参赛范围"><option value="all">全部 ${ageo.rows.length} 人</option><option value="roster">已关联本届报名 · ${ageoIndex.size} 人</option></select>
      <select id="ageo-mode" aria-label="上尾计时方式"><option value="sum">累计用时</option><option value="split">分段用时</option></select></div>
      <div id="ageo-table">${ageoTable('',false,'sum')}</div>${refs([{name:'上尾半马 · 大学男子组官方成绩说明',url:ageo.url}])}</div>`;
  }
  document.addEventListener('input',e=>{
    if(!['ageo-q','ageo-scope','ageo-mode'].includes(e.target.id))return;
    $('#ageo-table').innerHTML=ageoTable($('#ageo-q').value,$('#ageo-scope').value==='roster',$('#ageo-mode').value);
    watchTables();
  });
  function seasonPage(slug,id){
    if(slug==='ageo')return ageoPage();
    const e=season.find(e=>e.id===slug)||season.at(-1);
    const qual=e.id==='qualifier';

    const features={izumo:'izumo-opener',qualifier:'toyo-qualifier','all-japan':'all-japan'};
    return `<div class="wrap">${intro('本季战绩','ROAD TO HAKONE','出云、箱根预选、全日本大学驿传与上尾城市半马。',teamTabs(3))}
      ${meetTabs(e.id)}
      <section class="event-overview">
        <div><span class="label">${dayText(e.date)}</span><h2>${e.name}</h2><small>${meetUI.summary(e)}</small></div>
        <p>${qual?'每人跑 21.0975 公里，每校前 10 人的用时之和决定学校排名。表内分段为累计用时。':`${e.km.length} 个区间，共 ${e.km.reduce((a,b)=>a+b,0).toFixed(1)} 公里。区间名次比较这一棒的用时，累计名次看该棒结束时的全队位置。名次沿用官方排序，同秒也可能分先后。`}</p>${more('赛况回顾','article/'+features[e.id])}
      </section>
      ${meetUI.view(e,id)}
      ${e.id==='all-japan'?`<p class="footnote">另有本届联合队的<a href="#runner/kanto/7">小柴裕士郎</a>代表日本学联选拔跑首棒 9.5 公里，28:15 排区间第 22 名。全日本大学驿传承认选拔队个人的区间成绩，队伍总成绩作参考。</p>`:''}
      ${refs([{name:e.name+(qual?' · 中文成绩与个人分段':' · 中文成绩与出场名单'),url:e.source}])}</div>`;
  }


  // 用校队 ID 和报名表行号生成稳定链接，赛日换人不改变选手 ID。
  const runnerId=r=>`${r.team.id}-${r.index+1}`;
  function pairFor(a,b){
    // 从档案打开时按报名顺序列出同区另一队选手，选替补时也按此原则。
    const first=runners.find(r=>runnerId(r)===a)||profileFor(teams[3],'工藤慎作')||runners[0];
    const other=runners.find(r=>runnerId(r)===b&&r!==first)
      ||(!a&&runners.find(r=>runnerId(r)==='kokugakuin-5'&&r!==first))
      ||runners.find(r=>r.team!==first.team&&r.leg===first.leg);
    return [first,other];
  }
  const pairPath=pair=>`duel/${pair.map(runnerId).join('/')}`;
  const pairChooser=(r,i,pair)=>{
    const label=i?'右侧':'左侧';
    return `<section style="--team:${r.team.color}">
      <select aria-label="${label}队伍" data-side="${i}" data-pick="school">${teams.map(t=>`<option value="${t.id}" ${t===r.team?'selected':''}>${pad(t.bib)} ${t.name}</option>`).join('')}</select>
      <select aria-label="${label}选手" data-side="${i}" data-pick="runner">${runners.filter(p=>p.team===r.team).map(p=>`<option value="${runnerId(p)}" ${r===p?'selected':''} ${p===pair[1-i]?'disabled':''}>${legName(p)} · ${p.name}</option>`).join('')}</select>
      <h2 lang="ja"><a href="${runnerLink(r)}">${r.name} ${icon('arrow',15)}</a></h2>
      <p>${r.team.short} · ${r.year} 年级 · ${legName(r)}</p>
    </section>`;
  };
  function headToHead(label,records,comparable=false,precision=0){
    if(!records.some(Boolean))return '';
    const marks=records.map(o=>o?.time);
    const valid=marks.every(Boolean);
    const gap=valid&&comparable?Math.round((toSeconds(marks[1])-toSeconds(marks[0]))*100):null;
    const summary=gap===null?(valid?'不同区间':''):gap===0?'用时相同':`相差 ${(Math.abs(gap)/100).toFixed(precision)} 秒`;
    const cell=i=>`<div class="${gap&&(i?gap<0:gap>0)?'quicker':''}"><strong>${marks[i]||'—'}</strong>${typeof records[i]?.sub==='string'?`<small>${records[i].sub}</small>`:''}</div>`;
    return `<div class="versus-row">${cell(0)}<div><b>${label}</b><small>${summary}</small></div>${cell(1)}</div>`;
  }

  const officialRecords = r=>r.history.slice().reverse().map(h=>({name:`${h.year} 年 ${h.leg} 区 · 完整成绩`,url:`https://www.hakone-ekiden.jp/record/tournament-section.php?section=${h.leg}&tn=${({2024:103,2025:104,2026:106})[h.year]}`}));
  function athleteNotes(r){
    const notes=[];
    if(r.history.some(h=>h.conflict))notes.push('第 101 回官网查询页与正式表所列名次不同，采用关东学联赛后发布的正式名次。');
    if(r.history.some(h=>h.timeConflict))notes.push('第 101 回五区，大会个人索引写作 1:12:19。关东学联正式成绩为 1:12:43，与当天交接、到达时刻和法政大学往路总用时相符，采用后者。');
    if(r.history.some(h=>h.check))notes.push('日本电视台将这次经历列在山内悠良名下，成绩表登记为梅原悠良。');
    if(r.name==='石丸修那'&&r.team.id==='soka')notes.push('官网个人索引混列了两名同校选手的记录。按学联成绩表，修那于第 101 回跑八区，第 100 回和第 102 回七区跑者是石丸惇那。');
    if(r.name==='小柴裕士郎')notes.push('他在第 102 回代表东京国际大学跑一区，取得正式第 18 名。本届为关东学生联合队报名，成绩只作参考。');
    return notes.length?notice(`<b>${r.name}</b>　${notes.join(' ')}`):'';
  }
  function qualifyingSplits(pair){
    const event=season.find(e=>e.id==='qualifier');
    const races=pair.map(r=>autumnMark(r,event));
    if(!races.every(Boolean))return '';
    const marks=races.map(p=>[...p.splits,p.time]);
    const parts=['0—5 km','5—10 km','10—15 km','15—20 km','最后 1.0975 km'].map((label,j)=>{
      return headToHead(label,marks.map(s=>({time:fmtTime(toSeconds(s[j])-(j?toSeconds(s[j-1]):0)),sub:'累计 '+s[j]})),true);
    }).join('');
    const example=['toyo-2','nodai-2'].every(id=>pair.some(r=>runnerId(r)===id));
    return `${heading('预选赛分段','SPLITS')}
      ${example?`<p class="case-notes">前田和摩的万米个人最好成绩比宮崎優快 92.30 秒。到了立川半马，两人前三个计时点却完全同秒。宮崎在 15 至 20 公里快了 35 秒，最后 1.0975 公里又快 17 秒，终点相差 52 秒。两人都报名箱根二区，届时还要翻越权太坂。</p>`:''}
      <div class="versus">${parts}</div><p class="footnote">上方大字为相邻计时点之间的用时，由官方累计成绩相减。最后一段为 1.0975 公里。秒差只比较当前这一段。</p>`;
  }

  function duelPage(a,b){
    const pair=pairFor(a,b);
    const races=[2026,2025,2024].map(year=>{
      const marks=pair.map(r=>r.history.find(h=>h.year===year));
      return headToHead(`${year} 箱根`,marks.map(h=>h&&{time:h.time,sub:`${h.leg} 区 · ${h.rank?'第 '+h.rank+' 名':'参考'}`}),marks[0]?.leg===marks[1]?.leg);
    }).join('');
    const ageoDuel=headToHead('上尾城市半马',pair.map(r=>ageoIndex.get(runnerId(r))).map(row=>row&&{time:row.time,sub:'大学男子组 · 第 '+row.rank+' 名'}),true);
    const autumn=ageoDuel+season.slice().reverse().map(e=>{
      const marks=pair.map(r=>autumnMark(r,e));
      return headToHead(e.id==='qualifier'?'箱根预选赛':e.name,marks.map(h=>h&&{time:h.time,sub:`${h.leg?h.leg+' 区':h.school?'原校半马':'半马'} · 第 ${h.rank} 名`}),marks[0]?.leg===marks[1]?.leg);
    }).join('');
    const pb=Object.entries(pbLabels).map(([f,label],i)=>headToHead(label,pair.map(r=>r[f]?{time:r[f],sub:`全体 ${fieldRatio(runners,r,f)}`}:null),true,i===2?0:2)).join('');
    return `<div class="wrap duel">
      ${intro('选手对比','HEAD TO HEAD','选择队伍和选手，点姓名查看个人档案。',more('查看队伍对比','compare'))}
      <div class="case-picks"><b>同区对手</b><a href="#duel/toyo-2/nodai-2">二区 · 预选前 15 公里同秒</a><a href="#duel/waseda-5/kokugakuin-5">五区 · 上届相差 19 秒</a></div>
      <div class="pair-choice">${pair.map(pairChooser).join('')}</div>
      <div class="pair-actions"><button data-action="flip">${icon('swap',16)} 交换两人</button><button data-action="share">${icon('link',16)} 复制对比链接</button></div>
      ${races?heading('近三届箱根','HAKONE')+`<div class="versus">${races}</div>`:''}
      ${autumn?heading('本季前哨赛','THIS SEASON')+`<div class="versus">${autumn}</div>`:''}
      ${qualifyingSplits(pair)}
      ${heading('个人最好成绩','PERSONAL BEST')}<div class="versus">${pb}</div>
      <p class="footnote">全体排名按本届报名表有该项成绩的选手计算。横线表示没有相应记录。过往比赛仅在同届同一区间或同场预选赛显示秒差，计时以各自跑过的区间为准。</p>
      ${notice('红色数字为两人中用时较短的一项。未列成绩只表示本站没有相应记录。个人最好成绩可能来自不同年份、场地和比赛条件，不能推算实际交接差距或山路表现。分区为 12 月 29 日的报名位置。')}
      ${pair.map(athleteNotes).join('')}
      ${refs([sources.entry,...pair.flatMap(officialRecords).filter((e,i,all)=>all.findIndex(t=>t.url===e.url)===i),...pair.map(r=>({...photoSource(r.team),name:r.team.name+' · 日视名册'})).filter((s,i,all)=>all.findIndex(v=>v.url===s.url)===i),...season.filter(e=>pair.some(r=>autumnMark(r,e))).map(e=>({name:e.name,url:e.sourceIndividuals||e.source}))])}
    </div>`;
  }
  function changePair(control){
    const pair=pairFor(...location.hash.slice(1).split('/').slice(1));
    const i=+control.dataset.side;
    const pick=control.dataset.pick;
    if(pick==='school'){
      const eligible=runners.filter(r=>r.team.id===control.value&&r!==pair[1-i]);
      pair[i]=eligible.find(r=>r.index===pair[i].index)||eligible[0];
    } else pair[i]=runners.find(r=>runnerId(r)===control.value);
    history.replaceState(history.state,'','#'+pairPath(pair));
    render(true);
    $(`[data-side="${i}"][data-pick="${pick}"]`).focus({preventScroll:true});
  }

  function runnerPage(r){
    const t = r.team, info=inside(t), anecdote=info?.snippets.find(s=>s.name===r.name);
    const feature=window.HAKONE_RUNNER_NOTES[runnerId(r)];
    const lineup=runners.filter(o=>o.team===t);
    const legPeers=runners.filter(o=>o.leg===r.leg);
    const related=news.filter(n=>mentionedIn(r,n));
    const ledger=r.history.slice().reverse();
    const from=officialRecords(r);
    const rankConflict=ledger.some(h=>h.conflict||h.timeConflict);
    const raceNotes=ledger;

    return `<div class="wrap profile" style="--team:${t.color}">
      ${crumb(r.name,'runners')}<div class="team-title">
        ${bib(t)}<div><h1 lang="ja">${r.name}</h1><span class="label">${r.roman}</span></div>${saveBtn(runnerPath(r),true)}
      </div>
      <div class="player-meta"><a href="#${teamPath(t)}">${teamDot(t)}${t.name}</a>
        ${t.id==='kanto'?`<span>${t.runners[r.index].school}</span>`:''}
        <span>${r.year} 年级</span><span lang="ja">毕业校　${r.school}</span>
        ${r.leg?`<a href="#course/${r.leg}">报名 ${r.leg} 区 · ${course[r.leg-1].title} ${icon('arrow',15)}</a>`:'<span>报名替补</span>'}
      </div>
      ${rosterMedia.profile(runnerId(r))}
      ${photoLink(r)}
      ${window.HAKONE_BIRTHDAYS[runnerId(r)]?`<div class="pull"><strong>赛日生日</strong><p>${esc(window.HAKONE_BIRTHDAYS[runnerId(r)])}</p>${more('查学联报名表与队员资料','read/entry/'+t.id)}</div>`:''}
      ${heading('个人最好成绩','PERSONAL BEST',more('对比选手',pairPath(pairFor(runnerId(r)))))}
      <div class="stat-grid thirds">${Object.keys(pbLabels).map((f,i)=>`<div>
        <span>${pbLabels[f]}</span><b>${r[f]||'—'}</b>
        <em>${r[f]?`每公里 ${pace(r[f],[5,10,21.0975][i])}`:'报名表未列成绩'}</em>
        ${r[f]?`<dl><dt>本队</dt><dd>${fieldRatio(lineup,r,f)}</dd><dt>${r.leg?'同区报名':'所有替补'}</dt><dd>${fieldRatio(legPeers,r,f)}</dd><dt>全体报名</dt><dd>${fieldRatio(runners,r,f)}</dd></dl>`:''}
      </div>`).join('')}</div>
      <p class="footnote">名次按 12 月 29 日报名表所列个人最好成绩计算，分母为有该项成绩的人数，成绩相同者并列。配速取整到秒。个人最好成绩不代表箱根赛道表现。</p>
      ${anecdote?`<div class="pull"><strong>${anecdote.kind==='问答'?'跑道之外':'个人履历'}</strong><p>${esc(anecdote.story)}</p><a href="#read/voices-${t.id}/${r.index+1}">${anecdote.kind==='问答'?'《月刊陸上競技》赛前问答':'查看资料与出处'} ${icon('right',15)}</a></div>`:''}
      ${feature?`<a class="runner-feature" href="#read/portrait-${runnerId(r)}"><small>人物特写</small><h2>${esc(feature.title)}</h2><p>${esc(feature.paragraphs[0])}</p><strong>读全文与比赛记录 ${icon('right',16)}</strong></a>`:''}
      ${campus(t,r)}
      ${seasonForRunner(r)}
      ${heading('箱根正赛经历','HAKONE RECORD')}
      ${raceNotes.length?`<div class="table-wrap"><table><thead><tr><th>届次</th><th>区间</th><th>区间成绩</th><th>区间名次</th><th>每公里</th></tr></thead><tbody>
        ${raceNotes.map(h=>`<tr><td><a href="#archive/${h.year-1924}">${h.year} · 第 ${h.year-1924} 回</a></td><td><a href="#archive/${h.year-1924}/${h.leg}">${h.leg} 区</a></td><td>${h.time}</td><td>${h.rank?'第 '+h.rank+' 名':'参考成绩'}</td><td>${pace(h.time,course[h.leg-1].km)}</td></tr>`).join('')}
      </tbody></table></div>`:''}
      ${!ledger.length?'<p class="footnote">日本电视台的本届选手档案中未列出近三届箱根正赛出场记录。</p>':''}
      ${athleteNotes(r)}

      ${notice(entryNote)}
      ${refs([t.sources[0],photoSource(t),...(rankConflict?[{name:'关东学联 · 第 101 回正式成绩单',url:'https://www.kgrr.org/files/competition/106/40/ouhukusougoukiroku.pdf'}]:[]),...from])}
      ${related.length?`<div class="more-news">${heading('相关报道','NEWS')}${related.map((n,i)=>articleCard(n,i,true)).join('')}</div>`:''}
      <div class="bottom-nav">${more('下一位 · '+lineup[(r.index+1)%16].name,runnerPath(lineup[(r.index+1)%16]))}</div></div>`;
  }

  const routeVideos=[
    ['六乡桥至鹤见','10:49','3759w5lr4mvsezcokjqm','5:01','37592idpfyojkuzw3edv'],
    ['权太坂至户塚','27:15','3759br4buqtjt2ev6mty','4:52','3759z00ry0fitt4pw6hp'],
    ['湘南大桥至平塚','12:06','37590ze06waja5q8wlfd','18:39','3759dc9awm27u10gcjjl'],
    ['酒匂桥至小田原','17:20','3759rm7dak6mljvcysmu','5:05','3759cho5y9msiva8rqwh'],
    ['最高点至芦之湖','13:21','3759gltng9qece2cddvy','4:54','3759jef1dncs34mujcmj'],
    ['函岭洞门至小田原','11:13','3759su4wqtgporv4ci5a','5:11','3759w76vrw5eo58xf7uk'],
    ['大矶松并木至平塚','09:21','375960l1gyghs0q5e4kz','3:34','37596mt3gb2m2oqx1z0t'],
    ['游行寺坂至户塚','18:29','3759lem9cwv1m0btgm5n','5:14','3759awtk74q933pneq0u'],
    ['横滨站至鹤见','27:04','3759m0jwc0wuitw8r2i2','5:38','37597d8paqsp0vwgugyu'],
    ['马场先门经银座至日本桥','07:50','3759ghlq3p01q9de3vwh','0:30','3759b0485evwd4rzg0y7']
  ];
  const movie=(name,id)=>link({name,url:`https://www.ntv.co.jp/hakone/movies/${id}.html`});
  const miniCourse=(active=0)=>`<div class="mini-course">
    ${[0,1].map(d=>`<div class="leg-row"><div><b>${d?'复路':'往路'}</b><small>${d?'109.6':'107.5'} km</small></div>
      ${course.slice(5*d,5*d+5).map(c=>`<a href="#course/${c.leg}" ${c.leg===active?'aria-current="step"':''}><b>${c.leg} 区</b><span>${c.km.toFixed(1)} km</span><small>${c.from} → ${c.to}</small></a>`).join('')}</div>`).join('')}
  </div>`;
  function routeMap(leg){
    const points=[[878,45],[769,137],[605,188],[440,235],[257,249],[86,259]];
    const offsets=[[-40,-11],[-15,-22],[-10,-26],[0,-24],[-10,-28],[0,-29]];
    const curves=['L869 67 846 69 839 88 805 109 790 110','L725 152 707 176 680 190 666 174 630 176','L580 206 563 230 535 243 501 237 456 235','L395 233 329 239 294 246','L218 246 199 237 185 240 183 219 145 218 147 236 128 254'];
    const coords=points.map((p,i)=>'M'+p.join(' ')+' '+curves[i]+' L'+(points[i+1]||[]).join(' '));
    if(leg>5)coords[0]='M878 45 L890 26 912 35 907 53 879 62 869 67 846 69 839 88 805 109 790 110 769 137';
    const zoom=leg>5?10-leg:leg-1;
    return `<div class="route-map"><svg viewBox="0 0 1000 330" role="img" aria-label="${leg<6?'往路，从东京到箱根':'复路，从箱根到东京'}，第${leg}区位置示意">
      <defs><pattern id="wave" width="38" height="18" patternUnits="userSpaceOnUse"><path d="M0 17 Q19 -10 38 17M0 21 Q19 -6 38 21" stroke="#86b3bd" stroke-width=".8" fill="none"/></pattern></defs>
      <rect width="1000" height="330" fill="#e8ebdf"/>
      <path d="M0 0H505Q368 13 417 53T321 126Q254 159 226 139T106 180L66 211 92 268 40 324H0Z" fill="#d9e2d4"/>
      <path d="M0 0H332L280 25 278 48 242 58 188 117 108 105 42 160 0 161Z" fill="#cedbcb"/>
      <path id="sea" d="M255 330Q212 284 238 263Q305 276 357 255Q437 233 538 268T667 315L684 298 712 311 752 280 732 265 738 238 717 210 737 194 756 201 784 155 799 160 817 144 850 141 875 89 913 61 945 72 991 25 1000 20V330Z" fill="#badbe0"/>
      <use href="#sea" fill="url(#wave)" opacity=".4" style="fill:url(#wave)"/>
      <path d="M77 261 68 230 74 192 54 204 50 234 63 270Z" fill="#5b9eb4"/>
      <g fill="#486d74" font-size="16" text-anchor="middle"><text x="440" y="304" letter-spacing="6">相模湾</text><text x="894" y="216" letter-spacing="6">东京湾</text><text x="535" y="107" letter-spacing="10" fill="#829284" font-size="22">神奈川县</text></g>
      <g fill="none" stroke-linejoin="round" stroke-linecap="round">${coords.slice(0,5).map((p,i)=>`<path d="${p}" stroke="white" stroke-width="12"/><path d="${p}" stroke="${i===zoom?'#d53c27':'#203e56'}" stroke-width="${i===zoom?9:6}"/>`).join('')}</g>
      ${points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="9" fill="white" stroke="${i===zoom||i===zoom+1?'#d53c27':'#17364b'}" stroke-width="5"/>
      <text font-size="21" font-weight="700" x="${x+offsets[i][0]}" y="${y+offsets[i][1]}" text-anchor="middle" fill="#122d43">${i===5?'芦之湖':course[i].from}</text>`).join('')}
      <g fill="#18394f" font-size="15">${leg>5?'<circle cx="912" cy="35" r="4" fill="#ce321f"/><text x="923" y="30">日本桥</text><path d="M899 25L889 25 895 33" fill="none" stroke="#12283b" stroke-width="3"/>':'<text x="907" y="49">东京</text>'}<text x="40" y="300">箱根町</text></g>
      <g transform="translate(35,30)"><text font-size="17" fill="#566e67">${leg<6?'01.02　往路　东京 → 箱根':'01.03　复路　箱根 → 东京'}</text>
        <text font-size="29" font-weight="bold" fill="#163248" y="47">${leg} 区　${course[leg-1].from} → ${course[leg-1].to}</text>
        <text font-size="17" y="79" fill="#b03621">${course[leg-1].km.toFixed(1)} km</text></g>
      <text x="974" y="312" fill="#436779" font-size="14" text-anchor="end">路线示意 · 非等比例</text></svg></div>`;
  }

  const elevations=window.HAKONE_ELEVATION;
  const altitudeLabel=(km,h)=>`${km.toFixed(1)} 公里 · 约 ${h} 米`;
  function elevationChart(c){
    const {points,url,landmark}=elevations[c.leg-1];
    const top=[50,80,80,50,900,900,50,80,80,50][c.leg-1];
    const [peak,high]=points.reduce((p,q)=>p[1]>=q[1]?p:q);
    const coords=points.map(([x,y])=>`${(x/c.km*1000).toFixed(2)},${(1-y/top)*150}`).join(' ');
    return `<figure class="elevation" aria-label="第 ${c.leg} 区海拔示意">
      <div class="elev-head"><h3>沿途海拔</h3><output for="distance">${altitudeLabel(peak,high)}</output></div>
      <p>${landmark}</p>
      <div class="plot" style="--cursor:${100*peak/c.km}%;--height:${100*high/top}%">
        ${[0,.5,1].map(t=>`<span class="alt-scale" style="bottom:${t*100}%">${t*top} m</span>`).join('')}
        ${[0,5,10,15,c.km].map(x=>`<span class="km-scale" style="left:${100*x/c.km}%">${x}${x===c.km?' km':''}</span>`).join('')}
        <svg viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="hills" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#77b4bb"/><stop offset="1" stop-color="#c7ded9"/></linearGradient></defs>
          <polygon points="0,150 ${coords} 1000,150" fill="url(#hills)" opacity=".69"/>
          <polyline points="${coords}" fill="none" stroke="#1c5269" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
        </svg>
        <i aria-hidden="true"></i>
        <input type="range" id="distance" aria-label="拖动查看沿途海拔" aria-valuetext="${altitudeLabel(peak,high)}" min="0" max="${c.km}" step=".1" value="${peak}" data-leg="${c.leg}" data-max-height="${top}">
      </div>
      <figcaption>拖动图表查看沿途估值。根据${link({name:'大会高低差图',url})}估读并线性插值，各区纵轴刻度不同。${[5,6].includes(c.leg)?'874 米为最高点海拔，累计爬升另计。上坡和下坡的配速差别很大，区间均速只用于全程折算。':''}${c.leg===5?'最高点采用大会文字标注的约 16.2 公里，附近曲线按图估读。':''}</figcaption>
    </figure>`;
  }
  function inspectAltitude(control){
    const km=+control.value;
    const line=elevations[control.dataset.leg-1].points;
    const end=Math.max(1,line.findIndex(([x])=>x>=km));
    const [a,b]=line[end-1],[x,y]=line[end];
    const height=b+(y-b)*(km-a)/(x-a);
    const plot=control.parentElement;
    plot.style.setProperty('--cursor',km/control.max*100+'%');
    plot.style.setProperty('--height',height/control.dataset.maxHeight*100+'%');
    const label=altitudeLabel(km,Math.round(height));
    control.setAttribute('aria-valuetext',label);
    $('.elev-head output').value=label;
  }

  function tacticsPanel(leg){
    const t=window.HAKONE_TACTICS.find(q=>q.leg===leg);
    if(!t)return '';
    return `<section class="course-tactics">
      <span class="label">跑者视角　/　第 102 回实战</span><h2>${esc(t.title)}</h2>
      <div class="prose">${t.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
      ${notice(esc(t.note))}
      <div class="history-source">${link({name:'现场赛况 · 中文回顾',url:t.sources[0].url})}${more('查看分区表','archive/102/'+leg)}${more('历届同区故事','library/6/0-'+leg)}</div>
    </section>`;
  }
  function coursePage(c){
    const {leg,title,km,record,winner}=c;
    const [part,dur,id,docDur,doc]=routeVideos[leg-1];
    const group=runners.filter(r=>r.leg===leg);
    const kmDone=course.slice(0,leg).reduce((s,c)=>s+c.km,0);
    const switched = leg>5;
    const cumulative=switched?kmDone-107.5:kmDone;
    return `<div class="wrap course-page">${intro('赛道解析','COURSE GUIDE','大手町与芦之湖之间，十个区间共 217.1 公里。',zonePicker())}
      ${miniCourse(leg)}
      ${routeMap(leg)}
      <div class="course-copy">
        <div><span class="label">${switched?'复路 · 1 月 3 日':'往路 · 1 月 2 日'}　${time(starts[leg-1])} ${leg===1||leg===6?'出发':'预计接棒'}（${zone()}）</span>
        <h2>${leg} 区　${title}</h2><p class="mobile-route">${c.from} → ${c.to} · ${km.toFixed(1)} km</p><strong>${c.highlight}</strong>
        <div class="prose">${c.body.map(p=>`<p>${p}</p>`).join('')}</div></div>
        <div class="records">
          <div><span>区间纪录 · ${record.year}</span><b>${record.time}</b><strong>${record.name} · ${record.team}</strong><small>平均每公里 ${pace(record.time,km)}<br>大会从第 ${[55,59,55,93,93,91,62,55,59,75][leg-1]} 回起统计本区纪录</small></div>
          <div><span>上届区间第一</span><b>${winner.time}</b><strong>${winner.name} · ${winner.team}</strong></div>
          <div><span>跑完本段后</span><small>当天累计 ${cumulative.toFixed(1)} km<br>距${switched?'东京终点':'芦之湖终点'} ${(Math.abs((switched?109.6:107.5)-cumulative)).toFixed(1)} km</small></div>
        </div>
      </div>
      ${elevationChart(c)}
      ${library.stats.preview(leg)}
      ${photographs.landmark(leg)}
      ${library.stats.section(leg)}
      ${tacticsPanel(c.leg)}
      ${window.passageLink(102,leg,icon)}
      ${leg===5||leg===6?more('现场观赛 · 登山电车与巴士调整','read/hakone-transit'):''}
      <section class="memory-related"><div><b>第 103 回 · ${leg} 区看点</b>${more('历届回顾','library/6/0-'+leg)}</div>
        ${edition.courseNews[leg-1].map(id=>news.find(a=>a.id===id)).filter(Boolean).map(n=>`<a href="#${articlePath(n)}">${esc(n.title)}${icon('right',16)}</a>`).join('')}</section>
      <div class="movies"><b>${icon('tv',18)} 日视影像 · 中文导看</b>
        ${movie(`跑者视角 · ${part} ${dur}`,id)}
        ${leg===5?movie('跑者视角 · 大平台至宫之下 09:55','3759no0adj67t1rmilco'):''}
        ${movie(`纪录回看 · 第 ${record.year-1924} 回 ${docDur}`,doc)}</div>
      ${leg===5?galleryPreview(true,[0,2,1,3]):''}
      ${heading(`${leg} 区报名选手`,'LINEUP',more('全部选手','runners'))}
      ${notice(entryNote+`<a href="#${pairPath(group.slice(0,2))}">同区选手对比 ${icon('arrow',15)}</a>`)}${rosterTable(group)}${tableNote}
      ${refs([...c.sources,sources.timings])}
      <div class="bottom-nav">${leg>1?`<a href="#course/${leg-1}">${icon('left',16)} 上一区</a>`:''}${leg<10?more(`第 ${leg+1} 区 · ${course[leg].title}`,'course/'+(leg+1)):more('查看历届成绩','history')}</div></div>`;
  }

  function schedule(day){
    const back=day===2;
    return `<section class="day-plan ${back?'return':''}" id="day${day}">
      <div class="day-label"><span class="label">DAY ${pad(day)}</span><h3>1 月 ${back?3:2} 日 · ${back?'复路':'往路'}</h3><strong>${back?'109.6':'107.5'} km</strong></div>
      <div class="times"><div><time>${time('06:45')}</time>日本电视台开始转播</div>
      <div><time>${time(back?'06:50':'06:45')}</time>受理当日换人</div>
      ${course.slice(back?5:0,back?10:5).map(c=>`<a href="#course/${c.leg}"><time>${time(starts[c.leg-1])}</time><b>${c.leg} 区</b><span>${c.from} → ${c.to}</span>${icon('right',15)}</a>`).join('')}
      <div><time>${time('13:30')}</time>${back?'大手町':'芦之湖'}预计冲线</div></div>
    </section>`;
  }
  const glossary = [
    ['往路、复路和综合冠军有什么区别？','1 月 2 日从东京大手町跑到箱根芦之湖，前五棒用时最短的学校赢得往路冠军。3 日由芦之湖返回东京，后五棒用时最短的学校拿到复路冠军。十棒总用时最短者才是综合冠军。'],
    ['为什么复路有些队同时出发，排名却不同？','往路冠军率先起跑，落后不超过 10 分钟的队伍按实际时间差出发。其余队伍在领跑者出发 10 分钟后集体起跑。举例来说，第一天慢了 13 分钟，第二天出发时路面上只差 10 分钟，总成绩还要补回 3 分钟。'],
    ['中继所为什么不等队友到达就开跑？','领跑者到达后，往路的鹤见、户塚只等 10 分钟，平塚、小田原等 15 分钟，复路各站等 20 分钟。超过时限，裁判可让下一棒提前出发，日语叫「繰り上げ出発」，总成绩按各棒实际用时计算。若有人中途退赛，退赛前已完成的区间成绩有效，下一棒可随最后一队重新出发，之后的区间成绩不计入正式排名。'],
    ['斜挎在身上的「襷」是什么？','日语念 tasuki，是代替接力棒的布带。选手把它从肩膀斜挎到另一侧腋下。交棒必须在前一名选手到达中继线之后、向前 20 米内完成。提前出发一般使用大会黄白条纹带，第 5、10 区有例外。'],
    ['替补里为什么也会有王牌？','学校先提交 10 名分区人选和 6 名替补。比赛日只能用替补换下原定选手，不能直接互调两个已报名区间。保留强手作替补，就能等到临近比赛再根据队伍状态定棒次。'],
    ['为什么第十名之争也很激烈？','综合前十的学校能获得下一届种子权，免去预选赛。若因提前出发等原因无法按冲线顺序判定名次，且总用时相同，先比较区间第一的次数，再依次比较区间第二、第三等。若全部相同则并列，进入前十者均可获得种子权。关东学生联合队以公开参赛身份出场，只计参考成绩。'],
    ['区间赏就是最先冲线吗？','区间赏给这一个区间净用时最短的正式参赛选手。即使落后出发，追赶过程中也有可能跑出区间最快成绩。转播中的「区間新」指刷新该段赛道纪录。']
  ];
  const cheerGuide=window.createCheerGuide({teams,teamDot,icon,more,esc,intro,notice,norm,guideSource:s=>library.resolve(s)});
  const cheerLink=t=>`<a class="cheer-link" href="#${cheerGuide.route(t)}">${t?'查'+t.short+'应援团在东京和芦之湖的位置':'按学校查 21 队应援位置 · 往路、复路和芦之湖'} ${icon('arrow',18)}</a>`;
  const guidePage=()=>`<div class="wrap guide-page">
    ${intro('观赛指南','RACE GUIDE','2027 年 1 月 2 日至 3 日 · '+zone(),zonePicker())}
    ${firstRace.entrance()}
    <div class="guide-actions">${link(sources.tver,'primary')}${link(sources.ntv,'outline')}<a class="outline" href="./hakone-2027.ics" download>${icon('download',16)} 下载两日赛历</a></div>
    <p class="footnote">日本电视台往路 ${time('06:45')}–${time('14:05')}，复路 ${time('06:45')}–${time('14:18')}。TVer 网络直播面向日本境内观众。${link(sources.watch)}</p>
    <div class="schedules">${schedule(1)}${schedule(2)}</div>
    ${notice(`本页时刻为${zone()}。第 1、6 区为发枪时间，其余区间为领先队伍预计接棒时间，实际进度以赛事转播为准。${link(sources.timings)}`)}
    ${cheerLink()}
    <div class="guide-info"><div>${heading('看懂比赛','FAQ')}
      ${glossary.map(([title,body],i)=>`<details ${i===0?'open':''}><summary>${title}${icon('plus',17)}</summary><p>${body}</p></details>`).join('')}
    </div><div class="onsite">${storyArt.figure(window.HAKONE_FIELD_PHOTOS.crowd)}<h3>去现场加油</h3>
      <p>风祭、小田原、箱根汤本等车站预计拥挤。前往东京终点的观众，请先查大手町临时关闭的出入口。</p>
      <p>留在人行道内，避免将身体或手伸向车道。不要骑车跟跑、使用自拍杆或放飞无人机。起终点及中继所前后 100 米、桥上和路口不得展示校旗或横幅。</p>
      ${more('登山电车与巴士临时时刻','read/hakone-transit')}
      ${link(sources.traffic)}${link(sources.finish)}</div></div>
      ${refs([sources.schedule,sources.regulations,sources.watch,sources.results])}</div>`;
  const placement = rank=>rank||'参考';
  function lastTable(){
    const field = {time:'rank',out:'outRank',back:'backRank'}[state.history];
    const sorted=last.slice().sort((a,b)=>(a[field]||99)-(b[field]||99));
    return `<div class="table-wrap"><table class="last"><thead><tr><th>学校</th>${['综合','往路','复路'].map((title,i)=>`<th><button data-rank="${['time','out','back'][i]}" aria-pressed="${state.history===['time','out','back'][i]}">${title} ${state.history===['time','out','back'][i]?'↑':'↕'}</button></th>`).join('')}<th>次日变化</th></tr></thead>
    <tbody>${sorted.map(r=>{
      const t=teams.find(t=>t.name===r.name);
      const move=r.outRank-r.rank;
      return `<tr><td>${t?`<a href="#${teamPath(t)}">${teamDot(t)}${t.name}</a>`:r.name}</td>${[['time','rank'],['out','outRank'],['back','backRank']].map(([tm,rk])=>`<td class="${state.history===tm?'sorted':''}"><span>${placement(r[rk])}</span>${r[tm]}</td>`).join('')}
        <td class="${move>0?'gain':move<0?'loss':''}">${move?`${move>0?'↑':'↓'} ${Math.abs(move)}`:'—'}</td></tr>`;
    }).join('')}</tbody></table></div>`;
  }
  const historyPage=()=>`<div class="wrap history-page">${intro('历届成绩','RESULTS','按届次查综合排名、分区成绩、赛况与人物。','<a class="primary" href="#archive">百届成绩库 '+icon('arrow',17)+'</a>')}
    <div class="archive-quick">${more('按届次读史料','library/6')}${more('历届选手检索','archive/find')}${more('历届区间赏','read/awards')}${more('沿途计时与两人对比','passage/99/1')}</div>
    ${heading('2026 年 · 第 102 回','2026 RESULTS')}<p class="footnote">点表头按名次排序。时间前为该项名次，复路名次只比较第二天，次日变化比较往路结束与综合名次。</p>
    <div id="last-table">${lastTable()}</div>${refs([{name:'大会官网 · 第 102 回官方赛果',url:window.HAKONE_LAST_SOURCE}])}
    ${photographs.feature()}
    ${heading('近十五届冠军','CHAMPIONS',more('全部 102 届','archive'))}
    <div class="champions">${champions.map(h=>`<article><div><b>${h.year}</b><small>第 ${h.edition} 回</small></div>
    <div><h3>${h.team}<strong>${h.time}</strong></h3><p>${h.summary}</p>
      <div class="history-source">${more('当届回顾','library/6/'+h.edition)}${h.sources.map(s=>link(s)).join('')}</div></div></article>`).join('')}</div>
  </div>`;

  const statsCols=['队伍','5000 米','10000 米','半马','正赛经历','一年级','四年级'];
  const stats=teams.map(t=>{
    const group=runners.filter(r=>r.team===t);
    const averages=['k5','k10','half'].map(f=>{
      const marks=group.filter(r=>r[f]).map(r=>toSeconds(r[f])).sort((a,b)=>a-b).slice(0,10);
      return marks.length<10?null:marks.reduce((s,n)=>s+n,0)/10;
    });
    return {team:t,samples:['k5','k10','half'].map(f=>group.filter(r=>r[f]).length),values:[t.bib,...averages,experienced(group),group.filter(r=>r.year===1).length,group.filter(r=>r.year===4).length]};
  });
  const fmtTime=sec=>{
    if(sec===null)return '—';
    const s=Math.round(sec);
    return (s>=3600?Math.floor(s/3600)+':':'')+pad(Math.floor(s/60)%60)+':'+pad(s%60);
  };
  let statsKey=0, ascending=true;
  const averageTime=value=>{
    if(value===null)return '—';
    const tenths=Math.round(value*10);
    return fmtTime(Math.floor(tenths/10))+'.'+tenths%10;
  };
  function compareTable(){
    const rows=stats.slice().sort((a,b)=>{
      const v=a.values[statsKey],w=b.values[statsKey];
      if(v===null||w===null)return Number(v===null)-Number(w===null);
      return (ascending?v-w:w-v)||a.team.bib-b.team.bib;
    });
    return `<table><thead><tr>${statsCols.map((label,i)=>`<th aria-sort="${statsKey!==i?'none':ascending?'ascending':'descending'}"><button data-stats="${i}">${label} ${statsKey!==i?'↕':ascending?'↑':'↓'}</button></th>`).join('')}</tr></thead><tbody>
      ${rows.map(({team:t,values,samples})=>`<tr><td><a href="#${teamPath(t)}">${teamDot(t)}${t.name}</a></td>${values.slice(1).map((v,i)=>`<td class="${statsKey===i+1?'sorted':''}">${i<3?averageTime(v)+`<small class="sample">${samples[i]} 人有记录</small>`:v+' 人'}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  const comparePage=()=>`<div class="wrap compare">${intro('队伍对比','TEAM STATS','点击表头切换排序，包含区间候选及替补。',teamTabs(2))}
    <div class="duel-link">${more('对比两名选手','duel')}</div>
    ${notice('每队取相应项目最快 10 人的平均时间，按原始均值排序，显示到 0.1 秒。下方人数是 16 人中有该项记录的人数。不同项目入选者可能不同，少于 10 条成绩显示“—”。正赛经历统计近三届有出场记录的人数，含联合队经历。这些指标不等同于实力预测。')}
    <div class="table-wrap" id="stats-table">${compareTable()}</div>${refs([sources.entry,{name:'日本电视台 · 选手与历届表现',url:'https://www.ntv.co.jp/hakone/team/'}])}</div>`;

  function campus(team,runner){
    const items=window.HAKONE_CAMPUS.filter(d=>(!team||d.team===team.id)&&(!runner||d.runners.includes(runner.index+1)));
    if(!items.length)return '';
    return `<section class="campus-section${team?' compact':''}">${heading(team?'跑道之外':'队里的故事','CAMPUS LIFE',team?more('全部故事','inside'):'')}
      <div class="campus-links">${items.map(d=>{
        const t=teams.find(t=>t.id===d.team);
        return `<a href="#read/${d.id}"><span>${teamDot(t)}${esc(t.short)} · ${d.date.slice(5).replace('-',' / ')}</span><b>${esc(d.title)}</b>${icon('right',16)}</a>`;
      }).join('')}</div></section>`;
  }
  const insidePage=slug=>`<div class="wrap">${intro('跑道之外','OFF THE TRACK',`如果不练田径，你会做什么？最想跑哪一区？21 支队伍的 ${voiceCount} 份选手问答，另附可查的个人履历。`,more('查看报名名单','runners'))}
    <nav class="school-brief" aria-label="人物专题">${more('直达 21 队问答','inside/'+teams[0].id)}${more('从高中驿传到大学赛场','library/8')}</nav>
    ${campus()}
    ${heading('队员问答与履历','QUESTIONS')}
    ${notice('问答摘编自《月刊陸上競技》赛前名鉴（各页标注 11 月 20 日，后有增补）。回答是选手当时的设想，分区位置为 12 月 29 日预报名。')}
    <div class="inside-list">${teams.map((t,i)=>`<details data-voices="${t.id}" ${t.id===(slug||teams[0].id)?'open':''} style="--team:${t.color}">
      <summary>${teamDot(t)}${t.name}${icon('plus',17)}</summary>
      <div class="anecdotes">${inside(t).snippets.map(s=>`<div><h3><a href="${runnerLink(profileFor(t,s.name))}">${s.name} ${icon('arrow',16)}</a></h3><p>${s.kind==='履历'?'<b>履历 · </b>':''}${esc(s.story)}</p></div>`).join('')}</div>
      <div class="byline">${link({name:'查看中文名鉴',url:inside(t).url})}${more('队伍档案',teamPath(t))}</div>
    </details>`).join('')}</div></div>`;

  const empty=(title,desc)=>`<div class="empty"><strong>${title}</strong><p>${desc}</p></div>`;

  const gallery=window.HAKONE_GALLERY, flags=window.HAKONE_FLAGS;
  const shotURL=p=>'./assets/gallery/'+p.file;
  const caption=p=>p.caption||`第 102 届五区 · ${p.name}（${p.team}），${p.location}`;
  const credit=p=>`${external({name:'摄影 · '+p.author,url:p.source})} · ${external({name:'CC BY 4.0',url:p.license})}`;
  const coverFiles=new Set(news.map(n=>storyArt.coverPhoto(n)?.file).filter(Boolean));
  const previewIndices=[...new Set([3,5,8,11,...gallery.keys()])].filter(i=>gallery[i]&&!coverFiles.has(gallery[i].file)).slice(0,4);
  const galleryPreview=(inline=false,indices=previewIndices)=>`<section class="gallery-preview ${inline?'':'wrap'}">
    ${heading('五区实拍','PHOTO STORY',more('21 人影集','gallery'))}
    <div class="preview-grid">${indices.map(i=>shotCard(gallery[i],i)).join('')}</div>
    <p class="footnote">第 102 回 · 2026 年 1 月 2 日，宫之下。摄影 · ${esc(gallery[indices[0]].author)} · ${external({name:'CC BY 4.0',url:gallery[indices[0]].license})} · 点图查看各张原作和署名。</p>
  </section>`;
  const shotCard=(p,i)=>`<button class="shot" data-photo="${i}">
    <img src="${shotURL(p)}" loading="lazy" alt="${caption(p)}">
    <span><b lang="ja">${p.name}</b><small>${p.team}</small><strong>${p.time}</strong></span>
  </button>`;
  const photoLink=r=>{
    const i=gallery.findIndex(p=>p.team===r.team.name&&norm(p.name)===norm(r.name));
    return i<0?'':`<button class="outline" data-photo="${i}">上届五区实拍 ${icon('arrow',15)}</button>`;
  };
  const photographs=window.createPhotographs({more,intro,icon,esc,external});
  function galleryPage(slug,focus){
    if(['99','field'].includes(slug))return photographs.page(slug,focus);
    return `<div class="wrap">${intro('五区实拍','PHOTO STORY','2026 年 1 月 2 日，第 102 届箱根驿传 · 宫之下，富士屋酒店前。',more('本届五区','course/5'))}
      ${photographs.switcher('')}
      <figure class="flags"><img src="${shotURL(flags)}" alt="${flags.caption}"><figcaption>${flags.caption} · ${credit(flags)}</figcaption></figure>
      <p class="prose">同一处弯道，21 位爬山手。从小田原向芦之湖进发的路上，摄影师武田信徳拍下了每一队经过宫之下的瞬间。</p>
      <p class="footnote">按上届五区用时排序，关东学生联合队列末尾，仅计参考成绩。下方缩略图经裁切展示，点开可查看完整画面、成绩和原图来源。全部照片按 ${external({url:flags.license,name:'CC BY 4.0'})} 授权使用。</p>
      <div class="gallery-grid">${gallery.map(shotCard).join('')}</div>
      ${refs([{name:'大会官网 · 第 102 回五区成绩',url:'https://www.hakone-ekiden.jp/record/tournament-section.php?section=5&tn=106'},{name:'Wikimedia Commons · 2026 Hakone Ekiden',url:'https://commons.wikimedia.org/wiki/Category:2026_Hakone_Ekiden'}])}
      </div>`;
  }
  const viewer=$('#viewer');
  function viewPhoto(i){
    i=(i+gallery.length)%gallery.length;
    const p=gallery[i];
    const r=runners.find(r=>r.team.name===p.team&&norm(r.name)===norm(p.name));
    viewer.dataset.index=i;
    viewer.innerHTML=`<div class="viewbar"><span>第 102 回 · 五区　${pad(i+1)} / 21</span><button class="icon-btn" data-action="close" aria-label="关闭照片">${icon('close')}</button></div>
      <img src="${shotURL(p)}" alt="${caption(p)}">
      <div class="viewbar"><button data-photo="${i-1}" aria-label="上一张">${icon('left',22)}</button>
      <div><b lang="ja">${p.name}</b>${p.rank?' · '+p.team:'<br>明治学院大学<br>关东学生联合队'}<br>${p.rank?'区间第 '+p.rank+' 名':'参考成绩'}　${p.time}
      ${r?`<br><a href="${runnerLink(r)}">查看本届档案 ${icon('arrow',15)}</a>`:''}</div>
      <button data-photo="${i+1}" aria-label="下一张">${icon('right',22)}</button></div>
      <div class="photo-credit">${credit(p)} · 缩放展示</div>`;
    if(!viewer.open)viewer.showModal();
    $('button',viewer).focus({preventScroll:true});
  }
  function changeRosterPage(page){
    state.rosterPage=+page;
    $('#results').innerHTML=runnerRows();
    $('#results').scrollIntoView({block:'start'});
  }

  function savedPage(){
    const reports=news.filter(n=>saved.has(articlePath(n)));
    const readings=[...saved].filter(x=>x.startsWith('read/')).map(path=>{
      const [,id,school]=path.split('/');
      const doc=library.docs.get(id);
      if(!doc)return '';
      const t=teams.find(t=>t.id===school);
      const url='read/'+doc.id+(t?'/'+t.id:'');
      return `<div><a href="#${url}">${t?t.name+' · ':''}${esc(doc.title)} ${icon('right',15)}</a>${saveBtn(url)}</div>`;
    }).join('');
    const squads=teams.filter(t=>saved.has(teamPath(t)));
    const athletes=runners.filter(r=>saved.has(runnerPath(r)));
    return `<div class="wrap saved-page">${intro('我的收藏','BOOKMARKS','保存在当前浏览器中。')}
      ${squads.length?heading('队伍','TEAMS')+`<div class="team-grid">${squads.map(teamCard).join('')}</div>`:''}
      ${athletes.length?heading('选手','ATHLETES')+rosterTable(athletes):''}
      ${readings?heading('中文资料','LIBRARY')+'<div class="reading-shelf">'+readings+'</div>':''}
      ${reports.length?heading('资讯','NEWS')+reports.map((n,i)=>articleCard(n,i,true)).join(''):''}
      ${!reports.length&&!squads.length&&!athletes.length&&!readings?empty('还没有收藏','在资讯、中文资料、队伍或选手页面点击书签图标，就能把内容保存在这里。')+'<a href="#news" class="primary">浏览资讯 '+icon('arrow',16)+'</a>':''}</div>`;
  }
  const meetUI=window.createMeet({teams,season,esc,norm,icon,more,empty,pad,profileFor,runnerLink,teamPath,teamDot,pace,individualResults});
  const archiveUI=window.createRecords({teams,course,champions,icon,more,link,external,heading,intro,notice,empty,esc,norm,teamDot,runnerId,runners,runnerLink,pace,
    chronicle:(ed,leg)=>library.memory.moreFor(library.list,ed,leg),picture:key=>library.memory.picture(key),
    related:(term,rows)=>library.memory.related(library.list,term,rows)});
  const library=window.createLibrary({rosterMedia,icon,intro,saveBtn,external,esc,more,notice,empty,norm,course,teams,runners,runnerLink,runnerId,news,season,archiveUI,rosterTable,inside,photoSource,sources,entryNote,teamDot,edition});
  const passage=window.createPassage({archiveUI,esc,intro,more,notice,external,watchTables});
  const finder=$('#finder'), main=$('#content');
  let current='home', prev='', toastId;
  const validNum=(s,max)=>Number.isInteger(+s)&&+s>0&&+s<=max?+s:0;
  // 只有表格真的超出容器时才在小屏显示滑动提示。
  const tableObserver=new ResizeObserver(entries=>{
    for(const {target} of entries){
      const box=target.parentElement;
      box?.classList.toggle('wide-table',target.scrollWidth>box.clientWidth+1);
    }
  });
  function watchTables(){
    tableObserver.disconnect();
    $$('.table-wrap > table:not(.roster)').forEach(w=>tableObserver.observe(w));
  }
  function render(restore=false){
    let [page='home',slug,num]=location.hash.slice(1).split('/');
    page=page||'home';
    current=page;
    const team=teams.find(t=>t.id===slug);
    const story=news.find(n=>n.id===slug);
    const leg=validNum(slug,10)||1;
    const runner=runners.find(r=>r.team===team&&r.index===validNum(num,16)-1);
    if(page==='news')state.newsCat=validNum(slug,cats.length-1);
    const views={home:homePage,news:newsPage,article:()=>story&&storyPage(story),teams:teamsPage,team:()=>team&&teamPage(team),runner:()=>runner&&runnerPage(runner),runners:runnersPage,compare:comparePage,
      history:historyPage,library:()=>library.view(slug,num),read:()=>library.read(slug,num),archive:()=>archiveUI.view(slug,num),passage:()=>passage.view(slug,num),guide:()=>slug==='start'?firstRace.view():slug==='cheer'?cheerGuide.page(num):guidePage(),course:()=>coursePage(course[leg-1]),saved:savedPage,gallery:()=>galleryPage(slug,num),season:()=>seasonPage(slug,num),inside:()=>insidePage(slug),duel:()=>duelPage(slug,num)};
    const active=({article:'news',team:'teams',runner:'teams',runners:'teams',compare:'teams',season:'teams',gallery:'history',archive:'history',passage:'history',library:'library',read:'library',inside:'teams',duel:'teams'})[page]||page;
    const title=({article:story?.title,team:team?.name,runner:runner?.name,read:library.docs.get(slug)?.title,passage:'沿途计时 · 第 '+Number(slug||99)+' 回 '+Number((num||'1').split('-')[0])+' 区',library:library.title(slug),archive:slug==='find'?'历届选手检索':/^\d+$/.test(slug)?'第 '+slug+' 回'+(/^\d+$/.test(num)?' · '+num+' 区':'')+'成绩':'百届成绩库',compare:'队伍对比',season:'本季战绩',gallery:slug==='99'?'第 99 回首尾两棒':slug==='field'?'沿路看箱根':'五区实拍',course:`${leg} 区 · ${course[leg-1].title}`})[page]||pages[page];
    document.title=page==='home'?'箱根驿传 2027｜第103回赛事专题':(title||'内容未找到')+'｜箱根驿传 2027';
    if(page==='library'&&slug==='6'){
      const [ed,l]=String(num||'').split('-').map(Number);
      const number=ed>0&&ed<=102&&Number.isInteger(ed)?'第 '+ed+' 回':'';
      const leg=l>=1&&l<=10&&Number.isInteger(l)?(number?'':'历届')+'一二三四五六七八九十'[l-1]+'区':'';
      document.title=['史料回顾',library.memory.pick(num)?.title,number,leg].filter(Boolean).join(' · ')+'｜箱根驿传 2027';
    }
    if(page==='guide'&&slug==='start')document.title=firstRace.title+'｜箱根驿传 2027';
    if(page==='guide'&&slug==='cheer')document.title=(teams.find(t=>t.id===num)?.name||'21 队')+'应援团位置｜箱根驿传 2027';
      if(page==='archive'&&slug==='school')document.title=(archiveUI.schools.label(num)||'校队')+'历届成绩｜箱根驿传 2027';
    if(page==='duel')document.title=pairFor(slug,num).map(r=>r.name).join(' vs ')+'｜箱根驿传 2027';
    closeUI();
    const savedY=window.scrollY;
    main.innerHTML=(Object.hasOwn(views,page)&&views[page]())||`<div class="wrap">${empty('没有找到这页','可从首页重新浏览。')}<a class="primary" href="#home">回到首页</a></div>`;
    if(page==='guide'&&slug==='start')firstRace.bind(main);
    rosterMedia.mount(main);
    $$('#navigation a,.saves-link').forEach(a=>a.hash==='#'+active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    updateClock();
    watchTables();
    if(restore) window.scrollTo(0,savedY);
    else {
      main.focus({preventScroll:true});
      const group=page==='read'&&slug==='entry'&&$$('details[data-school]').find(row=>row.dataset.school===num);
      if(group){
        group.open=true;group.scrollIntoView({block:'start'});
       }else if(page==='read'&&slug?.startsWith('voices-')&&validNum(num,16)){
        const entry=$$('[data-voice]').find(el=>el.dataset.voice===num);
        if(entry){entry.classList.add('is-selected');entry.scrollIntoView({block:'center'});}
       }else if(page==='gallery'&&num&&$$('[data-gallery-key]').some(el=>el.dataset.galleryKey===num)){
        $$('[data-gallery-key]').find(el=>el.dataset.galleryKey===num).scrollIntoView({block:'start'});
       }else if(page==='inside'&&team){
        $('.inside-list details[open]')?.scrollIntoView({block:'start'});
      }else if(page==='library'&&slug==='6'&&num&&matchMedia('(max-width:830px), (max-height:640px)').matches){
        const focus=library.memory.pick(num)?$('.memory-collection'):$('.library-tools');
        if(focus)focus.scrollIntoView({block:'start'});else window.scrollTo(0,0);
      }else if(page==='guide'&&slug==='faq'&&validNum(num,glossary.length)){
        const detail=$$('details')[num-1];detail.open=true;detail.scrollIntoView({block:'center'});
      }else if(page==='season'&&slug==='ageo'&&validNum(num,ageo.rows.length)){
        $(`[data-ageo-rank="${+num}"]`)?.scrollIntoView({block:'center'});
      }else if(page==='season'&&num&&$('.season-list details[open]')){
        $('.season-list details[open]').scrollIntoView({block:'start'});
      }else if(page==='guide'&&validNum(slug,2))$('#day'+slug).scrollIntoView({block:'start'});
      else if(page==='course'&&num==='fastest')$('#course-leaders')?.scrollIntoView({block:'start'});
      else if(page==='course'&&prev==='course')$('.mini-course').scrollIntoView({block:'start'});
      else window.scrollTo(0,0);
    }
    prev=page;
    $('.saves-link i').hidden=!saved.size;
  }
  function search(q){
    const term=norm(q);
    const hits=$('.hits',finder);
    if(!term){
      hits.innerHTML=`<b>常用搜索</b><div class="popular">${['青山学院','早稻田','工藤慎作','二区','五区','种子','换人','转播'].map(k=>`<button data-q="${k}">${k}</button>`).join('')}</div>`;return;
    }
    const found=[],seen=new Set();
    const add=(route,type,title)=>{
      if(seen.has(route))return;
      seen.add(route);
      found.push(`<a href="#${route}"><small>${type}</small><span>${title}</span>${icon('right',16)}</a>`);
    };
    const h=library.memory.parseQuery(term),editionHit=window.HAKONE_ARCHIVE.find(a=>a.edition===h.ed);
    const nitta=library.docs.get('nitta-break');
    if(h.q==='新田飒'&&nitta&&library.memory.matches(nitta,term))add('read/'+nitta.id,'第 99 回',nitta.title);
    if(!h.q&&editionHit){
      const label=editionHit.year+' 年 · 第 '+h.ed+' 回'+(h.leg?' · '+h.leg+' 区':'');
      add(library.memory.route(h.ed,h.leg||0),'回顾',label+'比赛故事');
      add('archive/'+h.ed+(h.leg?'/'+h.leg:''),'成绩',label+'全队成绩');
    }
    if(editionHit&&h.q)library.list.filter(d=>d.category===6&&library.memory.matches(d,term)).forEach(d=>add('read/'+d.id,'第 '+[...(d.alsoCovers||[]),d.edition].join('、')+' 回',d.title));
    const storyID=/天气|气象|预报|气温|风向|降雨|降雪/.test(term)?'race-weather':/换人|换将|替换/.test(term)?'last-changes':'';
    const match=storyID&&news.find(n=>n.id===storyID);
    if(match)add(articlePath(match),match.category,match.title);
    if(/交通管制|封路|管制|禁行/.test(term))add('read/traffic','观赛','交通管制、站口关闭和现场助威');
    if(/巴士|登山电车|公交|箱根汤本|临时列车|特急券|箱根町港|交通/.test(term))add('read/hakone-transit','观赛','登山电车与巴士 · 1 月 2 日、3 日调整');
    if(term==='交通')add('read/traffic','观赛','交通管制、站口关闭和现场助威');
    if(/区间榜|最快五|近十届|近10届|区间纪录|区间记录|历史最快/.test(term))add('read/decade-leaders','成绩','近十届十区最快五次与分校成绩');
    if(/八卦|趣闻|场外|问答|跑道之外/.test(term))add('inside','人物',`跑道之外 · ${voiceCount} 则问答`);
    if(/转播|直播|赛程|电视|几点|观看|开跑|播出|tver|日程|时间表/.test(term))add('guide','指南','开跑时间、直播入口与观赛日程');
    if(/选手|名单|报名|替补|个人成绩|pb/.test(term))add('runners','查询','全体报名选手及个人成绩');
    if(/上尾|半马|半程|分段/.test(term))add('season/ageo','战绩','上尾城市半马 · 394 人分段与成绩');
    teams.filter(t=>matchTeam(t,term)).forEach(t=>add(teamPath(t),'队伍',t.name));
    if(/队伍|大学|对比/.test(term))add('compare','数据','各校成绩与人员对比');
    if(/对比|比较|交手|对决|选手|pb/.test(term))add('duel','数据','选手对比 · 近三届箱根与个人最好成绩');
    if(/校史|历年|往届|校队|学校/.test(term))add('archive/school','检索','按校名查历届战绩');
    if(term.length>=2)archiveUI.schools.schools.filter(s=>s.key.includes(term)).forEach(s=>add(archiveUI.schools.route(s.name),'校史',s.name+' · '+s.rows.length+' 届成绩'));
    course.filter(c=>norm(`${c.leg}区${['一','二','三','四','五','六','七','八','九','十'][c.leg-1]}区${c.title}${c.from}${c.to}`).includes(term)).forEach(c=>add('course/'+c.leg,`${c.leg} 区`,c.title+' · '+c.from+' → '+c.to));
    runners.filter(r=>matchRunner(r,term)).forEach(r=>add(runnerPath(r),'选手',r.name+' · '+r.team.short+' · '+legName(r)));
    const normalizedSection=s=>s.replace(/(10|[1-9])区/g,(_,n)=>'一二三四五六七八九十'[+n-1]+'区');
    news.filter(n=>normalizedSection(norm([n.title,n.category,n.summary,...n.body].join(''))).includes(normalizedSection(term))).forEach(n=>add(articlePath(n),n.category,n.title));
    glossary.forEach(([k,s],i)=>{if(norm(k+s+(i===4?'赛前换人':'' )).includes(term))add('guide/faq/'+(i+1),'指南',k)});
    window.HAKONE_SEASON.filter(e=>norm(e.name+'本季战绩前哨赛').includes(term)).forEach(e=>add('season/'+e.id,'战绩',e.name));
    if(/影集|照片|实拍|摄影|五区|5区/.test(term))add('gallery','影集','上届五区实拍');
    if(/入门|是什么|新手|小白|初次|第一次看|怎么玩|怎么看|襷|规则|接力带|赛制|赛事介绍|怎么跑|驿传什么意思|^箱根驿传$/.test(term))add('guide/start','入门',firstRace.title);
    if(/应援|助威|加油|啦啦队|地标|现场/.test(term))add('guide/cheer','指南','按学校找 21 队应援团位置');
    if(/影集|照片|实拍|摄影|应援|啦啦队/.test(term))add('gallery/99','影集','第 99 回 · 首尾两棒与场边应援');
    if(/影集|照片|实拍|摄影|沿线|沿路/.test(term))add('gallery/field','影集','沿路看箱根 · 从大手町到芦之湖');
    if(/沿途计时|分段|中途计时|中间计时|蒲田|新田颯|新田飒|新年萨|新田萨/.test(term))add('passage/99/1','计时','第 99 回一区 · 新田颯和富田峻平从蒲田到鹤见的用时');
    for(const p of window.HAKONE_READING_PATHS)if(norm(p.title).includes(term)||norm(p.lead).includes(term))add('library/6/picks-'+p.key,'选读',p.title+' · '+p.ids.length+' 篇');
    if(/历届|史料|历史|名场面|复盘|回顾|故事/.test(term))add('library/6','回顾','史料回顾 · 分届次和区间');
    if(/历届|冠军|历史|百届|历年|成绩库|校史/.test(term))add('archive','历届','百届成绩库 · 102 届全队成绩');
    for(const a of window.HAKONE_ARCHIVE){
      if([String(a.year),String(a.edition),a.year+'年',a.edition+'届',a.edition+'回','第'+a.edition+'届','第'+a.edition+'回'].includes(term)){
        if(library.memory.links(library.list,a.edition).length)add('library/6/'+a.edition,'回顾',a.year+' 年 · 第 '+a.edition+' 回比赛故事');
        add('archive/'+a.edition,'成绩',a.year+' 年 · 第 '+a.edition+' 回全队成绩');
      }
    }
    if(/历届|冠军|历史|上届|2026/.test(term))add('history','成绩','第 102 回往返成绩和近 15 届冠军');
    if(/原文|资料|中文|翻译|条款|规程|公告|资料库|影像|视频/.test(term))add('library','来源','中文资料库 · 规程、采访与影像导看');
    library.list.filter(d=>library.memory.matches(d,term)).forEach(d=>add('read/'+d.id,d.category===6&&d.edition?'第 '+d.edition+' 回':'资料',d.title));
    if(/历届选手|历届跑者|往届选手/.test(term))add('archive/find','检索','历届选手分区成绩');
    if(term.length>1&&!/[0-9]/.test(term)){
      const past=archiveUI.find(term,5);
      if(past.length)add(archiveUI.athleteURL(term),'分棒','历届成绩 · '+esc(past[0].name)+(past.length>1?' 等匹配记录':''));
    }
    for(const t of teams)for(const s of inside(t).snippets){
      if(norm(s.story).includes(term))add(runnerPath(profileFor(t,s.name)),'问答',s.name+' · '+s.story);
    }
    hits.innerHTML=found.length?`<b>找到 ${found.length} 项</b>${found.join('')}`:empty('没有匹配的结果','可以试试学校简称、日文姓名或区间名。');
    hits.scrollTop=0;
  }
  function showSearch(){
    if(finder.open)return;
    closeUI();
    const field=$('input',finder);
    field.value='';search('');
    finder.showModal();field.focus();
  }
  function setMenu(open){
    $('.mast').classList.toggle('open',open);
    $('.menu').setAttribute('aria-expanded',String(open));
    $('.menu').setAttribute('aria-label',open?'收起导航':'展开导航');
    $('.menu').innerHTML=icon(open?'close':'menu');
  }
  function closeUI(){if(finder.open)finder.close();if(viewer.open)viewer.close();setMenu(false)}
  function toast(text){
    const bar=$('#toast');
    bar.textContent=text;bar.classList.add('show');
    clearTimeout(toastId);toastId=setTimeout(()=>bar.classList.remove('show'),2300);
  }
  function save(id){
    saved.has(id)?saved.delete(id):saved.add(id);
    const ok=write(key,[...saved].join(','));
    if(current==='saved')render(true);
    else {
      $$('[data-save]').filter(b=>b.dataset.save===id).forEach(b=>{
        const oldFocus=document.activeElement===b, wrap=b.parentElement;
        b.outerHTML=saveBtn(id,b.classList.contains('with-label'));
        if(oldFocus)$('[data-save]',wrap)?.focus({preventScroll:true});
      });
      $('.saves-link i').hidden=!saved.size;
    }
    toast(!ok?'浏览器未允许存储，仅本次访问生效':saved.has(id)?'已加入我的收藏':'已取消收藏');
  }
  const reading=window.createReadingState({meetUI,watchTables,$,$$});
  document.addEventListener('click',async e=>{
    const target=e.target.closest('a,button');
    if(!e.target.closest('.mast')&&$('.mast').classList.contains('open'))setMenu(false);
    if(e.target===finder){const rect=finder.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) finder.close()}
    if(!target)return;
    if(target.tagName==='A'){
      if(target.matches('.skip')){e.preventDefault();main.focus();return}
      if(target.getAttribute('href').startsWith('#')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
        closeUI();
        e.preventDefault();
        if(target.hash!==location.hash){
          history.replaceState(reading.capture(),'');
          history.pushState(null,'',target.hash);
        }
        render();
      }
      return;
    }
    const d=target.dataset;
      if(d.action==='forecast-sort'){
        const head=target.closest('th'),table=target.closest('table'),body=table.tBodies[0];
        for(const h of table.tHead.rows[0].cells)h.removeAttribute('aria-sort');
        head.setAttribute('aria-sort','ascending');
        const rank=row=>Number(row.cells[head.cellIndex].dataset.place)||11;
        body.append(...Array.from(body.rows).sort((a,b)=>rank(a)-rank(b)));
        return;
      }
      if(d.action==='scene-view'){
        const wide=target.classList.toggle('scene-wide');
        const label=wide?'看'+target.closest('figure').dataset.person+'特写':'查看起跑全景';
        target.setAttribute('aria-label',label);
        target.querySelector('span').textContent=label;
        return;
      }
    if(d.action==='leader-reset'){
      const field=$('#leader-school');
      field.value='';library.stats.filter(field);
      $('#course-leaders').scrollIntoView({block:'start'});field.focus({preventScroll:true});
    }
    if(d.raceOrder)watchTables();
    if(d.stats!==undefined){
      const key=+d.stats;
      ascending=statsKey===key?!ascending:key<4;
      statsKey=key;
      $('#stats-table').innerHTML=compareTable();
      watchTables();
      $(`[data-stats="${key}"]`).focus({preventScroll:true});
      return;
    }
    if(d.photo!==undefined){viewPhoto(+d.photo);return}
    if(d.page){changeRosterPage(d.page);return}
    if(d.save){save(d.save);return}
    if(d.q){const input=$('input',finder);input.value=d.q;search(d.q);input.focus();return}
    if(d.cat!==undefined){
      if(current==='home'){
        state.homeCat=+d.cat;
        const y=$('.news-feed .tabs').scrollLeft;
        $('.news-feed').innerHTML=newsSection(true);
        $('.news-feed .tabs').scrollLeft=y;
        $(`[data-cat="${d.cat}"]`).focus({preventScroll:true});
      }else{
        state.newsCat=+d.cat;
        history.replaceState(history.state,'','#news/'+d.cat);
        $('.news-feed').innerHTML=newsSection(false);
        $(`[data-cat="${d.cat}"]`).focus({preventScroll:true});
      }
    }
    if(d.teamcat!==undefined){state.teamCat=+d.teamcat;render(true)}
    if(d.zone||d.action==='zone'){state.zone=d.zone||(state.zone==='jp'?'cn':'jp');write('hakone-zone',state.zone);render(true)}
    if(d.rank){state.history=d.rank;$('#last-table').innerHTML=lastTable();watchTables()}
    switch(d.action){
      case 'menu':setMenu(!$('.mast').classList.contains('open'));break;
      case 'search':showSearch();break;
      case 'close':closeUI();break;
      case 'reset':Object.assign(state,{query:'',rosterLeg:'all',rosterTeam:'all',rosterYear:'all',rosterOrder:'team',rosterPage:1});render(true);break;
      case 'top':window.scrollTo(0,0);break;
      case 'flip':{
        const pair=pairFor(...location.hash.slice(1).split('/').slice(1));
        history.replaceState(history.state,'','#'+pairPath(pair.reverse()));
        render(true);
        $('[data-action="flip"]').focus({preventScroll:true});
        break;
      }
      case 'share':
        try{await navigator.clipboard.writeText(location.href);toast('链接已复制')}
        catch{window.prompt('复制此链接',location.href)}
        break;
    }
  });
  document.addEventListener('input',e=>{
    if(e.target.id==='distance')inspectAltitude(e.target);
    if(e.target=== $('input',finder))search(e.target.value);
    if(e.target.id==='athlete-q'){state.query=e.target.value;state.rosterPage=1;$('#results').innerHTML=runnerRows()}
  });
  document.addEventListener('change',e=>{
    if(e.target.matches('#passage-year,#passage-leg'))history.replaceState(reading.capture(),'');
  },true);
  document.addEventListener('change',e=>{
    if(e.target.matches('[data-pick]'))changePair(e.target);
    if(e.target.id==='leader-school')library.stats.filter(e.target);
    if(current==='runners'&&e.target.matches('.filters select')&&['rosterTeam','rosterLeg','rosterYear','rosterOrder'].includes(e.target.name)){
      state[e.target.name]=e.target.value;
      state.rosterPage=1;
      $('#results').innerHTML=runnerRows();
    }
    if(e.target.matches('[data-jump]'))changeRosterPage(e.target.value);
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')closeUI();
    if(viewer.open&&['ArrowLeft','ArrowRight'].includes(e.key))viewPhoto(+viewer.dataset.index+(e.key==='ArrowLeft'?-1:1));
    if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.matches('input,textarea,select')){e.preventDefault();showSearch()}
    if(e.key==='Enter'&&e.target===$('input',finder))$('.hits a')?.click();
  });
  history.scrollRestoration='manual';
  window.addEventListener('popstate',e=>{
    render();
    reading.restore(e.state);
  });
  window.addEventListener('storage',e=>{
    if(e.key===key){saved.clear();read(key,'').split(',').filter(Boolean).forEach(id=>saved.add(id));render(true)}
  });
  render();
  setInterval(updateClock,1000);

})();
