# 文档资料库

这个项目使用 Astro、Starlight 和 Pagefind，将 Markdown 文件发布成可以按目录浏览、搜索正文的静态网站。

## 添加资料

把现有 `.md` 文件和原目录结构复制到 `src/content/docs/`。左侧导航会按文件夹生成，首页会给出各一级目录的入口。项目里的 `使用指南` 与 `参考资料` 是示例目录，可以替换为自己的资料。保留根目录的 `index.mdx` 作为首页。

Markdown 可以直接使用文件名作为标题。有 YAML `title` 的文档优先采用原有标题。相对路径引用的图片可以与 Markdown 一起搬入，保持它们原来的位置关系。跨文档链接应指向生成后的页面地址，建议在部署预览中检查原文档里的链接与附件。

## 本地预览

使用 Node.js 24 LTS 或更高版本，在本目录运行以下命令。生产构建会生成 Site Search 索引，可以在预览中检查完整搜索功能。

```sh
npm ci
npm run build
npm run preview
```

终端会输出预览地址。编辑文档时可以用 `npm run dev` 实时预览页面。

## 发布到 GitHub Pages

1. 将本目录的内容放在 GitHub 仓库根目录，保留 `.github/workflows/deploy.yml` 和 `package-lock.json`。
2. 在仓库的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 打开 **Actions → 部署资料库 → Run workflow** 首次发布。此后推送到 `main` 会自动构建和发布。若仓库使用其他发布分支，可以更新工作流中的 `branches`。

工作流会读取 GitHub Pages 的站点地址和路径前缀。发布完成后，在 **Settings → Pages** 查看访问地址。发布前请确认站点的可见性。仓库与 Pages 站点的可见性分别配置。 [GitHub Pages 官方说明](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
