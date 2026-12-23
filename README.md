# 手感补完计划

PC 游戏中文支持与 DualSense（DS5）体验资料索引，可按游戏名查找中文补丁、原生手柄支持和相关 MOD。条目提供原作者或官方来源链接；本项目不托管游戏或 MOD 文件。

## 在线查看

打开 [手感补完计划在线目录](https://gufifbdb.github.io/shougan-buwan-jihua/)，可搜索游戏名、别名、MOD 名称和作者，切换中文支持或 DS5 支持分类，并按 A–Z 首字母筛选子类。

## 离线查看

1. 在 [GitHub 仓库](https://github.com/gufifbdb/shougan-buwan-jihua)选择 **Code → Download ZIP**，下载并解压。
2. 双击解压目录中的 `index.html`，即可在浏览器中离线浏览；无需安装依赖或启动服务器。

## 本地构建

修改资料或页面后，需要 Node.js 20 或更新版本。在项目根目录运行：

```powershell
node scripts/build.mjs
```

命令会根据 `data/catalog.json` 和 `site/` 中的页面文件重新生成根目录 `index.html`。

## 资料与贡献

游戏资料保存在 `data/catalog.json`。DS5 的自适应扳机与触觉反馈分别记录；只有来源明确说明时才标为支持或不支持。收录范围、字段规则和投稿要求见 [`CONTRIBUTING.md`](CONTRIBUTING.md)。欢迎通过 [Issue](https://github.com/gufifbdb/shougan-buwan-jihua/issues) 提供线索，或提交 [Pull Request](https://github.com/gufifbdb/shougan-buwan-jihua/pulls)。

中文补丁和翻译修正卡片统一显示 **中文支持** 标签；DS5 条目沿用 **原生支持** 或 **MOD 支持** 标签。全部列表、分类列表和搜索结果均保留类型标记。

## 许可

项目代码与文档采用 MIT 许可（见 [`LICENSE`](LICENSE)）；项目自编目录说明按有限权利范围采用 CC BY 4.0（见 [`LICENSE-DATA.md`](LICENSE-DATA.md)）。这些许可不覆盖第三方游戏、MOD 文件、图片或其他材料。
