// 人物稿按正文所写对象登记。键是分区报名顺序，不是假定出场区间。
window.HAKONE_SUBJECTS={
  'suzuki-65':['waseda-2'],
  'suzuki-goal':['waseda-2'],
  'honma-ready':['chuo-3','chuo-4','chuo-14','chuo-15'],
  'kobayashi-hill':['juntendo-5','kokugakuin-5','waseda-5'],
  'kobayashi-name':['juntendo-5'],
  'kobayashi-plan':['juntendo-5'],
  'kobayashi-splits':['juntendo-5','kokugakuin-5','waseda-5'],
  'yoshida-gmo':['kokugakuin-14'],
  'yoshida-steps':['kokugakuin-14'],
  'yoshida-six':['kokugakuin-14'],
  'spring-signings':['aoyama-11','soka-11'],
  'aogaku-first-last':['aoyama-4','aoyama-10','aoyama-11'],
  'aogaku-preferences':['aoyama-4','aoyama-10','aoyama-11','aoyama-3','aoyama-13'],
  'aogaku-seniors':['aoyama-10','aoyama-4'],
  'kokugakuin-three':['kokugakuin-3','kokugakuin-13','kokugakuin-5'],
  'kokugakuin-start':['kokugakuin-3','kokugakuin-13','kokugakuin-5'],
  'kokugakuin-depth':['kokugakuin-3','kokugakuin-8','kokugakuin-12','kokugakuin-13','kokugakuin-5'],
  'chuo-hundred':['chuo-3','chuo-4','chuo-5','chuo-6','chuo-13'],
  'komazawa-rebuild':['komazawa-3','komazawa-2','komazawa-13','komazawa-10'],
  'all-japan':['waseda-1','waseda-4','waseda-16'],
  'toyo-qualifier':['toyo-2','toyo-7','toyo-8'],
  'hosei-last-ticket':['hosei-14','hosei-7'],
  'izumo-opener':['waseda-12','waseda-1','waseda-16','waseda-5'],
  'hometown-survey':['chuo-13','teikyo-15','nihon-8','senshu-11','senshu-12','senshu-16','komazawa-3','yamanashi-5','chuo-1','kanagawa-1'],
  'senshu-tenth':['senshu-12','senshu-16','senshu-5'],
  'aogaku-finale':['aoyama-hara'],
  'hara-room':['aoyama-hara'],
  'hanada-data':['waseda-hanada'],
  'hanada-room':['waseda-9','waseda-14'],
  'tokai-coach':['tokai-nishide','tokai-4'],
  '100-open-qualifier':['kyoto-kojima'],
  'aoyama-manager':['aoyama-ikezawa'],
  'waseda-triple':['waseda-5'],
  'chuo-gakuin-climb':['chuo-gakuin-5','chuo-gakuin-2'],
  'chuo-gakuin-depth':['chuo-gakuin-6','chuo-gakuin-14','chuo-gakuin-2','chuo-gakuin-1'],
  'kanagawa-rookies':['kanagawa-4','kanagawa-14'],
  'nodai-trio':['nodai-12','nodai-7','nodai-4'],
  'nittai-pack':['nittai-4','nittai-14','nittai-3','nittai-9'],
  'three-on-bench':['teikyo-16','soka-15','kokugakuin-12'],
  'komazawa-zero':['koma-goto'],
  'nihon-behind':['nihon-natsui'],
  'soka-captain':['soka-ikebe'],
  'hosei-yellow':['hosei-tsubota'],
  'kodaira-captain':['waseda-9'],
  'yachiyo-shoin':['waseda-2','waseda-5','aoyama-3','kokugakuin-12','juntendo-15','waseda-15','komazawa-4','nihon-6','hosei-16'],
  'nodai-maeda':['nodai-2'],
  'ishikawa-descent':['aoyama-13','aoyama-6','waseda-6'],
  'juntendo-second':['juntendo-2'],
  'hiramatsu-twins':['senshu-4','aoyama-11'],
  'hosei-father':['hosei-13'],
  'daito-fish':['daito-8'],
  'teikyo-poster':['teikyo-2'],
  'tokai-matsuyama':['tokai-16','tokai-6'],
  'juntendo-finish':['juntendo-15','waseda-9'],
  'sano-hayato':['kanto-2'],
  'josai-captain':['josai-11','josai-2'],
  'track-baseball':['josai-7','tokai-1'],
  'nodai-isaka':['nodai-3'],
  'nodai-kurimoto':['nodai-1'],
  'nodai-mother':['nodai-4'],
  'kanagawa-oiwa':['kanagawa-6'],
  'name-hazemoto':['aoyama-14','aoyama-15'],
  'same-second':['nihon-15','teikyo-16'],
  'kanto-alliance':['kanto-8'],
  'daito-rookies':['daito-1','daito-6'],
  'nssu-streak':['nittai-1','nittai-2'],
  'kanagawa-brothers':['kanagawa-15','kanagawa-11'],
  'soka-wildcard':['soka-11'],
  'first-leg-rematch':['aoyama-1','waseda-1'],
  'teikyo-returns':['teikyo-2','teikyo-16'],
  'ageo-half':['teikyo-16','soka-15'],
  'march-track':['aoyama-2','aoyama-3'],
  'kanagawa-pair':['kanagawa-2','kanagawa-12'],
  'chuo-five':['chuo-15','chuo-14','chuo-3','chuo-4','chuo-6'],
  'toyo-two':['toyo-2'],
  'two-minute':['kokugakuin-13','kokugakuin-15'],
  'soka-freshmen':['soka-4','soka-7','soka-8'],
  'portrait-chuo-11':['chuo-11','chuo-6']
};

// 未列入本届 16 人的队员及教练，保留原网页和完整照片上下文。
window.HAKONE_OTHER_ROSTERS={
  'tokai-nishide':{
    url:'https://www.go-tokai-ekiden.com/recruit/voice.html',owner:'东海大学驿传队',team:'东海大学',name:'西出仁明',
    label:'东海大学 · 田径队教练访谈资料照',sourceLabel:'校队专访',top:447,height:390,pageHeight:26000,
    hint:'图为东海大学校队招募页的西出仁明。原页另有其他教练的采访，阅览时请核对姓名。'
  },
  'aoyama-hara':{
    url:'https://agu-news.a01.aoyama.ac.jp/feature/252/',owner:'青山学院大学校刊',team:'青山学院大学',name:'原晋',
    label:'田径队长跑项目教练 · 青山学院大学教授',sourceLabel:'校刊对谈',top:3553,height:315,pageHeight:26000,
    hint:'校刊对谈资料照，原图注为「原教授」。原页职衔截至 2023 年 10 月。照片与本次卸任采访拍摄时间不同。'
  },
  'waseda-hanada':{
    url:'https://wasedasports-sousupo.com/news/trackandfield/ekiden/303953/',owner:'早稻田体育新闻会',team:'早稻田大学',name:'花田勝彦',
    label:'右侧为教练花田胜彦，左侧为队员山口竣平',sourceLabel:'校媒访谈',top:1097,height:368,pageHeight:26000,
    hint:'照片拍于千岁田径赛。若位置变化，可打开原页查看首张采访配图。'
  },
  'kyoto-kojima':{
    url:'https://ksu-athletic.ldblog.jp/archives/52312498.html',owner:'京产大体育报',team:'京都产业大学',name:'小嶋郁依斗',
    label:'中间 558 号 · 第 100 回预选赛 · 2023 年 10 月 14 日',sourceLabel:'现场照片与采访',top:3056,height:254,pageHeight:26000,
    hint:'图为关东以外大学选手参加第 100 回预选赛。若原页位置变化，可按 558 号及日文姓名核对。'
  },
  'aoyama-ikezawa':{
    url:'https://www.joqr.co.jp/news/article/188566/',owner:'文化放送',team:'青山学院大学',name:'池澤悠冬',
    label:'学生领队 · 四年级 · 2026 年 12 月 31 日专访',sourceLabel:'采访原页',top:81,height:368,pageHeight:26000,
    hint:'文化放送专访配图。若图片加载慢，可打开原页核对报道标题和姓名。'
  },
  'koma-goto':{
    url:'https://komazawa-ekiden.com/team/team-1th/',owner:'驹泽大学田径队',team:'驹泽大学',name:'後藤颯星',
    label:'一年级 · 校内计时赛',top:13412,height:374,pageHeight:26000
  },
  'nihon-natsui':{
    url:'https://nu-ekiden.jp/members/',owner:'日本大学田径队',team:'日本大学',name:'夏井翔大',
    label:'左侧 · 四年级 · 半马 1:04:08',top:1393,height:275,pageHeight:3200
  },
  'soka-ikebe':{
    url:'https://www.soka-ekiden.com/memt.html',owner:'创价大学驿传队',team:'创价大学',name:'池邊康太郎',roman:'KOTARO IKEBE',
    label:'左侧 · 四年级 · 队长',top:454,height:225,pageHeight:8500
  },
  'hosei-tsubota':{
    url:'https://sports-hosei.net/34194/',owner:'体育法政',team:'法政大学',name:'坪田智夫',
    label:'驿传教练 · 2016 年专访资料照',sourceLabel:'采访原页',top:4862,height:395,pageHeight:28500,enableReader:true,
    hint:'图文来自法政大学学生媒体 2016 年 12 月的采访。若位置变化，可打开原页查找「坪田智夫」。'
  }
};
