// 元旦更新。采访原发日期与转载日期分别列出。旧成绩只用来说明当事人经历。
(()=>{
  const w=window;
  const out='https://www.nikkansports.com/sports/athletics/news/202612240000829.html';
  const back='https://www.nikkansports.com/sports/athletics/news/202612240000794.html';
  const live={
    id:'follow-text',title:'没有视频时，怎样读懂两天的文字直播？',
    paragraphs:[
      '日刊体育把两天的文字直播分开。1 月 2 日看「往路」，从东京大手町到芦之湖，5 棒共 107.5 公里。1 月 3 日换到「復路」，从芦之湖跑回东京，5 棒共 109.6 公里。两天都在北京时间早上 7 点起跑，原网页上的日本时间要减去 1 小时。',
      '发枪前先看「区間エントリー」，这是各棒报名名单。若出现「当日変更」，记得找换进来的跑者。比赛中「先頭」是最前方的跑者，「中継所」是交接站，「通過」表示经过某个计时点。',
      '第二天的「見た目」说的是眼前顺序，「総合」才是两天累计。「繰り上げ」表示有人按规则提前出发。看到有两队一起跑，想知道谁更接近第十名，先找累计用时。可在入门页用不同差距自己试一遍。'
    ],
    note:'元旦核对时，两页仍为文字直播预告。赛中报道可能续写或订正，成绩以关东学联公布的赛果为准。本站提供中文读法，日文滚动消息在文末原页。',
    labels:{[out]:'日刊体育 · 1 月 2 日往路文字直播（日文）',[back]:'日刊体育 · 1 月 3 日复路文字直播（日文）'},
    related:[['guide/start','试算复路出发时间与总差距'],['article/last-changes','赛前怎么换人'],['course','十区里程与沿途地标'],['read/results','关东学联成绩与报名说明']]
  };
  live.references=[['日刊体育 · 首日文字直播预告',out]];
  w.HAKONE_GUIDEBOOK[back]=live;
  w.HAKONE_PRESS[out].related=[['read/follow-text','往路与复路文字直播的中文读法'],['guide/start','先看懂两天十区']];
  const broadcast=w.HAKONE_NEWS.find(n=>n.id==='broadcast-guide');
  broadcast.body.push('1 月 1 日补充消息。看不了视频，也可以跟文字直播。《日刊体育》已分别预告两天的图文快报。第一天找「往路」，第二天找「復路」，站内有日文计时词对照和看榜方法。');
  broadcast.sources.unshift({name:'日刊体育 · 两天文字直播的中文读法',url:back},{name:'日刊体育 · 首日出发与三校目标',url:out});
  const paper='https://wasedasports-sousupo.com/news/trackandfield/ekiden/303953/';
  const copy='https://sports.yahoo.co.jp/official/detail/2027010100004-spnaviow';
  const center='https://www.waseda.jp/inst/athletic/news/2026/12/31/64708/';
  const up='https://www.hakone-ekiden.jp/record/tournament-section.php?section=5&tn=76';
  const down='https://www.hakone-ekiden.jp/record/tournament-section.php?section=6&tn=78';
  const hara='https://www.nikkan-gendai.com/articles/view/sports/397570';
  const a=w.HAKONE_NEWS.find(n=>n.id==='aogaku-finale');
  a.date='2027-01-01';
  a.body.splice(1,0,'在《日刊现代》元旦刊出的专访里，原晋讲了队员们第一次听到消息时的反应。距离 12 月 10 日公开宣布还有约一个月，他在宿舍开会时告诉了大家。屋里突然静了下来，他记得有学生眼里含着泪。等到公开宣布当天晚上，他自己却带着一身轻松入睡。');
  a.sources.unshift({name:'日刊现代 · 原晋回忆宿舍会议',url:hara+'/2'},{name:'日刊现代 · 宣布卸任当晚',url:hara});
  const exitTalk={
    id:'hara-room',title:'宿舍里那场会，比发布会早了约一个月',
    paragraphs:[
      '什么时候公布离任？原晋说，决定在本届箱根结束后卸任，到了 10 月就开始想时机。12 月 10 日各队公布十六人名单，他选择在那次发布会上说。',
      '队员们更早就听过这个消息。他回忆，大约一个月前，他在宿舍会议上突然说起这件事，房间里一时没人出声，有学生眼眶发红。至于是否震惊，原晋推测，自己此前多次提过六十岁的节点，学生或许已有预感。',
      '记者问宣布当天睡前想了什么。原晋的回答很平静，没去特意回顾什么，心情很舒畅。他希望把那种心情带到最后一届箱根。'
    ],
    labels:{[hara]:'日刊现代 · 专访前页',[hara+'/2']:'日刊现代 · 专访第二页'},
    note:'2027 年 1 月 1 日刊出。会议时间是原晋回忆的大致间隔，文中关于学生心情的描述出自教练视角。',
    related:[['article/aogaku-finale','青山学院的五区安排'],['team/aoyama','查青山学院阵容']]
  };
  w.HAKONE_PRESS[hara]=w.HAKONE_PRESS[hara+'/2']=exitTalk;
  const wInterview={
    id:'hanada-room',title:'花田胜彦谈十六人选拔、队长的负担和上尾半马',
    paragraphs:[
      '花田回顾，春季场地赛、出云和全日本两场驿传，都会影响冬天的名单。这一季上尾半马的赛期比往常晚了一周，对尚未凭战绩坐实名额的人，几乎就是一场选拔。',
      '队长小平敦之从春天开始主动协调队内事务。花田看得出他为此消耗了精力，驿传赛季前便和他谈过，队伍渐渐拧成一股绳了，接下来也该把注意力留给自己的训练。',
      '问到谁进步最明显，花田提起大二的堀野正太。他还特意点到一位没进名单的队员。高桥优喜入队后凭竞走成绩进入长距离组。读到大四，他一边兼顾学业和竞走，一边把长跑练到了接近入选的水平。',
      '谈到箱根，他希望早早占据有利位置、拿下往路，也预期竞争可能延续到复路七八区。他点名的主要对手有青学、国学院和中央。'
    ],
    labels:{[paper]:'早稻田体育新闻会 · 校媒原访谈',[copy]:'早大竞技体育中心 · 元旦转载'},
    references:[['早稻田大学 · 采访导读',center]],
    note:'采访由早稻田体育新闻会在 2026 年 12 月 31 日刊出，早大竞技体育中心 1 月 1 日在 Sports Navi 转载。两处共享同一份访问。',
    related:[['article/hanada-data','教练团队如何分工'],['article/kodaira-captain','从小平的角度看队长工作'],['read/ageo-results','查看上尾半马成绩']]
  };
  w.HAKONE_PRESS[paper]=w.HAKONE_PRESS[copy]=wInterview;
  const mountain={
    id:'sagara-both',title:'相乐丰上过山，也跑过下山',
    paragraphs:[
      '2000 年第 76 回，相乐丰（相楽豊）为早稻田跑五区上山。大一的他用时 1:15:27，排这一棒第十一。',
      '两年后第 78 回，他读大三，在第二天的芦之湖起跑。六区用时 1:01:00，排第八。同一届还有一位姓相乐的跑者，相乐显（相楽顕）跑的是第四棒。',
      '花田胜彦说，相乐丰回到行政岗位后仍抽空帮忙。山路两个方向的经历，如今成了他向后来者提建议的依据。'
    ],
    labels:{[up]:'大会官网 · 第 76 回五区',[down]:'大会官网 · 第 78 回六区'},
    references:[['大会官网 · 第 78 回四区','https://www.hakone-ekiden.jp/record/tournament-section.php?section=4&tn=78'],['早稻田体育新闻会 · 花田访谈',paper]],
    related:[['archive/76/5','第 76 回上山'],['archive/78/6','第 78 回下山'],['article/hanada-data','回到花田的访谈']],
    note:'两次分属不同年份、不同方向，不将两项用时相减来解释能力变化。'
  };
  w.HAKONE_PRESS[up]=w.HAKONE_PRESS[down]=mountain;
  w.HAKONE_NEWS.unshift({
    id:'hanada-data',date:'2027-01-01',category:'争冠焦点',
    title:'早大的山路问题，花田胜彦会去问一位跑过两个方向的前辈',
    summary:'早大教练组里，有人一周来两三次，帮忙用 AI 分析数据。还有一位已回到行政岗位的老教练，能讲清箱根山上两个方向的路。',
    body:[
      '花田胜彦做决定，有时靠直觉。他在采访中说，教练江本亘擅长分析队伍的实力，恰好能补足这一点。江本兼顾着别的工作，每周来队里两三次。除了看赞助合同、处理队务，他还会借助 AI 分析数据。',
      '遇到上下山的问题，身边还有相乐丰。这位前教练已经回到行政岗位，有空仍来帮忙。他大一时跑过往路五区，大三又从芦之湖出发。能跟跑者谈第一天怎么爬坡，也能换个方向，谈一谈第二天早晨的下山。',
      '但花田在赛前采访里特别想让人看见的，是早大的平路。出云和全日本都让队员尝到了在前面跑的好处。他想在箱根前半段就争到领先，同时也做好了到七区、八区还得继续缠斗的准备。'
    ],
    art:{graphic:'two-sides',value:'5 / 6 区',label:'相乐丰 · 两次上场',
      rows:[['2000 年 · 五区上山','1:15:27'],['2002 年 · 六区下山','1:01:00']],
      note:'两届成绩分别是单棒第十一和第八。上下山的赛道与方向不同。'},
    teamIds:['waseda'],
    sources:[{name:'早稻田体育新闻会 · 12 月 31 日原访',url:paper},{name:'早大体育中心 · 转载',url:copy},{name:'大会官网 · 两次山路经历',url:up},{name:'大会官网 · 相乐丰下山',url:down}]
  });
  w.HAKONE_CHECKS['hanada-data']={type:'教练访谈',note:'早稻田校媒 12 月 31 日原访，元旦转载。AI 用途据花田本人描述，访谈未披露排阵模型或换人方案。七八区仍会接近是他的赛前预判。'};
})();
