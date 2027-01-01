/* 入门页与赛道页共用距离和地名。图只表示正反两个方向，不作为地理或海拔地图。 */
window.createFirstRace=({course,more,icon,esc,external})=>{
  const km=xs=>xs.reduce((s,x)=>s+Math.round(x.km*10),0)/10;
  const dayLegs=[course.slice(0,5),course.slice(5)];
  const title='箱根驿传是什么？';
  function entrance(home=false){
    return `<a href="#guide/start" class="first-in${home?' first-in-home':''}">
      <span class="first-knot" aria-hidden="true"><svg viewBox="0 0 50 42" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M4 33 26 8Q35 0 42 7Q49 15 41 22L30 34Q22 42 15 34L10 28"/><path d="M8 14 30 34M3 20l11 10" stroke="#FEAA87"/></svg></span>
      <strong><span>第一次看？</span>${title}</strong>
      <span class="first-sub">从一条接力带读懂两天、十棒、${km(course)} 公里</span>
      ${icon('arrow',22)}</a>`;
  }
  const watch=[
    '发令后所有队同时出发。先看有没有人愿意离开大队，再看谁肯跟。',
    '全程最长的两棒之一。各校常把主力放在这里，转播里常说的“花之二区”就是这一段。',
    '经过湘南海岸。看前一棒拉开的队伍，是在海风里重新聚在一起，还是越离越远。',
    '小田原是上山前的最后一次交接。记下第一名和第二名相隔多少秒。',
    '从小田原爬上箱根山，越过最高点还要下坡。到芦之湖，往路冠军揭晓。',
    '从芦之湖出发后先爬再下。留意早上同时出发的几支队，它们的累计时间可能不同。',
    '下山的人交出接力带。把小田原的差距记下来，到平塚再看谁追回了时间。',
    '跑过海边，后段还有游行寺坡。关注跑得最快的学校，也别错过第十名附近的拉锯。',
    '与二区同为 23.1 公里。靠近鹤见时，转播常会给出离提前出发还剩多久。',
    '末棒经过日本桥回到大手町。先看冠军，再把目光移到第十名和第十一名之间。'
  ];
  function courseDay(d){
    const xs=dayLegs[d],stops=[xs[0].from,...xs.map(t=>t.to)];
    const map=`<div class="first-trace" aria-hidden="true">
      <svg viewBox="0 0 600 90" preserveAspectRatio="none">
        <g transform="${d?'translate(600 0) scale(-1 1)':''}">
          <path d="M0 62H66L119 51L186 61L260 51L333 65L390 54L427 58L508 10L534 25L557 4L600 39V90H0Z" fill="#cae0d8"/>
          <path d="M0 77V43H22V34H35V58H41V17H55V56H65V39H79V67H104V77M372 73L460 54L510 30L550 51L592 33L600 36V90H372" fill="#99beb8"/>
          <path d="M0 74Q65 63 139 74T306 73T471 75T600 71V90H0Z" fill="#80b0b4"/>
        </g>
        <path d="M50 62H551" stroke="#12283b" stroke-width="3" fill="none"/>
        ${stops.map((_,i)=>`<circle cx="${50+100*i}" cy="62" r="${!i||i===5?10:7}" fill="${i===5?'#ce321f':'#fff'}" stroke="${i===5?'#ce321f':'#12283b'}" stroke-width="3"/>`).join('')}
        ${xs.map((_,i)=>`<path d="M${95+100*i} 55l9 7-9 7" fill="none" stroke="#12283b" stroke-width="3"/>`).join('')}
      </svg>
      <div>${stops.map(s=>`<span>${s}</span>`).join('')}</div></div>`;
    return `<section class="first-route" aria-label="${d?'复路':'往路'}赛道">
      <div class="first-route-title"><h3>1 月 ${d+2} 日 · ${d?'复路':'往路'}</h3><b>${km(xs)} km</b></div>
      ${map}<div class="first-legs">${xs.map(x=>`<a href="#course/${x.leg}"><b>${x.leg} 区</b><span>${x.from} → ${x.to}</span><strong>${x.km.toFixed(1)} km</strong><small>${watch[x.leg-1]}</small>${icon('right',16)}</a>`).join('')}</div></section>`;
  }
  const jump=(href,text)=>`<a href="#${href}">${esc(text)}</a>`;
  function scoring(gap){
    const waiting=Math.min(gap,10),carry=gap-waiting;
    return `<div class="first-clocks"><div>次日出发时间差<b>${waiting} 分钟</b></div><div>另外计入总成绩<b>${carry} 分钟</b></div></div>
      <p>${carry?`队伍比往路冠军晚 ${waiting} 分钟出发。假设它在东京比往路冠军晚 1 分钟冲线，两天合计就落后 ${carry+1} 分钟。`:`队伍按实际差距出发。假设它在东京比往路冠军晚 1 分钟冲线，两天合计就落后 1 分钟。`}</p>`;
  }
  function view(){
    const start=window.HAKONE_RETRO_PHOTOS['c1-mogi'];
    return `<div class="wrap first-guide">
      <div class="crumb"><a href="#home">${icon('left',16)}首页</a><span>/</span><a href="#guide">观赛指南</a></div>
      <header><span class="label">第一次看　/　HAKONE EKIDEN</span>
        <h1>${title}</h1>
        <p>每年新年，日本关东地区各高校的男子长跑选手用两天跑一场公路接力赛。第一天从东京跑到箱根，第二天再跑回来。每队派 <b>10 名跑者</b>，一人跑一段，合起来 <b>${km(course)} 公里</b>。十个人用时相加，最短的学校赢得综合冠军。</p>
      </header>
      <div class="first-when"><div><strong>2027 年 1 月 2 日、3 日</strong>
       <span>两天都是北京时间 07:00、日本时间 08:00 起跑</span></div>${more('看转播和时间表','guide')}</div>

      <section class="first-chapter first-opening"><div>
        <h2>肩膀上那条布带，就是接力棒</h2>
        <p>“驿传”是日语「駅伝」的中文写法，指分段进行的长距离接力赛。箱根是东京西南方向的山间小镇。比赛全名叫“东京箱根间往复大学驿传竞走”。</p>
        <p>每一棒叫一个“区”，交接处叫“中继所”。跑者把代表队伍的接力带从肩上摘下，递给下一名队友。这条带子日语写作「襷」，读作 <i>tasuki</i>。</p>
        <p>有时队友还没赶到，等候的人就被裁判放行了。比赛使用公共道路，各站设有时限。即使队伍还能继续比赛，从起点一路传来的那条带子也可能在这里中断。</p>
        ${more('哪几个中继所只等十分钟？','guide/faq/3')}
      </div>
      <figure class="first-belt"><svg viewBox="0 0 240 226" role="img" aria-label="接力带从一侧肩膀斜挎到另一侧腋下，跑者的号码布标出队伍和区间">
        <path fill="#efe7d4" d="M0 0h240v226H0z"/><circle fill="#f7f4e9" cx="120" cy="110" r="96"/>
        <path fill="#173b54" d="M52 207V105Q79 87 67 32L95 22Q120 78 145 22L173 32Q161 87 188 105V207Z"/>
        <path d="M94 23Q120 83 146 23M69 32Q80 93 52 105M171 32Q160 93 188 105" fill="none" stroke="#83bcb5" stroke-width="5"/>
        <path d="M72 28L187 122" stroke="#9b2b22" stroke-width="26"/><path d="M72 25L187 119" stroke="#dc472b" stroke-width="22"/>
        <text transform="translate(96 51) rotate(39)" fill="white" font-size="12" font-weight="800" letter-spacing="2">接 力 带</text>
        <rect x="79" y="119" width="82" height="62" rx="3" fill="#fffdf5"/><path stroke="#d94728" stroke-width="10" d="M79 124h82"/>
        <text x="120" y="168" font-size="36" font-family="Condensed,sans-serif" fill="#13283b" text-anchor="middle">21-1</text>
      </svg><figcaption>示意图。以第 99 回的 21-1 为例，21 是队号，1 是第一区。</figcaption></figure></section>

      <section class="first-chapter">
        <h2>十棒怎么跑？</h2>
        <p>去程叫“往路”，终点在箱根的芦之湖。回程叫“复路”，由另外五个人接着跑回东京大手町。点任一棒可以看海拔、纪录和本届选手。</p>
        <div class="first-days">${courseDay(0)}${courseDay(1)}</div>
        <p class="first-note">示意图按跑动方向从左向右排列，站点间距和山形不按比例。往路与复路分别评出冠军，两天相加再决定综合名次。</p>
      </section>

      <section class="first-chapter">
        <h2>为什么第三个交棒，榜上却没有他？</h2>
        <p>第 99 回一区，新田飒跑了 1:02:59，第三个把带子交出去。正式第三名却是晚他一秒到达的松永伶。答案藏在新田的两件装备上。背心写着他的学校“育英”，号码布上却是“関東学生連合”。</p>
        <p>第 103 回有 20 所学校和一支联合队。上届综合前十的学校有“种子权”，可以直接参加。另十校通过预选赛晋级。没能整队出线的学校也有跑得很快的选手，符合条件的可以组成联合队，每校最多一人。和新田那届一样，这届联合队的成绩只作参考。</p>
        <p>所以转播里有三件事值得分开看。谁最先来到眼前，谁把自己这一棒跑得最快，哪所学校十棒总用时最短。单棒最快的正式参赛者拿“区间赏”，哪怕他接棒时还在后排。</p>
        <div class="first-more">${more('看新田的正面照片与突围过程','read/nitta-break')}${more('对照一区正式成绩','archive/99/1')}</div>
      </section>

      <section class="first-chapter">
        <h2>同一秒出发，原来的差距还在吗？</h2>
        <p>还在。第二天往路冠军先出发，落后不超过 10 分钟的队伍按时间差陆续出发。落后更多的队伍，等到第 10 分钟一起出发。少等的时间仍计入总成绩。</p>
        <div class="first-try">
          <label for="first-gap">试着拖动首日落后时间 <b id="first-value">13 分钟</b></label>
          <input type="range" id="first-gap" min="1" max="20" value="13" step="1" aria-valuetext="13 分钟">
          <div class="first-range"><span>1 分钟</span><span>10 分钟</span><span>20 分钟</span></div>
          <div id="first-calc" aria-live="polite">${scoring(13)}</div>
          <small>假设两队均正常完成接力，两天中途各站均无提前出发的情况。这里演示计时规则，未引用实际赛果。</small>
        </div>
      </section>

      <section class="first-chapter first-end"><div>
        <h2>这条路，已经跑了一百多年</h2>
        <p>1920 年，东京高等师范学校、明治、早稻田和庆应四校参加了第一届。那年 2 月 14 日下午才出发，上山时天已黑了。第二天，东京高师的茂木善作在新桥追上明治，为学校拿到第一座冠军。</p>
        <p>今天除了看谁先回到东京，还可以多等一会儿，看看第十和第十一之间还差几秒。对那两支队伍来说，这几秒可能决定下一年能不能直接回来。</p>
        <div class="first-more">${more('首届跑者如何摸黑上山','read/c1-torches')}${more('看茂木善作冲线','read/c1-mogi')}</div>
      </div>${start?`<figure><img src="./assets/gallery/${start.file}" width="${start.size[0]}" height="${start.size[1]}" alt="${esc(start.caption)}" loading="lazy"><figcaption>${esc(start.caption)} ${external({name:start.author+' · '+start.label,url:start.source})}</figcaption></figure>`:''}</section>

      <section class="first-chapter"><h2>接下来，挑一条线看比赛</h2>
        <div class="first-next">${[['21 支队伍','从队服、学校和报名选手认起','teams'],['十个区间','看哪一棒爬坡，哪一棒下山','course'],['往届名场面','从一次突围或反超读起','library/6'],['常见问题','换人、直播和各站时间表','guide']].map(([h,s,path])=>`<a href="#${path}"><b>${h} ${icon('arrow',16)}</b><span>${s}</span></a>`).join('')}</div>
        <div class="refs"><b>查阅依据</b>${jump('read/dgoidl3','第 103 回大会要项')}${jump('read/d16t3z9h','交接与复路起跑细则')}${jump('read/c1-kano','四校与比赛起源')}${external({name:'大会官网 · 历史与赛制（日文）',url:'https://www.hakone-ekiden.jp/about/'})}</div>
      </section>
    </div>`;
  }
  function bind(root){
    const input=root.querySelector('#first-gap');
    if(!input)return;
    input.addEventListener('input',()=>{
      const label=input.value+' 分钟';
      input.setAttribute('aria-valuetext',label);
      root.querySelector('#first-value').textContent=label;
      root.querySelector('#first-calc').innerHTML=scoring(Number(input.value));
    });
  }
  return {title,entrance,view,bind};
};
