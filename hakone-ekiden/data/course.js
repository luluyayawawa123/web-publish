// 第 103 届赛前版。纪录按赛事方当前区间口径统计，区间赏指第 102 届单段用时最短者。
(() => {
  const official = "https://www.hakone-ekiden.jp";
  const source = (name, url) => ({ name, url });
  const awards = source("赛事官网 · 历届区间赏", official + "/record/tournament-awards.php");
  const rules = source("关东学联 · 第 103 届大会要项", "https://www.kgrr.org/files/upload/202612/103hakone_yoko1127.pdf");
  const starts = source("关东学联 · 接力与提前起跑规则", official + "/_assets/2026/103hakone_competition%20implementation%20guidelines.pdf#page=2");
  const ntv = (name, id) => source("日本电视台 · " + name, "https://www.ntv.co.jp/hakone/articles/" + id + ".html");
  const results = (edition, tn) => source("赛事官网 · 第 " + edition + " 届成绩", official + "/record/tournament-detail.php?tn=" + tn);
  const legSources = (leg, ...extra) => [
    source("赛事官网 · 路线与区间纪录", official + "/course/"),
    source("赛事官网 · 第 102 届 " + leg + " 区成绩", official + "/record/tournament-section.php?section=" + leg + "&tn=106"),
    source("关东学联 · 12 月 29 日区间报名表", official + "/_assets/2026/c5e67c2046e30bb4a762f49d9874b6cb912503a1.pdf"),
    source("文化放送 · 第 103 届沿途地标", "https://www.joqr.co.jp/news/article/185965/"),
    ...extra
  ];

  window.HAKONE_COURSE = [
    {
      leg: 1, from: "大手町", to: "鹤见", km: 21.3, title: "六乡桥突围",
      highlight: "大部队过桥时，谁能借下坡甩开身后的追兵？",
      body: [
        "从东京大手町的读卖新闻社门前起跑，经日比谷、品川向南。长直道上，镜头里若还挤满各色接力带，先记住两座桥。约 7.8 公里的新八山桥是第一处明显起伏，约 18 公里的六乡桥常有选手发起冲击。",
        "上届国学院大学的青木瑠郁和中央大学的藤田大智双双跑进旧纪录，交接时两人只差 9 秒。回看过桥这一段，可以留意谁在上坡时先提频，谁等到下坡才开始拉大步幅。",
        "12 月 29 日的报名表上，上届跑出 1 小时 00 分 43 秒、拿到本区第三的东洋大学松井海斗再度报在首棒。早稻田则报了一年级的本田樱二郎。两人若按表出发，六乡桥上就有了新老对手的直接较量。"
      ],
      record: { name: "青木瑠郁", team: "国学院大学", time: "1:00:28", year: 2026 },
      winner: { name: "青木瑠郁", team: "国学院大学", time: "1:00:28" },
      sources: legSources(1, rules)
    },
    {
      leg: 2, from: "鹤见", to: "户塚", km: 23.1, title: "花之二区",
      highlight: "王牌齐聚最长区间，权太坂之后还有一道「户塚之墙」。",
      body: [
        "从鹤见出发，经横滨站、保土谷，全程与 9 区并列最长。过 13 公里就要准备上权太坂，最后约 3 公里又是一连串起伏。跑友常说的「户塚之墙」，就在交接点前。",
        "上届城西大学的基姆泰跑到 15.3 公里计时点时还差领先者 32 秒。下坡后他先甩开早稻田，过 18 公里又超越中央大学，让城西队史首次在户塚率先交棒。",
        "这次早稻田把上届 4 区冠军铃木琉胤报到了 2 区。日本大学上届在这里跑出 1 小时 05 分 42 秒的基普凯梅也在报名表上。若两人同场，可以把横滨站、权太坂、户塚三处的差距连起来看。"
      ],
      record: { name: "基姆泰", team: "城西大学", time: "1:05:09", year: 2026 },
      winner: { name: "基姆泰", team: "城西大学", time: "1:05:09" },
      sources: legSources(2, ntv("城西首次领跑至户塚", "3758297k2n5kdo2yhj8m"), awards)
    },
    {
      leg: 3, from: "户塚", to: "平塚", km: 21.4, title: "湘南海风",
      highlight: "跑出藤泽，左手相模湾，晴天迎面就是富士山。",
      body: [
        "前约 9 公里总体下行，开头仍有短坡，过游行寺坂时降得尤其快。到 11.8 公里附近的滨须贺路口右转，赛道接上沿海的国道 134 号。若海风迎面吹来，前半程独自追赶的选手还有多少余力，到茅崎可以再看一次分差。",
        "上届中央大学的本间飒接棒时落后城西 43 秒，约 10 公里处追到了第一。到 14.4 公里的茅崎，他已经反过来领先城西 11 秒，最后连续第二年拿下 3 区区间赏。",
        "本间飒在 12 月 29 日的名单上仍守 3 区。前两次夺魁分别用时 1 小时 00 分 16 秒、1 小时 00 分 08 秒。若如期出发，他离把成绩开头的「1 小时」抹掉，只差 9 秒。"
      ],
      record: { name: "文森特", team: "东京国际大学", time: "0:59:25", year: 2020 },
      winner: { name: "本间飒", team: "中央大学", time: "1:00:08" },
      sources: legSources(3, ntv("本间飒在海岸线反超", "3758rrii6r03vl396vvf"), awards)
    },
    {
      leg: 4, from: "平塚", to: "小田原", km: 20.9, title: "山脚前的交棒",
      highlight: "小田原前的缓上坡，决定爬山手要追回多少秒。",
      body: [
        "从平塚沿海岸向西，经大矶、二宫到小田原。第 93 届起，往路交接点移回铃广门前，4 区从 18.5 公里延长至 20.9 公里。最后约 3 公里的缓上坡尤其考验独跑时的节奏。",
        "上届早稻田一年级生铃木琉胤把成绩跑到 1 小时 00 分 01 秒，只比文森特的纪录慢 1 秒。第二名是中央大学的冈田开成，两人相差 36 秒。",
        "本届早稻田又在这里报了一年级生增子阳太。报名表上，他的 5000 米成绩为 13 分 20 秒 35，冈田开成为 13 分 19 秒 44。场地赛相差 0.91 秒的两个人，换到 20.9 公里的公路上，还能咬得这么紧吗？"
      ],
      record: { name: "文森特", team: "东京国际大学", time: "1:00:00", year: 2023 },
      winner: { name: "铃木琉胤", team: "早稻田大学", time: "1:00:01" },
      sources: legSources(4, rules)
    },
    {
      leg: 5, from: "小田原", to: "芦之湖", km: 20.8, title: "箱根爬山",
      highlight: "翻过海拔约 874 米的最高点，往路冠军仍可能易主。",
      body: [
        "从小田原接棒，过箱根汤本站附近后进入长上坡。到本区约 16.2 公里，选手翻过国道 1 号海拔约 874 米的最高点，转入下坡。过了 19 公里附近的箱根神社大鸟居，芦之湖畔的终点才真正近了。",
        "上届青山学院的黑田朝日接棒时落后领跑的中央大学 3 分 24 秒。他先后追过四支队伍，最后一次超越发生在 19 公里之后。到芦之湖，他已经领先早稻田 18 秒，也把区间纪录缩短了 1 分 55 秒。",
        "早稻田的工藤慎作和国学院的高石树上届分列本区第三、第四，差 19 秒。两人这次又同报 5 区，青山学院则暂列二年级的松田祐真。看完最高点的分差，记得再看一眼大鸟居。"
      ],
      record: { name: "黑田朝日", team: "青山学院大学", time: "1:07:16", year: 2026 },
      winner: { name: "黑田朝日", team: "青山学院大学", time: "1:07:16" },
      sources: legSources(5, source("青山学院大学 · 逆转往路", "https://www.aoyama.ac.jp/sports_info/2025/news_20260102_01"), results(102, 106))
    },
    {
      leg: 6, from: "芦之湖", to: "小田原", km: 20.8, title: "箱根下山",
      highlight: "先上坡约 4 公里，再高速下山，最后的平路最考验双腿。",
      body: [
        "复路第一棒从湖畔起跑。往路落后头名不超过 10 分钟的队伍按时差出发，其余队伍在头名出发 10 分钟后一起起跑。所以即使两人并肩下山，综合用时也可能相差数分钟。",
        "过了最高点，选手接连高速转弯。镜头切到箱根汤本站附近，离小田原只剩约 3 公里，此前靠下坡维持的速度要在平路上重新跑出来。上届创价大学的小池莉希以 56 分 48 秒拿下区间赏，距纪录仅 1 秒。",
        "12 月 29 日，创价大学把小池莉希列为候补。青山学院上届在此跑出 57 分 15 秒的石川浩辉也在候补席。复路早晨的换人名单，会告诉观众这两位下坡高手能否再度交锋。"
      ],
      record: { name: "野村昭梦", team: "青山学院大学", time: "0:56:47", year: 2025 },
      winner: { name: "小池莉希", team: "创价大学", time: "0:56:48" },
      sources: legSources(6, starts)
    },
    {
      leg: 7, from: "小田原", to: "平塚", km: 21.3, title: "迎日追击",
      highlight: "从山脚的冷风跑进海岸的阳光里，看二宫到大矶谁在追近。",
      body: [
        "小田原交棒后，选手先向东跑下约 3 公里的缓坡，再转入较平的路段。过 9 公里后小坡接连出现。清晨可能有冷风，晴天还会迎着越来越强的阳光。看转播时可以在二宫记下差距，到大矶再对一次表。",
        "上届国学院大学高山豪起接棒时排第四，落后青山学院 3 分 23 秒。他在近 13 公里处追过中央和早稻田，到大矶时差距只剩 1 分 49 秒，抵达平塚又追回 21 秒。",
        "这一届顺天堂大学将永原飒磨报在 7 区，驹泽大学则报了谷中晴。上届两人在相邻的两棒出场，永原拿到 8 区第三，谷中跑的是 7 区。若报名不变，可以直接比较他们在起伏路上的表现。"
      ],
      record: { name: "佐藤圭汰", team: "驹泽大学", time: "1:00:43", year: 2025 },
      winner: { name: "高山豪起", team: "国学院大学", time: "1:00:54" },
      sources: legSources(7, ntv("高山豪起连追两队", "3758xtgtp42vdsc7slvx"), source("赛事官网 · 上届 8 区成绩", official + "/record/tournament-section.php?section=8&tn=106"))
    },
    {
      leg: 8, from: "平塚", to: "户塚", km: 21.4, title: "游行寺之坂",
      highlight: "沿海平路过后，游行寺的长坡等在最后 6 公里。",
      body: [
        "在滨须贺离开海岸线后，赛道转向内陆。湘南新道的后半程起伏不断，约 15.5 公里越过藤泽桥路口，游行寺的长坡就在前方。顺风接近跑速时，迎面吹来的风会减弱。随着气温回升，留意同一组跑者越过长坡后，彼此的差距变了多少。",
        "青山学院的盐出翔太连续三届拿下这一区间。上届他以 1 小时 03 分 45 秒，打破了东海大学小松阳平 2019 年留下的纪录，刚好快 4 秒。",
        "国学院上届的 8 区第二名饭国新太这次先列候补，报名跑 8 区的是半马成绩 1 小时 00 分 45 秒的大槻骏斗。中央大学则报了一年级的栗村凌，他的 5000 米成绩是 13 分 21 秒 99。谁还能在坡顶加速，值得留意。"
      ],
      record: { name: "盐出翔太", team: "青山学院大学", time: "1:03:45", year: 2026 },
      winner: { name: "盐出翔太", team: "青山学院大学", time: "1:03:45" },
      sources: legSources(8, awards)
    },
    {
      leg: 9, from: "户塚", to: "鹤见", km: 23.1, title: "鹤见倒计时",
      highlight: "领先者交棒后，鹤见中继所的 20 分钟倒计时随即开始。",
      body: [
        "9 区沿「花之二区」反向跑，出了户塚就是下坡。横滨站前是个好参照点，从这里到鹤见还有 8 公里多，足够把种子席位的争夺重新洗牌。",
        "本届复路各中继所的限时都是 20 分钟。领跑者通过后，若上一棒超过时限仍未到站，裁判可让下一棒先行出发。鹤见是最后一次交接，上届立教大学和大东文化大学都没能在这里把接力带亲手交给队友。",
        "上届早稻田的小平敦之拿到 9 区第二，与区间冠军佐藤有一只差 7 秒。这次小平以队长身份再报 9 区。青山学院报名的是另一位佐藤，曾在上届 7 区拿到第三的佐藤爱斗。"
      ],
      record: { name: "中村唯翔", team: "青山学院大学", time: "1:07:15", year: 2022 },
      winner: { name: "佐藤有一", team: "青山学院大学", time: "1:07:38" },
      sources: legSources(9, starts, ntv("鹤见最后一次交接", "375827j1j0swfwn81u2z"), source("赛事官网 · 上届 7 区成绩", official + "/record/tournament-section.php?section=7&tn=106"))
    },
    {
      leg: 10, from: "鹤见", to: "大手町", km: 23.0, title: "大手町冲线",
      highlight: "冠军冲线后再等一等，最后一席种子资格也许只差几秒。",
      body: [
        "末棒再过六乡桥，经品川进入东京。与首棒不同，回程还要跑过中央大道和日本桥，再转向大手町读卖新闻社门前。这一棒比出发时的 1 区多 1.7 公里。",
        "综合前十直接获得下一届的种子资格。上届九区结束，帝京在鹤见先于中央学院交棒，按九棒累计用时却排第十一，落后第十的中央学院 13 秒。跑完末棒，帝京升到第九，日本大学第十，中央学院掉到第十一，离种子线差 55 秒。",
        "赛前名单里，青山学院和驹泽大学分别把队长中村海斗、村上响放在末棒。国学院大学则暂报一年级的丸山展。除了看谁最早冲线，也要留意转播中的综合时间，复路一起出发的队伍可能要等计时结果才能分出名次。"
      ],
      record: { name: "佐藤圭汰", team: "驹泽大学", time: "1:07:31", year: 2026 },
      winner: { name: "佐藤圭汰", team: "驹泽大学", time: "1:07:31" },
      sources: legSources(10, rules, ntv("上届种子席位之争", "375827j1j0swfwn81u2z"), results(102, 106))
    }
  ];

  // 赛事官网的 tn 是数据库编号，近年与届次不同。
  window.HAKONE_HISTORY = [
    {
      edition: 102, year: 2026, team: "青山学院大学", time: "10:37:34",
      summary: "首棒第 16，黑田朝日在 5 区连超四队。青山学院拿下队史第九冠，第二次完成三连冠。",
      sources: [results(102, 106), source("青山学院大学 · 第九冠", "https://www.aoyama.ac.jp/sports_info/2025/news_20260103")]
    },
    {
      edition: 101, year: 2025, team: "青山学院大学", time: "10:41:19",
      summary: "若林宏树上山、野村昭梦下山，两人接连刷新区间纪录。青山学院把上一届的总成绩又缩短了 6 秒。",
      sources: [results(101, 104), results(100, 103), source("青山学院大学 · 两项山区纪录", "https://www.aoyama.ac.jp/wp-content/uploads/2025/06/2024_gakuyuukaihyousyou.pdf#page=2")]
    },
    {
      edition: 100, year: 2024, team: "青山学院大学", time: "10:41:25",
      summary: "太田苍生在 3 区跑出 59 分 47 秒，成为首位在这一区间跑进一小时的日本选手，帮青山学院反超夺回领先。",
      sources: [results(100, 103), awards, source("青山学院大学 · 太田苍生访谈", "https://agu-news.a01.aoyama.ac.jp/feature/282/")]
    },
    {
      edition: 99, year: 2023, team: "驹泽大学", time: "10:47:11",
      summary: "驹泽在芦之湖只领先中央大学 30 秒，回到东京时已领先 1 分 42 秒，首次包揽出云、全日本和箱根三冠。",
      sources: [results(99, 102), source("驹泽大学 · 校史首个三冠赛季", "https://www.komazawa-u.ac.jp/news/extracurricular/2022/0103-13778.html")]
    },
    {
      edition: 98, year: 2022, team: "青山学院大学", time: "10:43:42",
      summary: "中村唯翔和中仓启敦在最后两棒接连打破区间纪录。青山学院率先冲线，领先亚军顺天堂 10 分 51 秒。",
      sources: [results(98, 101), source("青山学院大学 · 末两棒破纪录", "https://www.aoyama.ac.jp/post02/2021/news_20220103_01")]
    },
    {
      edition: 97, year: 2021, team: "驹泽大学", time: "10:56:04",
      summary: "末棒接力时，驹泽还落后创价 3 分 19 秒。石川拓慎在距终点约 2 公里处反超，最终反赢 52 秒。",
      sources: [results(97, 99), ntv("末棒逆转全过程", "3758axkrwp4uohhjol4u"), awards]
    },
    {
      edition: 96, year: 2020, team: "青山学院大学", time: "10:45:23",
      summary: "一年级的岸本大纪在 2 区连超六队。3 区交棒时青山学院退到第二，吉田祐也又用当时的 4 区新纪录抢回第一。",
      sources: [results(96, 96), source("青山学院大学 · 往路两次领跑", "https://www.aoyama.ac.jp/post02/2019/news_20200102")]
    },
    {
      edition: 95, year: 2019, team: "东海大学", time: "10:52:09",
      summary: "从芦之湖出发时落后东洋 1 分 14 秒，到平塚只差 4 秒。小松阳平在 8 区游行寺坡前发力，带东海拿到校史首冠。",
      sources: [results(95, 95), source("东海大学 · 首冠回顾", "https://www.tokai.ac.jp/news/detail/post_193.html")]
    },
    {
      edition: 94, year: 2018, team: "青山学院大学", time: "10:57:39",
      summary: "往路落后东洋 36 秒，青山学院靠小野田勇次在 6 区下山时反超。队伍从 6 区到 8 区连拿三次区间赏，完成四连冠。",
      sources: [results(94, 94), source("青山学院大学 · 复路反超", "https://www.aoyama.ac.jp/info/news/2017/02443/")]
    },
    {
      edition: 93, year: 2017, team: "青山学院大学", time: "11:04:10",
      summary: "青山学院同时完成箱根三连冠和同一赛季大学驿传三冠，两项成就在同一届比赛达成，历史上还是第一次。",
      sources: [results(93, 93), source("青山学院大学 · 三冠与三连冠", "https://www.aoyama.ac.jp/post02/2016/pr_news_20170103")]
    },
    {
      edition: 92, year: 2016, team: "青山学院大学", time: "10:53:25",
      summary: "从鹤见首次交棒到大手町冲线，青山学院在十个区间结束时全都排在第一，领先东洋 7 分 11 秒卫冕。",
      sources: [results(92, 92), source("青山学院大学 · 全程领跑", "https://www.aoyama.ac.jp/wp-content/uploads/2018/03/080.pdf#page=8")]
    },
    {
      edition: 91, year: 2015, team: "青山学院大学", time: "10:49:27",
      summary: "神野大地在 5 区把落后 46 秒变成领先 4 分 59 秒。第 20 次参加箱根的青山学院终于拿到首冠。",
      sources: [results(91, 91), awards, source("青山学院大学 · 首冠特刊", "https://www.aoyama.ac.jp/wp-content/uploads/2018/03/075.pdf#page=9")]
    },
    {
      edition: 90, year: 2014, team: "东洋大学", time: "10:52:51",
      summary: "设乐兄弟最后一次并肩跑箱根。弟弟悠太拿下 3 区，哥哥启太拿下 5 区，东洋还包揽了往路和复路冠军。",
      sources: [results(90, 90), awards, source("东洋大学 · 设乐悠太回忆毕业赛", "https://www.toyo.ac.jp/link-toyo/sport/shitara_marathon")]
    },
    {
      edition: 89, year: 2013, team: "日本体育大学", time: "11:13:26",
      summary: "一年前还排在第 19 名，日体大靠三年级队长服部翔大拿下 5 区区间赏，时隔 30 年再次捧杯。",
      sources: [results(89, 89), results(88, 88), ntv("服部翔大访谈", "3758lexm0tn3zoo04stq")]
    },
    {
      edition: 88, year: 2012, team: "东洋大学", time: "10:51:36",
      summary: "队长柏原龙二连续第四年拿到 5 区区间赏。东洋从 4 区到 8 区连赢五棒，最终领先驹泽 9 分 02 秒。",
      sources: [results(88, 88), awards, source("东洋大学 · 柏原龙二访谈", "https://www.toyo.ac.jp/link-toyo/sport/hakone-ekiden_kashiwabararyuji")]
    }
  ];

  // 第 102 届官方成绩。复路名次仅比较第二天用时，关东学生联合队只列参考成绩。
  window.HAKONE_LAST_SOURCE = official + "/record/record02.php?tn=106";
  window.HAKONE_LAST = [
    { name: "青山学院大学", rank: 1, time: "10:37:34", outRank: 1, out: "5:18:08", backRank: 1, back: "5:19:26" },
    { name: "国学院大学", rank: 2, time: "10:40:07", outRank: 4, out: "5:20:02", backRank: 2, back: "5:20:05" },
    { name: "顺天堂大学", rank: 3, time: "10:43:55", outRank: 6, out: "5:21:49", backRank: 4, back: "5:22:06" },
    { name: "早稻田大学", rank: 4, time: "10:44:29", outRank: 2, out: "5:18:26", backRank: 8, back: "5:26:03" },
    { name: "中央大学", rank: 5, time: "10:44:31", outRank: 3, out: "5:19:44", backRank: 6, back: "5:24:47" },
    { name: "驹泽大学", rank: 6, time: "10:44:50", outRank: 7, out: "5:23:00", backRank: 3, back: "5:21:50" },
    { name: "城西大学", rank: 7, time: "10:46:17", outRank: 5, out: "5:20:20", backRank: 7, back: "5:25:57" },
    { name: "创价大学", rank: 8, time: "10:51:40", outRank: 8, out: "5:24:02", backRank: 13, back: "5:27:38" },
    { name: "帝京大学", rank: 9, time: "10:53:15", outRank: 17, out: "5:30:25", backRank: 5, back: "5:22:50" },
    { name: "日本大学", rank: 10, time: "10:53:56", outRank: 9, out: "5:25:00", backRank: 16, back: "5:28:56" },
    { name: "中央学院大学", rank: 11, time: "10:54:51", outRank: 11, out: "5:26:22", backRank: 14, back: "5:28:29" },
    { name: "东海大学", rank: 12, time: "10:55:01", outRank: 10, out: "5:26:10", backRank: 15, back: "5:28:51" },
    { name: "神奈川大学", rank: 13, time: "10:55:09", outRank: 14, out: "5:28:25", backRank: 10, back: "5:26:44" },
    { name: "东洋大学", rank: 14, time: "10:56:27", outRank: 15, out: "5:28:55", backRank: 12, back: "5:27:32" },
    { name: "日本体育大学", rank: 15, time: "10:56:42", outRank: 16, out: "5:30:04", backRank: 9, back: "5:26:38" },
    { name: "东京国际大学", rank: 16, time: "10:58:16", outRank: 19, out: "5:30:45", backRank: 11, back: "5:27:31" },
    { name: "山梨学院大学", rank: 17, time: "10:58:20", outRank: 12, out: "5:27:28", backRank: 17, back: "5:30:52" },
    { name: "东京农业大学", rank: 18, time: "11:01:12", outRank: 13, out: "5:28:02", backRank: 19, back: "5:33:10" },
    { name: "大东文化大学", rank: 19, time: "11:04:57", outRank: 18, out: "5:30:43", backRank: 20, back: "5:34:14" },
    { name: "立教大学", rank: 20, time: "11:05:58", outRank: 20, out: "5:33:05", backRank: 18, back: "5:32:53" },
    { name: "关东学生联合队", rank: null, time: "10:57:35", outRank: null, out: "5:32:02", backRank: null, back: "5:25:33" }
  ];
})();
