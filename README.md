# Xinyun Luan Portfolio - English + 中文双语版

这是一个无需安装依赖的静态作品集网站。保留原英文站，同时新增独立中文站与语言切换入口。

## 打开方式

1. 解压整个文件夹。
2. 双击根目录 `index.html` 打开英文站。
3. 点击导航中的 `中文` 进入中文站。
4. 中文站可通过导航中的 `EN` 返回英文站。

也可以使用 VS Code 的 Live Server 打开根目录，获得更稳定的 PDF 预览效果。

## 结构

- 根目录：原英文站，保留 Portfolio / About Me / Resume 结构。
- `zh/`：新增中文站。
- `zh/index.html`：中文作品集首页，含四个原项目与五个拆解及策划案例预览。
- `zh/breakdowns.html`：拆解与策划案作品专页。
- `zh/breakdowns/`：五个拆解与策划案例详情页。
- `zh/resume.html`：中文简历页面。
- `zh/assets/pdf/luan-xinyun-resume-cn.pdf`：中文站独立使用的中文简历，保持原文件不变。
- `assets/pdf/english-resume-placeholder.pdf`：英文站当前使用的英文简历占位 PDF。
- `assets/resume/english-resume-template.docx`：可编辑的英文简历 Word 模板。
- `zh/assets/pdf/breakdowns/`：五份拆解与策划案原始 PDF。

## 后续编辑

- 中文项目与拆解案文案：编辑 `zh/content.js`。
- 英文项目文案：编辑根目录 `content.js`。
- 中文页面结构：编辑 `zh/*.html`、`zh/projects/*.html`、`zh/breakdowns/*.html`。
- 整体样式：英文站编辑根目录 `style.css`；中文站编辑 `zh/style.css`。
- 替换中文简历：用新 PDF 覆盖 `zh/assets/pdf/luan-xinyun-resume-cn.pdf`，文件名保持不变。
- 完成英文简历后：编辑 `assets/resume/english-resume-template.docx`，导出为 PDF，并覆盖 `assets/pdf/english-resume-placeholder.pdf`。英文站的按钮与内嵌预览已指向该独立文件，无需再修改页面代码。

## 说明

- 网站没有“联系我”模块，也没有在页面页脚公开邮箱。
- 个人照片和四张原项目主视觉均保持原始宽高比。
- 拆解与策划案卡片统一使用 PDF 第一页作为图片，并在 16:10 卡片区域内完整显示，因此不裁切且保持网格对齐。

- 新增 `MMO 邮箱系统策划案`，原始文件位于 `zh/assets/pdf/breakdowns/mmo-mail-system.pdf`。


## Resume separation

The English and Chinese resume pages use separate PDF files. The English page currently shows a clearly labelled placeholder and offers an editable Word template. The Chinese page continues to use its existing Chinese PDF.
