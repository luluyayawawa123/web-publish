# 节奏天国页面维护

主路径为：总导航 → 游戏介绍文章 → 各版本下载页。页面地址保持稳定，旧链接继续有效。

| 层级 | 页面 | 文件 |
| --- | --- | --- |
| 一级 | 总导航 | `index.html` |
| 二级 | 游戏介绍与四平台版本选择 | `rhythm-tengoku-native-port.html` |
| 三级 | Windows 高清版（推荐） | `rhythm-tengoku-hd-windows/index.html` |
| 三级 | Windows 普通版 | `rhythm-tengoku-windows/index.html` |
| 三级 | 安卓版 | `rhythm-tengoku-android/index.html` |
| 三级 | Mac 版 | `rhythm-tengoku-mac/index.html` |
| 三级 | PSP 版 | `rhythm-tengoku-psp/index.html` |

Windows 用户优先推荐高清版：同一安装包已包含高清与原版美术，可在设置中切换。普通版作为旧版本下载保留，不再作为 Windows 的默认推荐。安卓、Mac、PSP 当前仍是各自的原版美术版本，不写成已推出高清版。

介绍文章先讲玩法与移植版内容，下载入口集中在下方四个平台栏目。Windows 高清版及双美术模式只在 Windows 栏目说明，不在文章上方重复增加推荐框或下载按钮。

一级首页为个人博客，列表中每篇文章或专题只显示一个标题链接。新增 HTML 文章时，在 `index.html` 的 `<nav>` 内加一行 `<a href="example.html">文章标题</a>`，换成实际文件路径和标题即可。首页使用系统字体，所有资源均放在站内。

跑步书架指向 `running-books.html`，节奏天国指向介绍文章。首页不放任何三级下载链接，也不加载游戏导航样式。首页内容与样式分别维护在 `index.html` 和 `home.css`。

游戏介绍文章和五个下载页的底部导航顺序一致，依次为返回总导航、游戏介绍、Windows 高清版（推荐）、Windows 普通版、安卓版、Mac 版、PSP 版。文章和下载页顶部统一使用“返回总导航”，下载页同时提供返回“游戏介绍”的链接。

游戏导航的唯一维护位置为 `scripts/rhythm-tengoku-navigation.cjs`；样式在 `rhythm-tengoku-navigation.css`。运行 `node scripts/rhythm-tengoku-navigation.cjs`，同步生成这六个页面的静态导航。首页仅作为“返回总导航”的目标，生成器跳过首页。浏览器无需执行脚本。重复运行不会产生重复导航；手工更新正文、截图和下载信息不受影响。

Windows 高清页的游戏工程生成器也调用同一个导航模块，避免重新生成页面后恢复旧名称或顺序。下载按钮、版本号、各平台安装包与校验文件不属于导航生成范围。高清版仍使用 GitHub Release 原始下载及现有国内备用入口，不恢复 Pages 安装包托管。

两台电脑维护前先同步远端，再改页面和提交；不要把另一台电脑未提交的更改覆盖掉。
