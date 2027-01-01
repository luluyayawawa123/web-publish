// 学年取自日本电视台各届分区表，按该届、该区 HAKONE_SPLITS.rows 的队伍顺序排列。
// 学联表核对学校、选手和成绩。「博四」与「硕二」分别指博士四年级、硕士二年级。
window.HAKONE_GRADES = {
  100: {
    1: [3,4,4,4,2,1,4,1,2,4,4,2,3,3,4,4,4,3,2,1,4,4,2],
    2: [4,2,1,2,2,4,3,1,3,2,4,1,4,3,3,3,4,3,4,4,2,4,3],
    3: [3,2,2,3,3,2,4,4,2,2,2,1,3,4,2,4,4,4,2,4,1,4,4],
    4: [4,2,4,4,1,3,4,2,3,3,1,4,4,3,3,1,2,4,2,2,2,2,4],
    5: [3,4,4,2,1,2,3,4,4,4,4,2,1,2,2,4,3,3,3,4,4,4,2],
    6: [3,2,3,2,3,1,4,1,3,4,2,4,3,1,3,4,2,2,2,2,3,1,2],
    7: [4,4,3,2,4,2,3,2,1,4,3,3,1,4,2,2,3,2,4,1,4,2,3],
    8: [2,4,1,4,2,2,1,1,3,2,1,3,3,3,3,2,4,3,2,2,2,2,3],
    9: [4,4,3,3,4,1,3,3,4,3,2,2,4,2,4,3,3,2,2,4,2,2,2],
    10: [2,3,4,2,2,4,3,4,4,2,2,3,1,4,3,2,3,4,2,1,1,4,1]
  },
  101: {
    1: [3,3,3,3,3,2,3,1,4,3,4,4,4,4,4,3,4,2,4,3,2],
    2: [3,2,3,4,4,4,4,4,3,3,3,3,2,4,1,1,2,3,3,4,3],
    3: [2,2,4,1,1,4,4,4,4,3,2,4,4,4,2,1,3,3,3,3,3],
    4: [3,4,3,1,3,2,4,4,3,3,4,4,3,4,4,3,4,2,3,3,2],
    5: [4,4,2,3,1,3,3,4,1,3,4,4,1,2,3,2,3,1,2,1,1],
    6: [4,4,3,2,2,1,3,2,3,3,2,2,3,4,1,2,4,3,2,3,4],
    7: [4,3,1,4,2,2,1,2,4,4,4,1,3,3,4,2,2,4,1,2,2],
    8: [3,2,4,1,4,1,3,2,4,3,4,4,4,3,4,3,3,3,1,4,4],
    9: [4,2,4,3,4,3,3,4,4,3,3,4,4,3,1,3,"博四",4,4,4,3],
    10: [1,2,2,4,2,2,2,3,2,1,2,3,3,3,3,3,4,2,2,2,4]
  },
  102: {
    1: [4,3,3,2,4,3,3,2,4,2,3,4,4,4,4,2,2,3,2,3,4],
    2: [4,4,4,2,3,4,3,3,3,3,2,3,3,4,4,3,4,4,3,4,3],
    3: [3,2,4,2,3,1,3,4,4,4,3,4,4,4,3,4,2,2,1,3,4],
    4: [2,1,3,4,3,2,3,2,4,3,3,2,3,3,4,"硕二",4,2,2,3,4],
    5: [4,3,3,1,4,3,3,4,4,3,2,4,4,3,2,4,3,1,1,3,3],
    6: [1,3,2,3,4,4,2,3,3,4,3,3,2,4,3,2,3,3,2,2,4],
    7: [2,4,2,4,4,2,2,4,3,4,4,3,4,4,3,4,4,2,4,1,2],
    8: [4,2,2,1,2,3,4,1,2,4,4,4,4,4,4,3,2,2,2,2,4],
    9: [4,1,4,3,4,3,2,2,4,4,2,4,2,3,2,4,3,3,2,4,4],
    10: [2,2,2,2,4,4,4,4,3,3,4,1,4,4,4,1,3,3,2,1,4]
  }
};

window.HAKONE_GRADE_SOURCES = {
  100: {
    1: "https://www.ntv.co.jp/hakone/backnumber/100/team_kukan/1.html",
    2: "https://www.ntv.co.jp/hakone/backnumber/100/team_kukan/2.html",
    3: "https://www.ntv.co.jp/hakone/backnumber/100/team_kukan/3.html",
    4: "https://www.ntv.co.jp/hakone/backnumber/100/team_kukan/4.html",
    5: "https://www.ntv.co.jp/hakone/backnumber/100/team_kukan/5.html",
    6: "https://www.ntv.co.jp/hakone/backnumber/100/team_kukan/6.html",
    7: "https://www.ntv.co.jp/hakone/backnumber/100/team_kukan/7.html",
    8: "https://www.ntv.co.jp/hakone/backnumber/100/team_kukan/8.html",
    9: "https://www.ntv.co.jp/hakone/backnumber/100/team_kukan/9.html",
    10: "https://www.ntv.co.jp/hakone/backnumber/100/team_kukan/10.html"
  },
  101: {
    1: "https://www.ntv.co.jp/hakone/backnumber/101/team_kukan/1.html",
    2: "https://www.ntv.co.jp/hakone/backnumber/101/team_kukan/2.html",
    3: "https://www.ntv.co.jp/hakone/backnumber/101/team_kukan/3.html",
    4: "https://www.ntv.co.jp/hakone/backnumber/101/team_kukan/4.html",
    5: "https://www.ntv.co.jp/hakone/backnumber/101/team_kukan/5.html",
    6: "https://www.ntv.co.jp/hakone/backnumber/101/team_kukan/6.html",
    7: "https://www.ntv.co.jp/hakone/backnumber/101/team_kukan/7.html",
    8: "https://www.ntv.co.jp/hakone/backnumber/101/team_kukan/8.html",
    9: "https://www.ntv.co.jp/hakone/backnumber/101/team_kukan/9.html",
    10: "https://www.ntv.co.jp/hakone/backnumber/101/team_kukan/10.html"
  },
  102: {
    1: "https://www.ntv.co.jp/hakone/backnumber/102/team_kukan/1.html",
    2: "https://www.ntv.co.jp/hakone/backnumber/102/team_kukan/2.html",
    3: "https://www.ntv.co.jp/hakone/backnumber/102/team_kukan/3.html",
    4: "https://www.ntv.co.jp/hakone/backnumber/102/team_kukan/4.html",
    5: "https://www.ntv.co.jp/hakone/backnumber/102/team_kukan/5.html",
    6: "https://www.ntv.co.jp/hakone/backnumber/102/team_kukan/6.html",
    7: "https://www.ntv.co.jp/hakone/backnumber/102/team_kukan/7.html",
    8: "https://www.ntv.co.jp/hakone/backnumber/102/team_kukan/8.html",
    9: "https://www.ntv.co.jp/hakone/backnumber/102/team_kukan/9.html",
    10: "https://www.ntv.co.jp/hakone/backnumber/102/team_kukan/10.html"
  }
};
