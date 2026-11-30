# 成人百科介绍页 — 深色杂志风

本版是独立的新布局，保留文件。官网入口：https://chengrenbaike.com/

## 文件
- index.html：页面结构、正文、七大内容分类与十条 FAQ
- css/styles.css：全部页面样式、配色与响应式断点
- js/main.js：手机目录、分类切换、FAQ 主题筛选、目录状态与回顶入口
- img/favicon.svg：站点图标
- README.md：本说明

## 预览与部署
解压后直接双击 index.html。请保持 css、js、img 三个文件夹与 index.html 的相对位置。
部署时把整套文件上传到静态网站目录。无需安装、打包构建或任何 API 密钥。
所有文件为 UTF-8，无第三方字体、脚本和图片服务依赖。

## 修改
- 改文案：编辑 index.html。
- 改色彩：编辑 css/styles.css 顶部 :root 中的变量。
- 改交互：编辑 js/main.js。
- 改官网：全局替换 https://chengrenbaike.com/ 。
- 增加分类：同步添加 category-tab 与 category-panel，并保持 data-category 与 data-panel 一致。
- FAQ 主题：details 的 data-topic 使用 basics、usage、links，对应三个筛选分组。

## 本版布局
桌面侧边目录、双栏大标题、浅色网站定位说明、七类交互索引、不规则价值卡片、分栏使用场景、两列 FAQ、结尾官网入口。
手机端转换为抽屉目录、单列正文与可横向滚动的分类按钮。
分类支持方向键、Home、End；导航支持 Escape；FAQ 使用原生 details/summary。
关闭 JavaScript 时，全部分类正文与 FAQ 仍可直接阅读。
关闭动画偏好会停止平滑滚动；另有基础打印样式。

## 内容与 SEO
定位沿用项目已确认的“成人内容品牌与作品资料库 + 分类导航”，不提供视频播放或资源下载。
本版不增加未经核实的收录量、用户量、合作背书或收费承诺。全部官网按钮使用主域名。
包含单一 H1、分层标题、title、description 与基础 Open Graph 字段。
请在最终发布地址确定后补充 canonical、og:url 和分享图。

