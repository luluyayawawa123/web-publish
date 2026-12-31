// 2026 年秋季赛事，仅列报名第 103 届箱根驿传的 20 所大学，保留各场比赛的原始名次。
// registered 对照 12 月 29 日箱根区间报名名单，含替补。接力赛中 teamTime 和 teamRank 为交棒或完赛时的累计值。
// 预选赛为半程马拉松，leg 为 0，splits 为 5、10、15、20 公里的累计用时，只有每校前十人计入团体总成绩。
window.HAKONE_SEASON = [
  {
    id: "izumo",
    name: "出云驿传",
    date: "2026-10-12",
    source: "https://www.iuau.jp/ev2026/msenbatu/38izumo_result.pdf",
    sourceLineup: "https://www.iuau.jp/ev2026/msenbatu/38izumo_ordertlist1012.pdf",
    km: [8, 5.8, 8.5, 6.2, 6.4, 10.2],
    results: [
      {
        id: "waseda", rank: 1, time: "2:05:56",
        legs: [
          { name: "吉倉ナヤブ直希", leg: 1, rank: 7, time: "22:58", teamRank: 7, teamTime: "22:58", registered: true },
          { name: "本田桜二郎", leg: 2, rank: 1, time: "15:42", teamRank: 1, teamTime: "38:40", registered: true },
          { name: "鈴木琉胤", leg: 3, rank: 3, time: "23:31", teamRank: 2, teamTime: "1:02:11", registered: true },
          { name: "新妻遼己", leg: 4, rank: 1, time: "17:10", teamRank: 1, teamTime: "1:19:21", registered: true },
          { name: "山口竣平", leg: 5, rank: 1, time: "17:35", teamRank: 1, teamTime: "1:36:56", registered: true },
          { name: "工藤慎作", leg: 6, rank: 1, time: "29:00", teamRank: 1, teamTime: "2:05:56", registered: true }
        ]
      },
      {
        id: "kokugakuin", rank: 2, time: "2:06:54",
        legs: [
          { name: "浅野結太", leg: 1, rank: 4, time: "22:52", teamRank: 4, teamTime: "22:52", registered: true },
          { name: "鼻野木悠翔", leg: 2, rank: 6, time: "15:53", teamRank: 6, teamTime: "38:45", registered: true },
          { name: "辻原輝", leg: 3, rank: 8, time: "23:56", teamRank: 6, teamTime: "1:02:41", registered: true },
          { name: "野中恒亨", leg: 4, rank: 2, time: "17:14", teamRank: 4, teamTime: "1:19:55", registered: true },
          { name: "飯國新太", leg: 5, rank: 3, time: "17:39", teamRank: 4, teamTime: "1:37:34", registered: true },
          { name: "髙石樹", leg: 6, rank: 3, time: "29:20", teamRank: 2, teamTime: "2:06:54", registered: true }
        ]
      },
      {
        id: "juntendo", rank: 4, time: "2:07:33",
        legs: [
          { name: "小林侑世", leg: 1, rank: 6, time: "22:55", teamRank: 6, teamTime: "22:55", registered: true },
          { name: "吉岡大翔", leg: 2, rank: 3, time: "15:47", teamRank: 4, teamTime: "38:42", registered: true },
          { name: "井上朋哉", leg: 3, rank: 5, time: "23:48", teamRank: 4, teamTime: "1:02:30", registered: true },
          { name: "佐藤賢仁", leg: 4, rank: 10, time: "17:36", teamRank: 6, teamTime: "1:20:06", registered: false },
          { name: "古川達也", leg: 5, rank: 11, time: "18:08", teamRank: 9, teamTime: "1:38:14", registered: true },
          { name: "山本悠", leg: 6, rank: 2, time: "29:19", teamRank: 4, teamTime: "2:07:33", registered: true }
        ]
      },
      {
        id: "chuo", rank: 5, time: "2:07:36",
        legs: [
          { name: "藤田大智", leg: 1, rank: 3, time: "22:51", teamRank: 3, teamTime: "22:51", registered: true },
          { name: "岡田開成", leg: 2, rank: 4, time: "15:51", teamRank: 2, teamTime: "38:42", registered: true },
          { name: "三宅悠斗", leg: 3, rank: 4, time: "23:36", teamRank: 3, teamTime: "1:02:18", registered: true },
          { name: "濵口大和", leg: 4, rank: 6, time: "17:29", teamRank: 3, teamTime: "1:19:47", registered: true },
          { name: "柴田大地", leg: 5, rank: 4, time: "17:41", teamRank: 3, teamTime: "1:37:28", registered: true },
          { name: "栗村凌", leg: 6, rank: 7, time: "30:08", teamRank: 5, teamTime: "2:07:36", registered: true }
        ]
      },
      {
        id: "teikyo", rank: 6, time: "2:07:41",
        legs: [
          { name: "松尾航希", leg: 1, rank: 9, time: "23:01", teamRank: 9, teamTime: "23:01", registered: true },
          { name: "小林咲冴", leg: 2, rank: 11, time: "16:25", teamRank: 10, teamTime: "39:26", registered: true },
          { name: "楠岡由浩", leg: 3, rank: 2, time: "23:29", teamRank: 9, teamTime: "1:02:55", registered: true },
          { name: "浅川侑大", leg: 4, rank: 3, time: "17:23", teamRank: 9, teamTime: "1:20:18", registered: true },
          { name: "廣田陸", leg: 5, rank: 10, time: "17:56", teamRank: 8, teamTime: "1:38:14", registered: true },
          { name: "原悠太", leg: 6, rank: 4, time: "29:27", teamRank: 6, teamTime: "2:07:41", registered: true }
        ]
      },
      {
        id: "komazawa", rank: 7, time: "2:07:45",
        legs: [
          { name: "鈴木大翔", leg: 1, rank: 1, time: "22:42", teamRank: 1, teamTime: "22:42", registered: true },
          { name: "上岡煌", leg: 2, rank: 8, time: "16:00", teamRank: 3, teamTime: "38:42", registered: true },
          { name: "植阪嶺児", leg: 3, rank: 10, time: "24:04", teamRank: 8, teamTime: "1:02:46", registered: true },
          { name: "小山翔也", leg: 4, rank: 4, time: "17:24", teamRank: 7, teamTime: "1:20:10", registered: true },
          { name: "池谷陸斗", leg: 5, rank: 9, time: "17:55", teamRank: 7, teamTime: "1:38:05", registered: true },
          { name: "桑田駿介", leg: 6, rank: 6, time: "29:40", teamRank: 7, teamTime: "2:07:45", registered: true }
        ]
      },
      {
        id: "nihon", rank: 8, time: "2:08:15",
        legs: [
          { name: "天野啓太", leg: 1, rank: 5, time: "22:54", teamRank: 5, teamTime: "22:54", registered: true },
          { name: "山口聡太", leg: 2, rank: 10, time: "16:12", teamRank: 9, teamTime: "39:06", registered: true },
          { name: "シャドラック・キップケメイ", leg: 3, rank: 1, time: "22:56", teamRank: 1, teamTime: "1:02:02", registered: true },
          { name: "首藤海翔", leg: 4, rank: 8, time: "17:35", teamRank: 2, teamTime: "1:19:37", registered: true },
          { name: "長澤辰朗", leg: 5, rank: 5, time: "17:42", teamRank: 2, teamTime: "1:37:19", registered: true },
          { name: "橋本櫂知", leg: 6, rank: 11, time: "30:56", teamRank: 8, teamTime: "2:08:15", registered: true }
        ]
      },
      {
        id: "soka", rank: 9, time: "2:08:31",
        legs: [
          { name: "菅野元太", leg: 1, rank: 8, time: "22:58", teamRank: 8, teamTime: "22:58", registered: true },
          { name: "織橋巧", leg: 2, rank: 2, time: "15:45", teamRank: 5, teamTime: "38:43", registered: true },
          { name: "スティーブン・ムチーニ", leg: 3, rank: 6, time: "23:49", teamRank: 5, teamTime: "1:02:32", registered: true },
          { name: "村上遵世", leg: 4, rank: 6, time: "17:29", teamRank: 5, teamTime: "1:20:01", registered: true },
          { name: "山口翔輝", leg: 5, rank: 6, time: "17:49", teamRank: 6, teamTime: "1:37:50", registered: true },
          { name: "小池莉希", leg: 6, rank: 10, time: "30:41", teamRank: 9, teamTime: "2:08:31", registered: true }
        ]
      },
      {
        id: "josai", rank: 10, time: "2:09:22",
        legs: [
          { name: "山本聖也", leg: 1, rank: 12, time: "23:40", teamRank: 12, teamTime: "23:40", registered: false },
          { name: "柴田侑", leg: 2, rank: 7, time: "15:56", teamRank: 11, teamTime: "39:36", registered: true },
          { name: "ルト・アロン", leg: 3, rank: 9, time: "24:03", teamRank: 11, teamTime: "1:03:39", registered: true },
          { name: "橋本健市", leg: 4, rank: 8, time: "17:35", teamRank: 10, teamTime: "1:21:14", registered: true },
          { name: "小林竜輝", leg: 5, rank: 7, time: "17:52", teamRank: 10, teamTime: "1:39:06", registered: true },
          { name: "中島巨翔", leg: 6, rank: 8, time: "30:16", teamRank: 10, teamTime: "2:09:22", registered: true }
        ]
      },
      {
        id: "aoyama", rank: 11, time: "2:09:53",
        legs: [
          { name: "石川浩輝", leg: 1, rank: 2, time: "22:48", teamRank: 2, teamTime: "22:48", registered: true },
          { name: "鳥井健太", leg: 2, rank: 9, time: "16:10", teamRank: 8, teamTime: "38:58", registered: true },
          { name: "飯田翔大", leg: 3, rank: 11, time: "24:39", teamRank: 10, teamTime: "1:03:37", registered: true },
          { name: "小河原陽琉", leg: 4, rank: 11, time: "17:59", teamRank: 11, teamTime: "1:21:36", registered: true },
          { name: "黒田然", leg: 5, rank: 7, time: "17:52", teamRank: 11, teamTime: "1:39:28", registered: true },
          { name: "前川竜之将", leg: 6, rank: 9, time: "30:25", teamRank: 11, teamTime: "2:09:53", registered: true }
        ]
      }
    ]
  },
  {
    id: "qualifier",
    name: "箱根驿传预选赛",
    date: "2026-10-17",
    source: "https://www.kgrr.org/files/competition/147/40/103yosen_sougou.pdf",
    sourceIndividuals: "https://www.kgrr.org/files/competition/147/40/103yose_kozin.PDF",
    km: [21.0975],
    results: [
      {
        id: "toyo", rank: 1, time: "10:31:30",
        legs: [
          { name: "宮崎優", leg: 0, rank: 4, time: "1:01:05", counted: true, splits: ["14:44", "29:05", "43:44", "58:03"], registered: true },
          { name: "馬場大翔", leg: 0, rank: 29, time: "1:02:49", counted: true, splits: ["14:55", "29:48", "44:49", "59:36"], registered: true },
          { name: "内堀勇", leg: 0, rank: 30, time: "1:02:49", counted: true, splits: ["14:46", "29:47", "44:48", "59:41"], registered: true },
          { name: "松井海斗", leg: 0, rank: 36, time: "1:02:55", counted: true, splits: ["14:48", "29:45", "44:48", "59:43"], registered: true },
          { name: "薄根大河", leg: 0, rank: 47, time: "1:03:05", counted: true, splits: ["14:54", "29:47", "44:54", "59:54"], registered: true },
          { name: "倉本晃羽", leg: 0, rank: 64, time: "1:03:23", counted: true, splits: ["14:55", "29:48", "44:49", "1:00:03"], registered: true },
          { name: "陳内紫音", leg: 0, rank: 80, time: "1:03:43", counted: true, splits: ["14:55", "29:48", "44:57", "1:00:32"], registered: true },
          { name: "小野真和", leg: 0, rank: 84, time: "1:03:46", counted: true, splits: ["14:51", "29:48", "45:00", "1:00:35"], registered: true },
          { name: "生天目温", leg: 0, rank: 90, time: "1:03:49", counted: true, splits: ["15:13", "30:18", "45:33", "1:00:37"], registered: true },
          { name: "世利雄太", leg: 0, rank: 118, time: "1:04:06", counted: true, splits: ["15:13", "30:17", "45:33", "1:00:49"], registered: true },
          { name: "加藤悠凌", leg: 0, rank: 169, time: "1:04:39", counted: false, splits: ["15:14", "30:19", "45:37", "1:01:17"], registered: true },
          { name: "木村隆晴", leg: 0, rank: 207, time: "1:05:13", counted: false, splits: ["15:13", "30:21", "46:09", "1:01:53"], registered: true }
        ]
      },
      {
        id: "chuo-gakuin", rank: 2, time: "10:33:31",
        legs: [
          { name: "小川優晴", leg: 0, rank: 13, time: "1:02:30", counted: true, splits: ["14:49", "29:47", "44:48", "59:18"], registered: true },
          { name: "林愛斗", leg: 0, rank: 20, time: "1:02:43", counted: true, splits: ["14:47", "29:46", "44:48", "59:33"], registered: true },
          { name: "長部虎太郎", leg: 0, rank: 22, time: "1:02:46", counted: true, splits: ["14:47", "29:46", "44:49", "59:34"], registered: true },
          { name: "市川大世", leg: 0, rank: 43, time: "1:02:59", counted: true, splits: ["14:45", "29:46", "44:48", "59:42"], registered: true },
          { name: "三代田宏太朗", leg: 0, rank: 50, time: "1:03:10", counted: true, splits: ["14:52", "29:47", "44:52", "59:59"], registered: true },
          { name: "米田昂太", leg: 0, rank: 56, time: "1:03:13", counted: true, splits: ["14:45", "29:47", "44:50", "1:00:05"], registered: true },
          { name: "長友英吾", leg: 0, rank: 83, time: "1:03:45", counted: true, splits: ["14:53", "29:48", "44:54", "1:00:27"], registered: true },
          { name: "徳善龍", leg: 0, rank: 94, time: "1:03:51", counted: true, splits: ["15:01", "30:18", "45:34", "1:00:38"], registered: true },
          { name: "一ノ瀬慎太", leg: 0, rank: 108, time: "1:04:00", counted: true, splits: ["15:07", "30:18", "45:33", "1:00:46"], registered: true },
          { name: "佐藤悠斗", leg: 0, rank: 163, time: "1:04:34", counted: true, splits: ["15:09", "30:22", "45:42", "1:01:17"], registered: true },
          { name: "稲見峻", leg: 0, rank: 238, time: "1:05:39", counted: false, splits: ["15:10", "30:26", "46:10", "1:02:14"], registered: false },
          { name: "日数谷隼人", leg: 0, rank: 244, time: "1:05:45", counted: false, splits: ["15:10", "30:22", "46:12", "1:02:22"], registered: true }
        ]
      },
      {
        id: "tokai", rank: 3, time: "10:33:41",
        legs: [
          { name: "永本脩", leg: 0, rank: 10, time: "1:02:19", counted: true, splits: ["14:46", "29:46", "44:48", "59:14"], registered: true },
          { name: "中野純平", leg: 0, rank: 12, time: "1:02:25", counted: true, splits: ["14:46", "29:46", "44:48", "59:17"], registered: true },
          { name: "南坂柚汰", leg: 0, rank: 14, time: "1:02:34", counted: true, splits: ["14:46", "29:46", "44:48", "59:17"], registered: true },
          { name: "平井璃空", leg: 0, rank: 25, time: "1:02:48", counted: true, splits: ["14:46", "29:45", "44:48", "59:35"], registered: true },
          { name: "可児悠貴", leg: 0, rank: 46, time: "1:03:04", counted: true, splits: ["14:54", "29:49", "44:54", "59:56"], registered: true },
          { name: "矢口陽太", leg: 0, rank: 57, time: "1:03:13", counted: true, splits: ["14:54", "29:49", "44:50", "59:58"], registered: true },
          { name: "松山優太", leg: 0, rank: 85, time: "1:03:46", counted: true, splits: ["14:54", "29:51", "45:18", "1:00:37"], registered: true },
          { name: "松山唯人", leg: 0, rank: 145, time: "1:04:19", counted: true, splits: ["14:54", "29:58", "45:36", "1:01:07"], registered: true },
          { name: "佐野鈴太", leg: 0, rank: 159, time: "1:04:28", counted: true, splits: ["15:21", "30:35", "46:08", "1:01:23"], registered: true },
          { name: "岩根正悟", leg: 0, rank: 173, time: "1:04:45", counted: true, splits: ["15:21", "30:35", "46:09", "1:01:31"], registered: true },
          { name: "水野夢大", leg: 0, rank: 268, time: "1:06:10", counted: false, splits: ["15:21", "30:35", "46:30", "1:02:44"], registered: true },
          { name: "檜垣蒼", leg: 0, rank: 290, time: "1:06:27", counted: false, splits: ["15:21", "30:36", "47:10", "1:03:09"], registered: false }
        ]
      },
      {
        id: "senshu", rank: 4, time: "10:33:42",
        legs: [
          { name: "向田泰誠", leg: 0, rank: 18, time: "1:02:41", counted: true, splits: ["14:48", "29:46", "44:49", "59:34"], registered: true },
          { name: "サミュエル・ガユ", leg: 0, rank: 31, time: "1:02:49", counted: true, splits: ["14:43", "29:05", "44:14", "59:34"], registered: true },
          { name: "西岳政宗", leg: 0, rank: 40, time: "1:02:56", counted: true, splits: ["14:53", "29:48", "44:49", "59:43"], registered: true },
          { name: "水津智哉", leg: 0, rank: 53, time: "1:03:12", counted: true, splits: ["14:49", "29:47", "44:49", "59:56"], registered: true },
          { name: "平松龍青", leg: 0, rank: 66, time: "1:03:25", counted: true, splits: ["14:52", "29:45", "44:53", "1:00:06"], registered: true },
          { name: "具志堅一斗", leg: 0, rank: 67, time: "1:03:26", counted: true, splits: ["15:00", "30:00", "45:10", "1:00:09"], registered: true },
          { name: "丹柊太郎", leg: 0, rank: 73, time: "1:03:39", counted: true, splits: ["14:50", "29:48", "44:55", "1:00:14"], registered: true },
          { name: "上山詩樹", leg: 0, rank: 75, time: "1:03:41", counted: true, splits: ["14:55", "29:48", "44:56", "1:00:22"], registered: true },
          { name: "安斎陸久", leg: 0, rank: 91, time: "1:03:50", counted: true, splits: ["15:01", "30:01", "45:10", "1:00:32"], registered: true },
          { name: "田口萩太", leg: 0, rank: 113, time: "1:04:03", counted: true, splits: ["15:00", "30:00", "45:10", "1:00:42"], registered: true },
          { name: "中西慶士郎", leg: 0, rank: 172, time: "1:04:44", counted: false, splits: ["15:01", "30:01", "45:19", "1:01:09"], registered: true },
          { name: "佐藤陸", leg: 0, rank: 223, time: "1:05:27", counted: false, splits: ["15:01", "30:10", "46:01", "1:02:00"], registered: true }
        ]
      },
      {
        id: "nodai", rank: 5, time: "10:34:33",
        legs: [
          { name: "前田和摩", leg: 0, rank: 7, time: "1:01:57", counted: true, splits: ["14:44", "29:05", "43:44", "58:38"], registered: true },
          { name: "内田温規", leg: 0, rank: 28, time: "1:02:48", counted: true, splits: ["14:47", "29:47", "44:49", "59:41"], registered: false },
          { name: "植月俊太", leg: 0, rank: 54, time: "1:03:12", counted: true, splits: ["14:52", "29:47", "44:49", "1:00:01"], registered: true },
          { name: "菅野優空", leg: 0, rank: 55, time: "1:03:13", counted: true, splits: ["14:53", "29:47", "44:50", "59:59"], registered: true },
          { name: "菅原匠人", leg: 0, rank: 60, time: "1:03:15", counted: true, splits: ["14:53", "29:49", "44:58", "1:00:11"], registered: true },
          { name: "森本守勇", leg: 0, rank: 82, time: "1:03:45", counted: true, splits: ["14:53", "29:48", "44:56", "1:00:28"], registered: true },
          { name: "生田鼓太郎", leg: 0, rank: 86, time: "1:03:46", counted: true, splits: ["15:01", "29:58", "45:24", "1:00:36"], registered: true },
          { name: "野田修人", leg: 0, rank: 101, time: "1:03:54", counted: true, splits: ["15:02", "29:58", "45:11", "1:00:37"], registered: true },
          { name: "山内悠良", leg: 0, rank: 141, time: "1:04:18", counted: true, splits: ["15:15", "30:22", "45:43", "1:01:07"], registered: true },
          { name: "渡邉有翔", leg: 0, rank: 152, time: "1:04:25", counted: true, splits: ["15:01", "29:59", "45:17", "1:00:59"], registered: true },
          { name: "渡邉輝翔", leg: 0, rank: 185, time: "1:04:51", counted: false, splits: ["15:01", "30:19", "46:03", "1:01:35"], registered: true },
          { name: "川上温", leg: 0, rank: 258, time: "1:06:00", counted: false, splits: ["15:15", "30:24", "46:19", "1:02:35"], registered: true }
        ]
      },
      {
        id: "yamanashi", rank: 6, time: "10:35:18",
        legs: [
          { name: "ブライアン・キピエゴ", leg: 0, rank: 1, time: "1:00:48", counted: true, splits: ["14:42", "29:01", "43:17", "57:44"], registered: true },
          { name: "和田瑛登", leg: 0, rank: 26, time: "1:02:48", counted: true, splits: ["14:49", "29:46", "44:48", "59:37"], registered: true },
          { name: "松岡一星", leg: 0, rank: 34, time: "1:02:52", counted: true, splits: ["14:49", "29:46", "44:50", "59:44"], registered: true },
          { name: "占部大和", leg: 0, rank: 51, time: "1:03:10", counted: true, splits: ["14:49", "29:47", "44:52", "59:59"], registered: true },
          { name: "綱本幸栄", leg: 0, rank: 121, time: "1:04:09", counted: true, splits: ["15:14", "30:25", "45:35", "1:00:51"], registered: true },
          { name: "平井翼", leg: 0, rank: 122, time: "1:04:09", counted: true, splits: ["15:14", "30:25", "45:35", "1:00:50"], registered: true },
          { name: "土生慶人", leg: 0, rank: 132, time: "1:04:17", counted: true, splits: ["15:15", "30:25", "45:35", "1:00:59"], registered: true },
          { name: "高橋楓河", leg: 0, rank: 140, time: "1:04:18", counted: true, splits: ["15:14", "30:25", "45:35", "1:00:57"], registered: true },
          { name: "森田清", leg: 0, rank: 143, time: "1:04:19", counted: true, splits: ["15:14", "30:25", "45:35", "1:01:02"], registered: true },
          { name: "傳法谷元", leg: 0, rank: 160, time: "1:04:28", counted: true, splits: ["15:14", "30:25", "45:35", "1:01:04"], registered: true },
          { name: "南葉聖琥", leg: 0, rank: 201, time: "1:05:09", counted: false, splits: ["15:15", "30:26", "45:45", "1:01:44"], registered: true },
          { name: "田原匠真", leg: 0, rank: 217, time: "1:05:24", counted: false, splits: ["15:15", "30:26", "45:42", "1:01:49"], registered: false }
        ]
      },
      {
        id: "daito", rank: 7, time: "10:35:23",
        legs: [
          { name: "大濱逞真", leg: 0, rank: 23, time: "1:02:46", counted: true, splits: ["14:44", "29:45", "44:49", "59:34"], registered: true },
          { name: "松浦輝仁", leg: 0, rank: 45, time: "1:03:03", counted: true, splits: ["14:44", "29:45", "44:49", "59:44"], registered: true },
          { name: "藤原幹大", leg: 0, rank: 58, time: "1:03:14", counted: true, splits: ["14:56", "29:50", "44:55", "59:58"], registered: true },
          { name: "菅﨑大翔", leg: 0, rank: 62, time: "1:03:20", counted: true, splits: ["14:49", "29:47", "44:50", "1:00:01"], registered: true },
          { name: "上田翔大", leg: 0, rank: 71, time: "1:03:36", counted: true, splits: ["14:56", "29:49", "44:51", "1:00:19"], registered: true },
          { name: "中澤真大", leg: 0, rank: 72, time: "1:03:38", counted: true, splits: ["14:45", "29:46", "44:50", "1:00:15"], registered: true },
          { name: "野﨑想", leg: 0, rank: 95, time: "1:03:52", counted: true, splits: ["15:16", "30:26", "45:35", "1:00:40"], registered: true },
          { name: "鈴木要", leg: 0, rank: 96, time: "1:03:52", counted: true, splits: ["15:01", "29:59", "45:16", "1:00:37"], registered: true },
          { name: "棟方一楽", leg: 0, rank: 104, time: "1:03:57", counted: true, splits: ["14:44", "29:46", "44:49", "1:00:30"], registered: true },
          { name: "若林司", leg: 0, rank: 116, time: "1:04:05", counted: true, splits: ["15:16", "30:27", "45:37", "1:00:55"], registered: true },
          { name: "近江亮", leg: 0, rank: 128, time: "1:04:14", counted: false, splits: ["15:18", "30:22", "45:32", "1:00:55"], registered: true },
          { name: "菅井涼司", leg: 0, rank: 210, time: "1:05:15", counted: false, splits: ["15:16", "30:26", "45:47", "1:01:50"], registered: false }
        ]
      },
      {
        id: "kanagawa", rank: 8, time: "10:36:48",
        legs: [
          { name: "上田航大", leg: 0, rank: 15, time: "1:02:35", counted: true, splits: ["14:50", "29:48", "44:52", "59:32"], registered: true },
          { name: "平川瑠星", leg: 0, rank: 33, time: "1:02:52", counted: true, splits: ["14:55", "29:48", "44:48", "59:35"], registered: true },
          { name: "花井創", leg: 0, rank: 49, time: "1:03:09", counted: true, splits: ["14:55", "29:50", "44:52", "59:58"], registered: true },
          { name: "大岩蓮", leg: 0, rank: 70, time: "1:03:35", counted: true, splits: ["14:56", "29:51", "44:58", "1:00:26"], registered: true },
          { name: "山崎碧葉", leg: 0, rank: 100, time: "1:03:54", counted: true, splits: ["14:56", "29:50", "45:06", "1:00:46"], registered: true },
          { name: "新妻玲旺", leg: 0, rank: 102, time: "1:03:56", counted: true, splits: ["14:54", "29:51", "44:58", "1:00:39"], registered: true },
          { name: "森稜真", leg: 0, rank: 105, time: "1:03:58", counted: true, splits: ["15:15", "30:19", "45:39", "1:00:44"], registered: true },
          { name: "清水陽永", leg: 0, rank: 127, time: "1:04:13", counted: true, splits: ["15:15", "30:19", "45:42", "1:00:56"], registered: false },
          { name: "佐藤柊斗", leg: 0, rank: 135, time: "1:04:18", counted: true, splits: ["15:15", "30:20", "45:43", "1:01:00"], registered: true },
          { name: "豊川滉大", leg: 0, rank: 137, time: "1:04:18", counted: true, splits: ["15:15", "30:19", "45:43", "1:01:00"], registered: true },
          { name: "滝本朗史", leg: 0, rank: 202, time: "1:05:11", counted: false, splits: ["15:01", "30:15", "46:09", "1:01:52"], registered: false },
          { name: "小林亮太", leg: 0, rank: 274, time: "1:06:16", counted: false, splits: ["15:15", "30:19", "45:47", "1:02:05"], registered: false }
        ]
      },
      {
        id: "nittai", rank: 9, time: "10:39:52",
        legs: [
          { name: "夏見虹郎", leg: 0, rank: 35, time: "1:02:52", counted: true, splits: ["14:50", "29:47", "44:51", "59:41"], registered: true },
          { name: "佐藤大和", leg: 0, rank: 52, time: "1:03:12", counted: true, splits: ["14:50", "29:47", "44:51", "59:52"], registered: true },
          { name: "荻野桂輔", leg: 0, rank: 89, time: "1:03:49", counted: true, splits: ["14:50", "29:47", "45:16", "1:00:36"], registered: true },
          { name: "水津勇人", leg: 0, rank: 107, time: "1:04:00", counted: true, splits: ["15:09", "30:20", "45:41", "1:00:55"], registered: true },
          { name: "山上勇希", leg: 0, rank: 111, time: "1:04:01", counted: true, splits: ["15:09", "30:21", "45:41", "1:00:57"], registered: true },
          { name: "永見進之介", leg: 0, rank: 129, time: "1:04:14", counted: true, splits: ["15:09", "30:21", "45:41", "1:00:58"], registered: true },
          { name: "樋村銀河", leg: 0, rank: 147, time: "1:04:21", counted: true, splits: ["15:09", "30:20", "45:41", "1:01:09"], registered: true },
          { name: "天瀬海斗", leg: 0, rank: 148, time: "1:04:22", counted: true, splits: ["15:08", "30:21", "45:41", "1:01:06"], registered: true },
          { name: "大島脩太", leg: 0, rank: 161, time: "1:04:30", counted: true, splits: ["15:09", "30:21", "45:41", "1:01:11"], registered: true },
          { name: "國井飛慎", leg: 0, rank: 162, time: "1:04:31", counted: true, splits: ["15:09", "30:21", "45:41", "1:01:10"], registered: true },
          { name: "山本琉生", leg: 0, rank: 175, time: "1:04:46", counted: false, splits: ["15:09", "30:20", "45:41", "1:01:27"], registered: true },
          { name: "星野愁", leg: 0, rank: 222, time: "1:05:27", counted: false, splits: ["15:09", "30:20", "45:44", "1:01:58"], registered: true }
        ]
      },
      {
        id: "hosei", rank: 10, time: "10:40:08",
        legs: [
          { name: "平井蒼大", leg: 0, rank: 37, time: "1:02:56", counted: true, splits: ["14:47", "29:47", "44:57", "59:47"], registered: true },
          { name: "野田晶斗", leg: 0, rank: 42, time: "1:02:59", counted: true, splits: ["14:46", "29:46", "44:48", "59:40"], registered: true },
          { name: "田井中悠成", leg: 0, rank: 74, time: "1:03:40", counted: true, splits: ["15:06", "30:18", "45:32", "1:00:31"], registered: true },
          { name: "星野泰地", leg: 0, rank: 76, time: "1:03:42", counted: true, splits: ["14:49", "29:47", "44:49", "1:00:15"], registered: true },
          { name: "福田大馳", leg: 0, rank: 99, time: "1:03:54", counted: true, splits: ["15:16", "30:24", "45:42", "1:00:42"], registered: true },
          { name: "湯田陽平兵", leg: 0, rank: 103, time: "1:03:57", counted: true, splits: ["15:12", "30:25", "45:42", "1:00:47"], registered: true },
          { name: "青手木陽太", leg: 0, rank: 151, time: "1:04:25", counted: true, splits: ["15:12", "30:25", "45:42", "1:01:09"], registered: true },
          { name: "加庭翔太", leg: 0, rank: 179, time: "1:04:48", counted: true, splits: ["15:17", "30:28", "46:09", "1:01:37"], registered: true },
          { name: "重山弘徳", leg: 0, rank: 186, time: "1:04:51", counted: true, splits: ["15:07", "30:18", "45:38", "1:01:28"], registered: true },
          { name: "大枝颯太", leg: 0, rank: 191, time: "1:04:56", counted: true, splits: ["15:17", "30:26", "45:49", "1:01:30"], registered: true },
          { name: "岩上貴徳", leg: 0, rank: 251, time: "1:05:50", counted: false, splits: ["15:17", "30:29", "46:12", "1:02:22"], registered: true },
          { name: "佐上湘哉", leg: 0, rank: 342, time: "1:07:32", counted: false, splits: ["15:12", "30:26", "46:38", "1:03:46"], registered: false }
        ]
      }
    ]
  },
  {
    id: "all-japan",
    name: "全日本大学驿传",
    date: "2026-11-01",
    source: "https://www.iuau.jp/ev2026/58meki/58meki_result.pdf",
    sourceLineup: "https://www.iuau.jp/ev2026/58meki/startlist1101.pdf",
    km: [9.5, 11.1, 11.9, 11.8, 12.4, 12.8, 17.6, 19.7],
    results: [
      {
        id: "waseda", rank: 1, time: "5:03:31",
        legs: [
          { name: "本田桜二郎", leg: 1, rank: 2, time: "27:47", teamRank: 2, teamTime: "27:47", registered: true },
          { name: "増子陽太", leg: 2, rank: 1, time: "30:51", teamRank: 1, teamTime: "58:38", registered: true },
          { name: "新妻遼己", leg: 3, rank: 1, time: "32:45", teamRank: 1, teamTime: "1:31:23", registered: true },
          { name: "小平敦之", leg: 4, rank: 4, time: "33:24", teamRank: 1, teamTime: "2:04:47", registered: true },
          { name: "鈴木琉胤", leg: 5, rank: 1, time: "34:31", teamRank: 1, teamTime: "2:39:18", registered: true },
          { name: "堀野正太", leg: 6, rank: 3, time: "36:55", teamRank: 1, teamTime: "3:16:13", registered: true },
          { name: "山口竣平", leg: 7, rank: 3, time: "50:58", teamRank: 1, teamTime: "4:07:11", registered: true },
          { name: "工藤慎作", leg: 8, rank: 1, time: "56:20", teamRank: 1, teamTime: "5:03:31", registered: true }
        ]
      },
      {
        id: "kokugakuin", rank: 2, time: "5:07:05",
        legs: [
          { name: "尾熊迅斗", leg: 1, rank: 13, time: "27:55", teamRank: 13, teamTime: "27:55", registered: true },
          { name: "浅野結太", leg: 2, rank: 5, time: "31:21", teamRank: 5, teamTime: "59:16", registered: true },
          { name: "辻原輝", leg: 3, rank: 6, time: "33:52", teamRank: 3, teamTime: "1:33:08", registered: true },
          { name: "飯國新太", leg: 4, rank: 1, time: "33:15", teamRank: 2, teamTime: "2:06:23", registered: true },
          { name: "鼻野木悠翔", leg: 5, rank: 2, time: "35:34", teamRank: 2, teamTime: "2:41:57", registered: true },
          { name: "吉田蔵之介", leg: 6, rank: 1, time: "36:41", teamRank: 2, teamTime: "3:18:38", registered: true },
          { name: "野中恒亨", leg: 7, rank: 4, time: "51:07", teamRank: 2, teamTime: "4:09:45", registered: true },
          { name: "髙石樹", leg: 8, rank: 3, time: "57:20", teamRank: 2, teamTime: "5:07:05", registered: true }
        ]
      },
      {
        id: "soka", rank: 3, time: "5:09:28",
        legs: [
          { name: "田村幸太", leg: 1, rank: 11, time: "27:54", teamRank: 11, teamTime: "27:54", registered: true },
          { name: "織橋巧", leg: 2, rank: 9, time: "31:57", teamRank: 10, teamTime: "59:51", registered: true },
          { name: "菅野元太", leg: 3, rank: 12, time: "34:37", teamRank: 11, teamTime: "1:34:28", registered: true },
          { name: "小池莉希", leg: 4, rank: 2, time: "33:18", teamRank: 9, teamTime: "2:07:46", registered: true },
          { name: "村上遵世", leg: 5, rank: 8, time: "36:16", teamRank: 8, teamTime: "2:44:02", registered: true },
          { name: "榎木凜太朗", leg: 6, rank: 6, time: "37:18", teamRank: 8, teamTime: "3:21:20", registered: true },
          { name: "スティーブン・ムチーニ", leg: 7, rank: 2, time: "50:48", teamRank: 5, teamTime: "4:12:08", registered: true },
          { name: "山口翔輝", leg: 8, rank: 3, time: "57:20", teamRank: 3, teamTime: "5:09:28", registered: true }
        ]
      },
      {
        id: "aoyama", rank: 4, time: "5:10:16",
        legs: [
          { name: "椙山一颯", leg: 1, rank: 1, time: "27:45", teamRank: 1, teamTime: "27:45", registered: true },
          { name: "石川浩輝", leg: 2, rank: 10, time: "31:58", teamRank: 9, teamTime: "59:43", registered: true },
          { name: "松田煌希", leg: 3, rank: 5, time: "33:50", teamRank: 8, teamTime: "1:33:33", registered: true },
          { name: "黒田然", leg: 4, rank: 5, time: "33:27", teamRank: 4, teamTime: "2:07:00", registered: true },
          { name: "小河原陽琉", leg: 5, rank: 3, time: "35:36", teamRank: 4, teamTime: "2:42:36", registered: true },
          { name: "飯田翔大", leg: 6, rank: 4, time: "36:58", teamRank: 3, teamTime: "3:19:34", registered: true },
          { name: "平松享祐", leg: 7, rank: 7, time: "51:59", teamRank: 3, teamTime: "4:11:33", registered: true },
          { name: "鳥井健太", leg: 8, rank: 10, time: "58:43", teamRank: 4, teamTime: "5:10:16", registered: true }
        ]
      },
      {
        id: "chuo", rank: 5, time: "5:11:29",
        legs: [
          { name: "簡子傑", leg: 1, rank: 4, time: "27:49", teamRank: 4, teamTime: "27:49", registered: false },
          { name: "栗村凌", leg: 2, rank: 13, time: "32:42", teamRank: 12, teamTime: "1:00:31", registered: true },
          { name: "佐藤大介", leg: 3, rank: 3, time: "33:45", teamRank: 10, teamTime: "1:34:16", registered: true },
          { name: "柴田大地", leg: 4, rank: 9, time: "34:12", teamRank: 11, teamTime: "2:08:28", registered: true },
          { name: "三宅悠斗", leg: 5, rank: 5, time: "35:41", teamRank: 10, teamTime: "2:44:09", registered: true },
          { name: "並川颯太", leg: 6, rank: 2, time: "36:54", teamRank: 6, teamTime: "3:21:03", registered: true },
          { name: "岡田開成", leg: 7, rank: 5, time: "51:44", teamRank: 6, teamTime: "4:12:47", registered: true },
          { name: "藤田大智", leg: 8, rank: 9, time: "58:42", teamRank: 5, teamTime: "5:11:29", registered: true }
        ]
      },
      {
        id: "komazawa", rank: 6, time: "5:11:29",
        legs: [
          { name: "上岡煌", leg: 1, rank: 3, time: "27:48", teamRank: 3, teamTime: "27:48", registered: true },
          { name: "鈴木大翔", leg: 2, rank: 3, time: "30:57", teamRank: 3, teamTime: "58:45", registered: true },
          { name: "牟田凜太", leg: 3, rank: 6, time: "33:52", teamRank: 2, teamTime: "1:32:37", registered: true },
          { name: "池谷陸斗", leg: 4, rank: 10, time: "34:14", teamRank: 3, teamTime: "2:06:51", registered: true },
          { name: "植阪嶺児", leg: 5, rank: 4, time: "35:38", teamRank: 3, teamTime: "2:42:29", registered: true },
          { name: "菅谷希弥", leg: 6, rank: 8, time: "37:25", teamRank: 4, teamTime: "3:19:54", registered: false },
          { name: "桑田駿介", leg: 7, rank: 6, time: "51:47", teamRank: 4, teamTime: "4:11:41", registered: true },
          { name: "新谷倖生", leg: 8, rank: 13, time: "59:48", teamRank: 6, teamTime: "5:11:29", registered: true }
        ]
      },
      {
        id: "daito", rank: 7, time: "5:11:32",
        legs: [
          { name: "近江亮", leg: 1, rank: 9, time: "27:54", teamRank: 9, teamTime: "27:54", registered: true },
          { name: "大濱逞真", leg: 2, rank: 8, time: "31:43", teamRank: 8, teamTime: "59:37", registered: true },
          { name: "上田翔大", leg: 3, rank: 2, time: "33:44", teamRank: 6, teamTime: "1:33:21", registered: true },
          { name: "菅﨑大翔", leg: 4, rank: 6, time: "33:52", teamRank: 5, teamTime: "2:07:13", registered: true },
          { name: "棟方一楽", leg: 5, rank: 7, time: "36:01", teamRank: 5, teamTime: "2:43:14", registered: true },
          { name: "エヴァンス・キプロップ", leg: 6, rank: 9, time: "37:51", teamRank: 7, teamTime: "3:21:05", registered: false },
          { name: "藤原幹大", leg: 7, rank: 10, time: "52:21", teamRank: 8, teamTime: "4:13:26", registered: true },
          { name: "松浦輝仁", leg: 8, rank: 5, time: "58:06", teamRank: 7, teamTime: "5:11:32", registered: true }
        ]
      },
      {
        id: "teikyo", rank: 8, time: "5:12:02",
        legs: [
          { name: "松尾航希", leg: 1, rank: 5, time: "27:49", teamRank: 5, teamTime: "27:49", registered: true },
          { name: "楠岡由浩", leg: 2, rank: 1, time: "30:51", teamRank: 2, teamTime: "58:40", registered: true },
          { name: "松井一", leg: 3, rank: 10, time: "34:28", teamRank: 4, teamTime: "1:33:08", registered: true },
          { name: "廣田陸", leg: 4, rank: 11, time: "34:15", teamRank: 7, teamTime: "2:07:23", registered: true },
          { name: "浅野智仁", leg: 5, rank: 9, time: "36:18", teamRank: 7, teamTime: "2:43:41", registered: true },
          { name: "原悠太", leg: 6, rank: 5, time: "37:15", teamRank: 5, teamTime: "3:20:56", registered: true },
          { name: "谷口颯太", leg: 7, rank: 9, time: "52:15", teamRank: 7, teamTime: "4:13:11", registered: true },
          { name: "浅川侑大", leg: 8, rank: 11, time: "58:51", teamRank: 8, teamTime: "5:12:02", registered: true }
        ]
      },
      {
        id: "juntendo", rank: 9, time: "5:12:20",
        legs: [
          { name: "大野聖登", leg: 1, rank: 7, time: "27:50", teamRank: 7, teamTime: "27:50", registered: false },
          { name: "吉岡大翔", leg: 2, rank: 7, time: "31:39", teamRank: 7, teamTime: "59:29", registered: true },
          { name: "池間凛斗", leg: 3, rank: 4, time: "33:47", teamRank: 5, teamTime: "1:33:16", registered: true },
          { name: "今井悠貴", leg: 4, rank: 8, time: "34:10", teamRank: 8, teamTime: "2:07:26", registered: true },
          { name: "山本悠", leg: 5, rank: 6, time: "35:49", teamRank: 6, teamTime: "2:43:15", registered: true },
          { name: "永原颯磨", leg: 6, rank: 14, time: "38:18", teamRank: 10, teamTime: "3:21:33", registered: true },
          { name: "玉目陸", leg: 7, rank: 8, time: "52:09", teamRank: 9, teamTime: "4:13:42", registered: true },
          { name: "小林侑世", leg: 8, rank: 8, time: "58:38", teamRank: 9, teamTime: "5:12:20", registered: true }
        ]
      },
      {
        id: "nihon", rank: 10, time: "5:14:03",
        legs: [
          { name: "首藤海翔", leg: 1, rank: 6, time: "27:49", teamRank: 6, teamTime: "27:49", registered: true },
          { name: "天野啓太", leg: 2, rank: 15, time: "32:44", teamRank: 13, teamTime: "1:00:33", registered: true },
          { name: "後藤玄樹", leg: 3, rank: 13, time: "34:48", teamRank: 13, teamTime: "1:35:21", registered: true },
          { name: "山口聡太", leg: 4, rank: 13, time: "34:40", teamRank: 14, teamTime: "2:10:01", registered: true },
          { name: "橋本櫂知", leg: 5, rank: 14, time: "36:42", teamRank: 14, teamTime: "2:46:43", registered: true },
          { name: "石川悠斗", leg: 6, rank: 13, time: "38:17", teamRank: 14, teamTime: "3:25:00", registered: true },
          { name: "シャドラック・キップケメイ", leg: 7, rank: 1, time: "49:45", teamRank: 10, teamTime: "4:14:45", registered: true },
          { name: "長澤辰朗", leg: 8, rank: 12, time: "59:18", teamRank: 10, teamTime: "5:14:03", registered: true }
        ]
      },
      {
        id: "tokai", rank: 11, time: "5:15:34",
        legs: [
          { name: "矢口陽太", leg: 1, rank: 12, time: "27:54", teamRank: 12, teamTime: "27:54", registered: true },
          { name: "永本脩", leg: 2, rank: 4, time: "31:12", teamRank: 4, teamTime: "59:06", registered: true },
          { name: "平井璃空", leg: 3, rank: 14, time: "34:51", teamRank: 9, teamTime: "1:33:57", registered: true },
          { name: "松山優太", leg: 4, rank: 12, time: "34:22", teamRank: 10, teamTime: "2:08:19", registered: true },
          { name: "松山唯人", leg: 5, rank: 12, time: "36:40", teamRank: 11, teamTime: "2:44:59", registered: true },
          { name: "佐野鈴太", leg: 6, rank: 10, time: "38:04", teamRank: 11, teamTime: "3:23:03", registered: true },
          { name: "中野純平", leg: 7, rank: 16, time: "54:16", teamRank: 12, teamTime: "4:17:19", registered: true },
          { name: "南坂柚汰", leg: 8, rank: 6, time: "58:15", teamRank: 11, teamTime: "5:15:34", registered: true }
        ]
      },
      {
        id: "kanagawa", rank: 12, time: "5:15:49",
        legs: [
          { name: "北村海智", leg: 1, rank: 10, time: "27:54", teamRank: 10, teamTime: "27:54", registered: true },
          { name: "上田航大", leg: 2, rank: 6, time: "31:30", teamRank: 6, teamTime: "59:24", registered: true },
          { name: "平川瑠星", leg: 3, rank: 8, time: "33:59", teamRank: 7, teamTime: "1:33:23", registered: true },
          { name: "山崎碧葉", leg: 4, rank: 7, time: "34:00", teamRank: 6, teamTime: "2:07:23", registered: true },
          { name: "新妻昂己", leg: 5, rank: 12, time: "36:40", teamRank: 9, teamTime: "2:44:03", registered: true },
          { name: "新妻玲旺", leg: 6, rank: 7, time: "37:23", teamRank: 9, teamTime: "3:21:26", registered: true },
          { name: "大岩蓮", leg: 7, rank: 12, time: "53:44", teamRank: 11, teamTime: "4:15:10", registered: true },
          { name: "花井創", leg: 8, rank: 14, time: "1:00:39", teamRank: 12, teamTime: "5:15:49", registered: true }
        ]
      },
      {
        id: "chuo-gakuin", rank: 13, time: "5:16:25",
        legs: [
          { name: "米田昂太", leg: 1, rank: 8, time: "27:52", teamRank: 8, teamTime: "27:52", registered: true },
          { name: "市川大世", leg: 2, rank: 11, time: "32:03", teamRank: 11, teamTime: "59:55", registered: true },
          { name: "長部虎太郎", leg: 3, rank: 11, time: "34:36", teamRank: 12, teamTime: "1:34:31", registered: true },
          { name: "長友英吾", leg: 4, rank: 15, time: "34:50", teamRank: 13, teamTime: "2:09:21", registered: true },
          { name: "一ノ瀬慎太", leg: 5, rank: 11, time: "36:38", teamRank: 13, teamTime: "2:45:59", registered: true },
          { name: "徳善龍", leg: 6, rank: 15, time: "38:41", teamRank: 13, teamTime: "3:24:40", registered: true },
          { name: "林愛斗", leg: 7, rank: 11, time: "53:19", teamRank: 13, teamTime: "4:17:59", registered: true },
          { name: "小川優晴", leg: 8, rank: 7, time: "58:26", teamRank: 13, teamTime: "5:16:25", registered: true }
        ]
      },
      {
        id: "yamanashi", rank: 14, time: "5:16:40",
        legs: [
          { name: "和田瑛登", leg: 1, rank: 16, time: "28:01", teamRank: 16, teamTime: "28:01", registered: true },
          { name: "占部大和", leg: 2, rank: 16, time: "32:54", teamRank: 14, teamTime: "1:00:55", registered: true },
          { name: "松岡一星", leg: 3, rank: 15, time: "34:58", teamRank: 15, teamTime: "1:35:53", registered: true },
          { name: "傳法谷元", leg: 4, rank: 17, time: "35:12", teamRank: 15, teamTime: "2:11:05", registered: true },
          { name: "高橋楓河", leg: 5, rank: 15, time: "36:49", teamRank: 15, teamTime: "2:47:54", registered: true },
          { name: "綱本幸栄", leg: 6, rank: 11, time: "38:14", teamRank: 15, teamTime: "3:26:08", registered: true },
          { name: "平井翼", leg: 7, rank: 14, time: "54:03", teamRank: 15, teamTime: "4:20:11", registered: true },
          { name: "ブライアン・キピエゴ", leg: 8, rank: 2, time: "56:29", teamRank: 14, teamTime: "5:16:40", registered: true }
        ]
      },
      {
        id: "toyo", rank: 15, time: "5:19:51",
        legs: [
          { name: "林柚杏", leg: 1, rank: 17, time: "28:01", teamRank: 17, teamTime: "28:01", registered: true },
          { name: "内堀勇", leg: 2, rank: 21, time: "33:20", teamRank: 18, teamTime: "1:01:21", registered: true },
          { name: "松井海斗", leg: 3, rank: 9, time: "34:27", teamRank: 14, teamTime: "1:35:48", registered: true },
          { name: "宮崎優", leg: 4, rank: 3, time: "33:20", teamRank: 12, teamTime: "2:09:08", registered: true },
          { name: "迎暖人", leg: 5, rank: 10, time: "36:36", teamRank: 12, teamTime: "2:45:44", registered: true },
          { name: "倉本晃羽", leg: 6, rank: 11, time: "38:14", teamRank: 12, teamTime: "3:23:58", registered: true },
          { name: "馬場大翔", leg: 7, rank: 15, time: "54:04", teamRank: 14, teamTime: "4:18:02", registered: true },
          { name: "薄根大河", leg: 8, rank: 23, time: "1:01:49", teamRank: 15, teamTime: "5:19:51", registered: true }
        ]
      }
    ]
  }
];
