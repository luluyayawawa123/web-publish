// 排序按每位作者的原表。这里不做名次平均，也不把四人的判断写成胜率。
(()=>{
  const root='https://sportiva.shueisha.co.jp/clm/othersports/rikujo/2027/01/01/';
  const front=root+'post/',back=root+'_202710/';
  const forecasts=window.HAKONE_FORECASTS=[
    {writer:'折山淑美',url:front,order:['kokugakuin','waseda','juntendo','chuo','soka','aoyama','komazawa','teikyo','daito','toyo']},
    {writer:'杉园昌之',url:front+'?page=3',order:['waseda','kokugakuin','aoyama','soka','teikyo','chuo','juntendo','komazawa','nihon','toyo']},
    {writer:'酒井政人',url:back,order:['aoyama','kokugakuin','waseda','soka','chuo','juntendo','komazawa','teikyo','nihon','daito']},
    {writer:'佐藤俊',url:back+'?page=3',order:['aoyama','waseda','kokugakuin','chuo','komazawa','soka','teikyo','juntendo','nihon','daito']}
  ];
  const id='four-picks';
  const data=[
    ['oriyama','折山淑美把国学院放在第一，也说了自己的偏心',
      '他给早大的备选方案是让山口竣平回到上届跑过的三区。下山之后还有七区，如果新妻遼己留到这里，早大可以再提一次速。他担心的是三位已经跑过秋季接力的大一选手，能否适应箱根单棒的长度。',
      '折山希望国学院在早大的新人更成熟之前抓住这一年。他看好野中恒亨换进二区，上届跑过五区的髙石樹再上山。他也承认，排在首位的理由里有支持国学院的个人愿望。'],
    ['sugizono','杉园昌之押早大，看好两名大四生守住山路',
      '早大的大一新生常占据标题，杉园强调的却有两位四年级生。工藤慎作守五区、山﨑一吹守六区，最容易拉开时间的两棒都有人跑过。按他的推演，新生发挥出水平，队伍就有机会在第一天拉开。',
      '在他看好的追赶队伍里，创价的小池莉希和山口翔輝都还在等换人，帝京也有上尾半马冠军松尾航希可以调动。比起单看主将，他更想看这几张替补牌放在哪一棒。'],
    ['sakai','酒井政人把青学推到第一，关键在其余九棒',
      '酒井承认早大在阵容齐整、状态良好时有机会从头领到尾。可箱根有十个长区间，一名选手状态稍有起伏，就需要其他人把损失追回来。他把阵容厚度看得更重。',
      '黒田朝日毕业后，青学得想办法把五区可能损失的时间从其他九棒找回来。酒井还把原晋这次带队告别箱根的因素算了进去。他的综合前三依次是青学、国学院和早大。'],
    ['sato','佐藤俊预测两天换一次领跑者，三分钟差是例外',
      '佐藤设想新妻遼己临场替换进早大三区，増子陽太和工藤慎作把四区、五区连起来。如果早大开局仍有差距，这两棒或许能追回来。一旦已经领先，就有机会再扩大优势。',
      '他给出的往路前三是早大、国学院和青学，综合前三却是青学、早大和国学院。但他的判断留着一个条件。早大若在芦之湖就甩开第二名三分钟，他看好早大把这份优势带回东京。']
  ];
  forecasts.forEach(({writer,url},i)=>{
    const [name,title,...paragraphs]=data[i];
    window.HAKONE_PRESS[url]={
      id:'forecast-'+name,title,paragraphs,
      references:[['Sportiva · '+writer+'的后续分析',(i<2?front:back)+'?page='+(i%2?4:2)]],
      labels:{[url]:'Sportiva · '+writer+'的前十预测'},
      note:'集英社《Sportiva》1 月 1 日刊发，基于 12 月 29 日的报名表。临场调整均是作者个人推演。',
      related:[['article/'+id,'四份前十预测逐队对照'],['article/two-minute','再看濑古利彦和渡边康幸如何排棒']]
    };
  });
  window.HAKONE_NEWS.unshift({
    id,date:'2027-01-01',category:'争冠焦点',
    title:'青学能四连冠，还是只排第六？四份元旦预测放在一起看',
    summary:'《Sportiva》请四名体育作者各选出十支队伍。四个人押了三个不同的冠军，却都给早大和国学院留了领奖台的位置。',
    body:[
      '最容易看出分歧的是青山学院这一行。酒井政人和佐藤俊押它夺冠，杉园昌之排第三，折山淑美排第六。连往路谁先到芦之湖、两日合计谁夺冠，同一位作者也可能给出两所学校。',
      '酒井看重的是五区以外的九棒。黒田朝日毕业，上届的山路优势还能留下多少？如果其余九人能一点点把时间找补回来，他相信青学仍能守住冠军。佐藤干脆把青学写在往路第三、综合第一。他也留了条件，早大若第一天就拉开三分钟，他会改看早大守住领先。',
      '同样看好早大的新人，杉园和折山却给了不同答案。杉园把早大列第一，理由里还有守着山路两头的大四生工藤慎作和山﨑一吹。折山给国学院投了一票。他期待野中恒亨被换到二区，也坦白承认，自己希望国学院能在这批早大新人更强之前赢一次。',
      '把目光挪到第十名，四份表里只出现东洋和大东文化两校。再往上看一行，日大三次排到第九，另外一次没进前十。四位作者都写进前十的队伍有八支，余下三个校名在争表上的两个位置。',
      '开赛时可以先看早大把新妻遼己放在哪儿。佐藤设想他跑三区，折山把他留作七区的后手。12 月 29 日的分区报名表上，他仍是替补。'
    ],
    teamIds:[...new Set(forecasts.flatMap(x=>x.order))],
    art:{graphic:'jan',value:'1—6',label:'青学 · 四份预测的名次跨度',coverLabel:'青学的四份预测',rows:[['青学','6 · 3 · 1 · 1'],['早大','2 · 1 · 3 · 2'],['国学院','1 · 2 · 2 · 3']],note:'数字表示作者预测的综合名次。空格仅代表未入该作者前十。'},
    sources:[...forecasts.map(d=>({name:'Sportiva · '+d.writer+'的推演',url:d.url})),{name:'大会官网 · 12 月 29 日分区报名',url:'https://www.hakone-ekiden.jp/_assets/2026/c5e67c2046e30bb4a762f49d9874b6cb912503a1.pdf'}]
  });
  window.HAKONE_CHECKS[id]={type:'赛前预测',note:'据集英社《Sportiva》日本时间 1 月 1 日 05:55、06:00 刊出的两篇文章整理。四位作者的个人意见不能换算为夺冠概率。临场换人和名次以大会公布为准。'};
})();
