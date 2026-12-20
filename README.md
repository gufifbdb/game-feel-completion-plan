# 手感补完计划

PC 游戏基础体验资料库，包含 **中文支持** 和 **DS5 支持**。中文支持保留资料类型作内部标记；DS5 条目可在页面上按 **原生支持** 或 **MOD 支持** 分类查看。

2026-12-20 目录去重：合并死亡搁浅2的重复原生记录并保留搜索别名，现为261条（中文支持40、DS5原生188、DS5 MOD 33）。不同MOD与跨板块同名记录保留。脚本语法、离线构建、ID及原生名称/别名唯一性、模拟DOM分类与搜索测试通过；未做真实浏览器复验。

## 本机打开

双击 `index.html` 即可查看当前版本。资料更新后在项目目录运行：

```powershell
node scripts/build.mjs
```

构建需要 Node.js 20 或更新版本。不安装依赖、不启动服务器，也不联网；生成的根目录 `index.html` 是可单独复制和离线打开的自包含网页。

## 修改资料

资料保存在 `data/catalog.json`，页面文件在 `site/`。中文支持和 DS5 MOD 卡片突出显示游戏名，并以“MOD：”标出具体 MOD 名称；卡片显示作者和原始来源链接。DS5 页面可按“原生支持”或“MOD 支持”分类查看，卡片只标注已明确支持的自适应扳机和触觉反馈。原生条目只显示游戏名与已确认的功能标记。目录中的 `id`、`section`、`kind` 用于稳定标识和内部分类；`gameAliases` 用于中英文搜索，不会显示在卡片上。

分类值：

- `section: zh` 表示中文支持；`kind: patch` 和 `translation-fix` 只作内部标记。
- `section: ds5` 表示 DS5 支持；`kind: native` 归入“原生支持”子类，其他 DS5 类型归入“MOD 支持”子类。子类在页面顶部筛选，具体卡片不重复显示类型徽章。

`title` 填写原发布页上的具体 MOD 名称，不用“简体中文补丁”等泛称代替。`features` 对每条 DS5 记录分别填写 `adaptiveTriggers` 和 `haptics`，可用值为 `supported`、`unsupported`、`unknown`。仅在来源明确说明时填写“支持”或“不支持”；未说明时保留 `unknown`，页面不显示该功能标签，不用标题或评分推断。原生卡片只显示游戏名和已确认的功能标记。来源链接可使用 Nexus Mods、GitHub、Steam 创意工坊、小黑盒、Gitee 项目页或 B 站文章；这些链接只作来源索引，不代表平台背书。不收录无关博客或视频主页。同一作品有作者发布的 Steam 创意工坊版本时，优先将工坊链接放在 `links` 第一项；GitHub 使用项目主页，不直接链接 Releases。没有符合条件的来源时，`links` 可以为空数组，页面不显示链接。不要把来源内容、MOD 文件或图片复制进目录，也不要推测作者和作品名称。

## 作者回查范围

2026-12-16 按已收录作者检查了 GitHub 公开仓库和 Nexus Mods 作者作品索引。GitHub 仓库已按页核对；Nexus 作者列表受 Cloudflare 挑战限制，无法确认完整列表和页数。本目录只代表本次能从作品页或项目 README 核实的条目，不保证覆盖作者的全部作品。

## 社区协作

`.github/ISSUE_TEMPLATE/` 和 `.github/PULL_REQUEST_TEMPLATE.md` 提供投稿模板。玩家可通过 [GitHub Issue](https://github.com/gufifbdb/game-feel-completion-plan/issues) 投稿，贡献者可通过 [Pull Request](https://github.com/gufifbdb/game-feel-completion-plan/pulls) 补充目录；合并前需核对作者与原链接。项目公开仓库地址：[gufifbdb/game-feel-completion-plan](https://github.com/gufifbdb/game-feel-completion-plan)。目前已发布仓库源码与离线网页，GitHub Pages 尚未启用。

静态页面可免费使用 GitHub Pages，无需购买服务器。公开仓库开启 Pages 后可使用 `https://用户名.github.io/仓库名/` 项目站地址；自定义域名可选。上线前应根据 GitHub 当前条款确认项目符合 Pages 使用范围。

## 内容权利与许可

网站代码和配套项目文档采用 MIT 许可，见 [`LICENSE`](LICENSE)。项目自编目录说明，以及在项目确有权授权的范围内适用的目录选择与编排，采用 CC BY 4.0，见 [`LICENSE-DATA.md`](LICENSE-DATA.md)。目录推荐署名为“手感补完计划贡献者”。生成的 `index.html` 同时包含网站代码和目录内容，分别按上述许可适用。投稿者保留其作品权利；被采纳的原创目录文字按 CC BY 4.0 提交。

许可不覆盖第三方游戏或 MOD 文件、图片、商标、作者原文、来源页面内容或其权利；也不声称拥有单条事实或第三方材料的权利。CC BY 4.0 仅适用于项目有权授权且相关法律承认的原创表达或数据库权利。

目录只保存指向原作者项目或文章的普通来源链接，不复制、托管或框入第三方内容；链接不代表来源平台或作者为本站背书。Nexus Mods 的服务条款当前无法自动读取，其他平台的规则也未逐站完整核验，因此本站不声称这些平台已认可站外链接。投稿前应确认链接公开可访问，并遵守来源页与平台规则；作者未提供明确许可证的作品只作来源索引，不复制或托管其文件。

## 目录结构

```text
data/catalog.json                 游戏资料
LICENSE                           网站代码和配套项目文档：MIT
LICENSE-DATA.md                   自编目录说明：CC BY 4.0（有限权利范围）
site/index.template.html          页面模板
site/styles.css                   页面样式
site/app.js                       搜索、分类导航和卡片展示
scripts/build.mjs                 生成自包含 index.html
.github/ISSUE_TEMPLATE/           Issue 投稿模板
.github/PULL_REQUEST_TEMPLATE.md  PR 模板
```
