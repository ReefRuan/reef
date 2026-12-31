# ReeF · 文字空间

[阅读博客](https://reefruan.github.io/reef/) · 支持 Markdown、独立文章链接、章节导航与标题检索的静态博客。

使用 Node.js 22。运行 `npm ci` 安装构建依赖，`npm run build` 生成静态站点，`npm run preview` 用 Python 3 在本机预览。

## 发布

在 `posts/` 中放入公开 Markdown 文件。文件名使用小写英文、数字和连字符，对应文章的固定地址。文首填写 YAML 元数据，包含 `title`、`date`（YYYY-MM-DD）、`published: true`，可选 `tags` 字符串数组。日期用于排序。正文支持可信 HTML。

本站 GitHub Pages 从 main 分支的 `docs/` 发布。改稿后重新构建，一起提交文章和生成的页面。请勿在 docs 中手工保存文件，构建会重建该目录。

仓库公开，所有已提交的源文件均可见。未公开的稿件请保存在仓库外或已忽略的 drafts 目录。

## 许可

站点代码采用 MIT 许可。文章、图片及其他创作内容保留各自权利，除非另有说明。
